/* שכבת הנתונים: גרף בזיכרון, שני מקורות (מקומי / Neo4j), פקודות Cypher ויומן שינויים.
   כל שינוי הוא "מוטציה": תיאור, רשימת פקודות Cypher עם פרמטרים, ופעולה על הגרף בזיכרון.
   במצב Neo4j הפקודות רצות בטרנזקציה אחת, ורק אם הצליחו הגרף בזיכרון מתעדכן.
   במצב מקומי הגרף נשמר בדפדפן, והפקודות נאספות ביומן לייצוא כ-Cypher. */
(function () {
  const S = window.SCHEMA;
  const LS_KEY = 'mrfps-ontology-app:v1';
  const DRIVER_URL = 'https://cdn.jsdelivr.net/npm/neo4j-driver@5.28.1/lib/browser/neo4j-web.min.js';

  /* ------------------------------------------------------------ עזרי סכמה */
  const keyOf = label => (S.types[label] && S.types[label].key) || 'node_id';
  const skeletonByName = Object.fromEntries(S.skeleton.map(f => [f.name, f]));
  function fieldDef(label, name) {
    const t = S.types[label];
    if (t) {
      const f = t.fields.find(x => x.name === name);
      if (f) return f;
    }
    return skeletonByName[name] || null;
  }
  const NAME_PROPS = ['name_he', 'name', 'statement', 'title', 'question', 'action', 'recommended_action', 'indicator', 'parameter', 'dissent', 'description'];
  function displayName(n) {
    if (!n) return '';
    for (const p of NAME_PROPS) {
      const v = n.props[p];
      if (v != null && String(v).trim()) return String(v);
    }
    if (n.label === 'EvacuationPhase' && S.types.EvacuationPhase.phaseLabels[nodeKey(n)]) return S.types.EvacuationPhase.phaseLabels[nodeKey(n)];
    return '';
  }
  const nodeKey = n => n.props[keyOf(n.label)];
  const nowIso = () => new Date().toISOString();
  const SAFE_NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;
  function safe(name) {
    if (!SAFE_NAME.test(name)) throw new Error('שם לא חוקי לתווית, קשר או שדה: ' + name);
    return '`' + name + '`';
  }

  /* ------------------------------------------------------------ הגרף בזיכרון */
  const G = {
    nodes: new Map(),   // uid -> {uid, label, props}
    rels: new Map(),    // rid -> {rid, type, from, to, props}
    seq: 0,
    clear() { this.nodes.clear(); this.rels.clear(); },
    addNode(label, props, uid) {
      uid = uid || (label + ':' + (props[keyOf(label)] ?? ('tmp' + (++this.seq))));
      const n = { uid, label, props: { ...props } };
      this.nodes.set(uid, n);
      return n;
    },
    addRel(type, from, to, props, rid) {
      rid = rid || ('r' + (++this.seq) + ':' + Date.now().toString(36));
      const r = { rid, type, from, to, props: { ...props } };
      this.rels.set(rid, r);
      return r;
    },
    find(label, key) {
      const k = keyOf(label);
      for (const n of this.nodes.values()) if (n.label === label && n.props[k] === key) return n;
      return null;
    },
    byLabel(label) { return [...this.nodes.values()].filter(n => n.label === label); },
    out(uid, includeClosed) { return [...this.rels.values()].filter(r => r.from === uid && (includeClosed || !r.props.valid_to)); },
    inc(uid, includeClosed) { return [...this.rels.values()].filter(r => r.to === uid && (includeClosed || !r.props.valid_to)); },
    isCurrent(n) { return !n.props.valid_to; }
  };

  /* ------------------------------------------------------------ ערכים ו-Cypher */
  // ממיר ערך מטופס לערך לשמירה לפי סוג השדה
  function normalize(label, name, v) {
    const f = fieldDef(label, name);
    if (v === '' || v === undefined) return null;
    if (!f) return v;
    if (f.type === 'integer' && v != null) return Math.trunc(Number(v));
    if (f.type === 'number' && v != null) return Number(v);
    return v;
  }
  function paramExpr(label, name, pname, v) {
    if (v === null || v === undefined) return 'null';
    const f = label ? fieldDef(label, name) : null;
    if (f && f.type === 'datetime') return `datetime($${pname})`;
    if (f && f.type === 'date') return `date($${pname})`;
    if (['created_at', 'updated_at', 'valid_from', 'valid_to', 'changed_at', 'since', 'detected_at'].includes(name)) return `datetime($${pname})`;
    return '$' + pname;
  }
  function numKind(label, name, v) {
    const f = label ? fieldDef(label, name) : null;
    if (f && f.type === 'integer') return 'int';
    if (f && f.type === 'number') return 'float';
    return Number.isInteger(v) ? 'int' : 'float';
  }
  // בונה "SET x.a = $p0, x.b = null" ומחזיר גם את הפרמטרים
  function setClause(alias, label, patch, P, typesOut) {
    const parts = [];
    for (const [k, v] of Object.entries(patch)) {
      const pn = 'p' + Object.keys(P).length;
      const expr = paramExpr(label, k, pn, v);
      if (expr !== 'null') {
        P[pn] = v;
        if (typeof v === 'number') typesOut[pn] = numKind(label, k, v);
      }
      parts.push(`${alias}.${safe(k)} = ${expr}`);
    }
    return parts.length ? 'SET ' + parts.join(', ') : '';
  }
  function stmt(cypher, params, numTypes) { return { cypher, params: params || {}, numTypes: numTypes || {} }; }
  function matchNode(alias, label, key, P, pname) {
    P[pname] = key;
    return `(${alias}:${safe(label)} {${safe(keyOf(label))}: $${pname}})`;
  }

  // ערך Cypher מילולי, לייצוא היומן כסקריפט שאפשר להדביק בקונסול
  function lit(v, kind) {
    if (v === null || v === undefined) return 'null';
    if (Array.isArray(v)) return '[' + v.map(x => lit(x)).join(', ') + ']';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (typeof v === 'number') return kind === 'float' && Number.isInteger(v) ? v.toFixed(1) : String(v);
    return "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
  }
  function inline(s) {
    return s.cypher.replace(/\$([A-Za-z_][A-Za-z0-9_]*)/g, (m, name) => (name in s.params ? lit(s.params[name], s.numTypes[name]) : m));
  }

  /* ------------------------------------------------------------ מוטציות */
  function sysProps(isCreate, user) {
    const t = nowIso();
    const p = { updated_at: t, updated_by: user };
    if (isCreate) Object.assign(p, { created_at: t, created_by_type: 'HUMAN' });
    return p;
  }

  const M = {
    createNode(label, props, user) {
      const full = { ...props, ...sysProps(true, user) };
      if (!full.version) full.version = '1.0';
      const P = {}, T = {};
      const cy = `CREATE (n:${safe(label)})\n${setClause('n', label, full, P, T)}\nRETURN n.${safe(keyOf(label))} AS key`;
      return {
        desc: `יצירת ${label} ${full[keyOf(label)]}`,
        statements: [stmt(cy, P, T)],
        apply() { return G.addNode(label, full); }
      };
    },

    updateNode(n, patch, user, opts) {
      opts = opts || {};
      const full = { ...patch, ...sysProps(false, user) };
      if (opts.bumpMinor && n.props.version && /^\d+\.\d+$/.test(n.props.version) && !('version' in patch)) {
        const [a, b] = n.props.version.split('.').map(Number);
        full.version = a + '.' + (b + 1);
      }
      const P = {}, T = {};
      const m = matchNode('n', n.label, nodeKey(n), P, 'key');
      const cy = `MATCH ${m}\n${setClause('n', n.label, full, P, T)}\nRETURN n.${safe(keyOf(n.label))} AS key`;
      return {
        desc: `עדכון ${n.label} ${nodeKey(n)}: ${Object.keys(patch).join(', ')}`,
        statements: [stmt(cy, P, T)],
        apply() {
          for (const [k, v] of Object.entries(full)) {
            if (v === null) delete n.props[k]; else n.props[k] = v;
          }
          return n;
        }
      };
    },

    createRel(type, a, b, props, user) {
      const full = { ...props, created_at: nowIso(), created_by: user };
      Object.keys(full).forEach(k => { if (full[k] === '' || full[k] === undefined) full[k] = null; });
      Object.keys(full).forEach(k => { if (full[k] === null) delete full[k]; });
      const P = {}, T = {};
      const ma = matchNode('a', a.label, nodeKey(a), P, 'a');
      const mb = matchNode('b', b.label, nodeKey(b), P, 'b');
      const cy = `MATCH ${ma}\nMATCH ${mb}\nCREATE (a)-[r:${safe(type)}]->(b)\n${setClause('r', null, full, P, T)}`;
      return {
        desc: `קשר ${nodeKey(a)} -[${type}]-> ${nodeKey(b)}`,
        statements: [stmt(cy, P, T)],
        apply() { return G.addRel(type, a.uid, b.uid, full); }
      };
    },

    // "שום דבר לא נמחק": קשר נסגר ב-valid_to
    closeRel(r, user, reason) {
      const a = G.nodes.get(r.from), b = G.nodes.get(r.to);
      const t = nowIso();
      const P = { t, user };
      const ma = matchNode('a', a.label, nodeKey(a), P, 'a');
      const mb = matchNode('b', b.label, nodeKey(b), P, 'b');
      const extra = reason ? ', r.close_reason = $reason' : '';
      if (reason) P.reason = reason;
      const cy = `MATCH ${ma}-[r:${safe(r.type)}]->${mb}\nWHERE r.valid_to IS NULL\nWITH r LIMIT 1\nSET r.valid_to = datetime($t), r.closed_by = $user${extra}`;
      return {
        desc: `סגירת קשר ${nodeKey(a)} -[${r.type}]-> ${nodeKey(b)}`,
        statements: [stmt(cy, P)],
        apply() { r.props.valid_to = t; r.props.closed_by = user; if (reason) r.props.close_reason = reason; return r; }
      };
    },

    updateRel(r, patch) {
      const a = G.nodes.get(r.from), b = G.nodes.get(r.to);
      const P = {}, T = {};
      const ma = matchNode('a', a.label, nodeKey(a), P, 'a');
      const mb = matchNode('b', b.label, nodeKey(b), P, 'b');
      const cy = `MATCH ${ma}-[r:${safe(r.type)}]->${mb}\nWHERE r.valid_to IS NULL\nWITH r LIMIT 1\n${setClause('r', null, patch, P, T)}`;
      return {
        desc: `עדכון קשר ${nodeKey(a)} -[${r.type}]-> ${nodeKey(b)}`,
        statements: [stmt(cy, P, T)],
        apply() { for (const [k, v] of Object.entries(patch)) { if (v === null) delete r.props[k]; else r.props[k] = v; } return r; }
      };
    },

    // גרסה חדשה: צומת חדש עם מפתח חדש, הישן נסגר ב-valid_to, REPLACED_BY ביניהם, והקשרים הפעילים מועתקים
    newVersion(n, newKey, patch, reason, user) {
      const label = n.label, k = keyOf(label);
      const t = nowIso();
      const base = { ...n.props };
      ['valid_to', 'created_at', 'updated_at', 'updated_by', 'created_by_type'].forEach(x => delete base[x]);
      const major = /^\d+/.test(n.props.version || '') ? parseInt(n.props.version, 10) + 1 : 2;
      const props = { ...base, ...patch, [k]: newKey, version: major + '.0', valid_from: t };
      const c = M.createNode(label, props, user);
      const statements = [...c.statements];
      const P2 = { t, reason, user };
      const mo = matchNode('o', label, nodeKey(n), P2, 'old');
      const mn = matchNode('w', label, newKey, P2, 'new');
      statements.push(stmt(`MATCH ${mo}\nMATCH ${mn}\nSET o.valid_to = datetime($t), o.updated_at = datetime($t), o.updated_by = $user\nCREATE (o)-[:REPLACED_BY {changed_at: datetime($t), reason: $reason, created_by: $user}]->(w)`, P2));
      const copies = [];
      const fake = { uid: '__new__', label, props: { [k]: newKey } };
      for (const r of G.out(n.uid)) {
        if (r.type === 'REPLACED_BY') continue;
        const b = G.nodes.get(r.to);
        const cm = M.createRel(r.type, fake, b, stripSys(r.props), user);
        statements.push(...cm.statements);
        copies.push(['out', r, b]);
      }
      for (const r of G.inc(n.uid)) {
        if (r.type === 'REPLACED_BY') continue;
        const a = G.nodes.get(r.from);
        const cm = M.createRel(r.type, a, fake, stripSys(r.props), user);
        statements.push(...cm.statements);
        copies.push(['in', r, a]);
      }
      return {
        desc: `גרסה חדשה: ${nodeKey(n)} → ${newKey} (${reason})`,
        statements,
        apply() {
          const w = c.apply();
          n.props.valid_to = t; n.props.updated_at = t; n.props.updated_by = user;
          G.addRel('REPLACED_BY', n.uid, w.uid, { changed_at: t, reason, created_by: user });
          for (const [dir, r, other] of copies) {
            const p = { ...stripSys(r.props), created_at: t, created_by: user };
            if (dir === 'out') G.addRel(r.type, w.uid, other.uid, p); else G.addRel(r.type, other.uid, w.uid, p);
          }
          return w;
        }
      };
    }
  };
  function stripSys(p) {
    const o = { ...p };
    ['created_at', 'created_by', 'valid_to', 'closed_by', 'close_reason'].forEach(x => delete o[x]);
    return o;
  }

  /* ------------------------------------------------------------ מקור מקומי */
  const Local = {
    load() {
      G.clear();
      let data = null;
      try { data = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch (e) { data = null; }
      if (data && data.nodes) {
        data.nodes.forEach(n => G.addNode(n.label, n.props, n.uid));
        data.rels.forEach(r => G.addRel(r.type, r.from, r.to, r.props, r.rid));
        Store.journal = data.journal || [];
      } else {
        Local.seed();
      }
    },
    seed() {
      G.clear();
      for (const n of window.SEED.nodes) G.addNode(n.label, n.props);
      for (const r of window.SEED.rels) {
        const a = G.find(r.from[0], r.from[1]), b = G.find(r.to[0], r.to[1]);
        if (a && b) G.addRel(r.type, a.uid, b.uid, r.props);
      }
      Store.journal = [];
      Local.save();
    },
    save() {
      const data = {
        nodes: [...G.nodes.values()], rels: [...G.rels.values()],
        journal: Store.journal, savedAt: nowIso()
      };
      localStorage.setItem(LS_KEY, JSON.stringify(data));
    }
  };

  /* ------------------------------------------------------------ מקור Neo4j */
  function loadScript(src) {
    return new Promise((res, rej) => {
      if (window.neo4j) return res();
      const s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = () => rej(new Error('לא הצלחתי לטעון את מנהל ההתקן של Neo4j מ-' + src));
      document.head.appendChild(s);
    });
  }
  function fromNeo(v) {
    if (v === null || v === undefined) return null;
    if (Array.isArray(v)) return v.map(fromNeo);
    const neo = window.neo4j;
    if (neo && (neo.isDateTime(v) || neo.isDate(v) || neo.isLocalDateTime(v) || neo.isTime(v) || neo.isLocalTime(v) || neo.isDuration(v))) {
      return v.toString();
    }
    if (neo && neo.isInt && neo.isInt(v)) return v.toNumber();
    if (typeof v === 'object') return JSON.stringify(v);
    return v;
  }
  function toNeoParams(s) {
    const neo = window.neo4j;
    const out = {};
    for (const [k, v] of Object.entries(s.params)) {
      if (typeof v === 'number' && s.numTypes[k] === 'int') out[k] = neo.int(v);
      else out[k] = v;
    }
    return out;
  }
  const Neo = {
    driver: null, cfg: null,
    async connect(cfg) {
      await loadScript(DRIVER_URL);
      if (Neo.driver) { try { await Neo.driver.close(); } catch (e) { /* כבר סגור */ } }
      const d = window.neo4j.driver(cfg.uri, window.neo4j.auth.basic(cfg.user, cfg.password), { disableLosslessIntegers: true });
      await d.verifyConnectivity(cfg.database ? { database: cfg.database } : undefined);
      Neo.driver = d;
      Neo.cfg = { uri: cfg.uri, user: cfg.user, database: cfg.database || '' };
    },
    session(mode) {
      const o = { defaultAccessMode: mode === 'w' ? window.neo4j.session.WRITE : window.neo4j.session.READ };
      if (Neo.cfg.database) o.database = Neo.cfg.database;
      return Neo.driver.session(o);
    },
    async load() {
      const s = Neo.session('r');
      try {
        const rn = await s.run('MATCH (n) RETURN elementId(n) AS id, labels(n) AS labels, properties(n) AS props');
        const rr = await s.run('MATCH (a)-[r]->(b) RETURN elementId(r) AS id, type(r) AS type, elementId(a) AS a, elementId(b) AS b, properties(r) AS props');
        G.clear();
        for (const rec of rn.records) {
          const labels = rec.get('labels');
          const label = labels.find(l => S.types[l]) || labels[0] || 'Unlabeled';
          const raw = rec.get('props');
          const props = {};
          for (const [k, v] of Object.entries(raw)) props[k] = fromNeo(v);
          G.addNode(label, props, 'neo:' + rec.get('id'));
        }
        for (const rec of rr.records) {
          const raw = rec.get('props');
          const props = {};
          for (const [k, v] of Object.entries(raw)) props[k] = fromNeo(v);
          G.addRel(rec.get('type'), 'neo:' + rec.get('a'), 'neo:' + rec.get('b'), props, 'neo:' + rec.get('id'));
        }
      } finally { await s.close(); }
    },
    async run(statements) {
      const s = Neo.session('w');
      try {
        await s.executeWrite(async tx => {
          for (const st of statements) await tx.run(st.cypher, toNeoParams(st));
        });
      } finally { await s.close(); }
    },
    async query(cypher) {
      const s = Neo.session('r');
      try {
        const r = await s.run(cypher);
        return { keys: r.records.length ? r.records[0].keys : [], rows: r.records.map(rec => rec.keys.map(k => fromNeo(rec.get(k)))) };
      } finally { await s.close(); }
    },
    async close() { if (Neo.driver) await Neo.driver.close(); Neo.driver = null; }
  };

  /* ------------------------------------------------------------ ממשק אחיד */
  const Store = {
    G, M, S, keyOf, fieldDef, displayName, nodeKey, normalize, inline, nowIso,
    mode: 'local',
    journal: [],
    listeners: [],
    onChange(fn) { this.listeners.push(fn); },
    emit() { this.listeners.forEach(f => f()); },

    async init() { Local.load(); this.mode = 'local'; this.emit(); },

    async connectNeo4j(cfg) {
      await Neo.connect(cfg);
      await Neo.load();
      this.mode = 'neo4j';
      this.emit();
    },
    async disconnect() { await Neo.close(); Local.load(); this.mode = 'local'; this.emit(); },
    async reload() { if (this.mode === 'neo4j') await Neo.load(); else Local.load(); this.emit(); },
    resetLocal() { Local.seed(); this.emit(); },
    neoInfo() { return Neo.cfg; },
    async query(cypher) { if (this.mode !== 'neo4j') throw new Error('שאילתה חופשית זמינה רק בחיבור ל-Neo4j'); return Neo.query(cypher); },

    async commit(mut) {
      if (this.mode === 'neo4j') await Neo.run(mut.statements);
      const result = mut.apply();
      this.journal.push({
        ts: nowIso(), desc: mut.desc, mode: this.mode, synced: this.mode === 'neo4j',
        cypher: mut.statements.map(inline).join(';\n') + ';'
      });
      if (this.journal.length > 500) this.journal = this.journal.slice(-500);
      if (this.mode === 'local') Local.save();
      else try { localStorage.setItem(LS_KEY + ':journal', JSON.stringify(this.journal)); } catch (e) { /* לא קריטי */ }
      this.emit();
      return result;
    },

    exportJson() {
      return JSON.stringify({ exportedAt: nowIso(), mode: this.mode, nodes: [...G.nodes.values()], rels: [...G.rels.values()] }, null, 1);
    },
    importJson(text) {
      const d = JSON.parse(text);
      if (!d.nodes || !d.rels) throw new Error('הקובץ לא מכיל nodes ו-rels');
      if (this.mode !== 'local') throw new Error('ייבוא אפשרי רק במצב מקומי');
      G.clear();
      d.nodes.forEach(n => G.addNode(n.label, n.props, n.uid));
      d.rels.forEach(r => G.addRel(r.type, r.from, r.to, r.props, r.rid));
      Local.save();
      this.emit();
    },
    pendingCypher() {
      const items = this.journal.filter(j => !j.synced);
      return items.map(j => `// ${j.ts} · ${j.desc}\n${j.cypher}`).join('\n\n');
    },
    markSynced() { this.journal.forEach(j => { j.synced = true; }); if (this.mode === 'local') Local.save(); this.emit(); }
  };

  window.Store = Store;
})();
