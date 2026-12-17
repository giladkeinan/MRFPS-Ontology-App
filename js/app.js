/* ממשק המשתמש: ניווט, רשימות, טופס דינמי מתוך התבנית, קשרים, שער איכות, יומן וחיבור. */
(function () {
  const St = window.Store, R = window.Rules, S = St.S, G = St.G;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const has = R.has;
  const main = $('#main');
  const USER_KEY = 'mrfps-ontology-app:user';
  const user = () => localStorage.getItem(USER_KEY) || 'web-app';

  const STATUS_BADGE = { pilot: ['b-pilot', 'קיים בפיילוט'], model: ['b-model', 'מוגדר במודל'], new: ['b-new', 'חדש'] };
  /* "הצג בגרף": גרף הפיילוט האינטראקטיבי. #node=<מזהה> פותח צומת, #type=<תווית> מסמן את כל הצמתים מהסוג.
     הרשימות כאן הן הצמתים והסוגים שבגרף (מתוך neo4j-graph-enrich/build_enrich.py). */
  const GRAPH_URL = 'https://giladkeinan.github.io/MRFPS-Piliot-Ontology/graph/';
  const GRAPH_TYPES = new Set(["OrganizationalPurpose", "MissionTemplate", "Mission", "MissionCondition", "MissionConstraint", "PerformanceCriterion", "Finding", "MissionObjective", "CriticalTask", "Capability", "ReadinessRequirement", "Claim", "Risk", "SimulationScenario"]);
  const GRAPH_IDS = new Set(["CON-DURATION-14D", "CON-GEO-2KM", "CTR-AUTH-SPLIT", "CTR-PRIVACY-DATA", "FND-LOC01-01", "FND-LOC01-02", "FND-NAT01-01", "FND-NAT01-02", "FND-NAT01-03", "FND-NAT02-01", "FND-NAT02-02", "FND-NAT03-01", "MIS-EVAC-LOC-01", "MIS-EVAC-NAT-01", "MIS-EVAC-NAT-02", "MIS-EVAC-NAT-03", "OBJ-01", "OBJ-02", "OBJ-03", "OBJ-04", "OBJ-05", "OBJ-06", "PCR-EVAC-TIME", "PCR-NAT-CAPACITY", "PUR-001", "TPL-MIS-EVAC-001", "TSK-01", "TSK-02", "TSK-03", "TSK-04", "TSK-05", "TSK-06", "TSK-07", "TSK-08", "TSK-09", "TSK-10", "TSK-11", "TSK-12"]);
  const graphBtn = (hash, title) => `<a class="btn" href="${GRAPH_URL}#${hash}" target="_blank" rel="noopener" title="${title}">הצג בגרף ↗</a>`;
  const badge = st => STATUS_BADGE[st] ? `<span class="badge ${STATUS_BADGE[st][0]}">${STATUS_BADGE[st][1]}</span>` : '';
  const SEV_HE = { CRITICAL: 'קריטי', HIGH: 'גבוה', MEDIUM: 'בינוני', LOW: 'נמוך', INFO: 'מידע' };
  const sev = s => `<span class="sev sev-${esc(s)}">${SEV_HE[s] || esc(s)}</span>`;
  const typeOf = label => S.types[label] || { label, he: label, status: 'other', layer: 0, fields: [], key: St.keyOf(label), idPattern: '', idRegex: '.*', desc: 'תווית שלא מוגדרת באונטולוגיה האידיאלית.', locked: [] };
  /* שימוש בישות במפת הכלים של MRFPS (js/usage.js, נוצר מ-MRFPS-Tools-Map/scripts/build_logic.py) */
  const EXAMPLES_URL = 'https://giladkeinan.github.io/MRFPS-Examples/';
  const usageHtml = (label, compact) => {
    const U = window.MRFPS_USAGE, u = U && U.types[label];
    if (!U) return '';
    const ent = U.toolsUrl + '#/entity/' + encodeURIComponent(label);
    if (!u || (!u.reads.length && !u.writes.length)) return `<div class="card usage"><b>שימוש במודל:</b> <span class="muted">אף רכיב, מנוע, סוכן או כלי לא מתועד עדיין כקורא או כותב של ישות זו.</span></div>`;
    const item = ([id, fields]) => { const it = U.items[id]; return `<span class="chip-pair"><a class="chip" href="${U.toolsUrl}#/${it.route}/${encodeURIComponent(id)}/logic" target="_blank" rel="noopener" title="${esc(fields.join(', '))}">${it.name.startsWith(it.kindHe) ? '' : `<span class="muted">${esc(it.kindHe)}</span> `}${esc(it.name)}</a><a class="chip-ex" href="${EXAMPLES_URL}#/item/${encodeURIComponent(id)}" target="_blank" rel="noopener" title="דוגמה פיקטיבית: ${esc(it.name)} בהרצה, עם ערכי השדות" aria-label="דוגמה פיקטיבית: ${esc(it.name)}">דוגמה ↗</a></span>`; };
    if (compact) return `<div class="card usage"><b>שימוש במודל:</b> ${u.reads.length} פריטים קוראים את הישות, ${u.writes.length} כותבים אליה. <a href="${ent}" target="_blank" rel="noopener">לוגיקת הפעולה במפת הכלים ↗</a> · <a href="${EXAMPLES_URL}" target="_blank" rel="noopener">דוגמאות פיקטיביות ↗</a></div>`;
    return `<div class="card usage"><div class="row"><b>שימוש בישות ברכיבים, במנועים, בסוכנים ובכלים של MRFPS</b><span class="spacer"></span><a href="${ent}" target="_blank" rel="noopener">פירוט לפי שדות במפת הכלים ↗</a>&nbsp;·&nbsp;<a href="${EXAMPLES_URL}" target="_blank" rel="noopener" title="הרצה בדויה של כל פריט, עם ערכי השדות בכל צומת">דוגמאות פיקטיביות ↗</a></div>
      <p class="small" style="margin:.5rem 0 .25rem"><b>קוראים (קלט) · ${u.reads.length}</b></p><div class="chips">${u.reads.map(item).join(' ') || '<span class="muted">—</span>'}</div>
      <p class="small" style="margin:.75rem 0 .25rem"><b>כותבים (פלט) · ${u.writes.length}</b></p><div class="chips">${u.writes.map(item).join(' ') || '<span class="muted">—</span>'}</div></div>`;
  };
  const nodeUrl = n => `#/node/${encodeURIComponent(n.label)}/${encodeURIComponent(St.nodeKey(n) ?? n.uid)}`;
  const nodeLink = n => n ? `<a href="${nodeUrl(n)}"><bdi class="code">${esc(St.nodeKey(n))}</bdi></a>` : '';
  const shortName = (n, max = 80) => { const s = St.displayName(n); return s.length > max ? s.slice(0, max - 1) + '…' : s; };

  // קטלוג המילונים. המפתח הוא שם השדה; אם לאותו שם יש רשימות שונות בסוגים שונים, המפתח הוא שם@סוג
  let dictCat = null;
  function dicts() {
    if (dictCat) return dictCat;
    const groups = {};
    [{ label: '*', fields: S.skeleton }, ...Object.values(S.types)].forEach(t => (t.fields || []).forEach(f => {
      if (!f.options || !(f.type === 'enum' || (f.type === 'list' && !f.refPrefix))) return;
      const sig = JSON.stringify(f.options);
      const byName = groups[f.name] = groups[f.name] || {};
      (byName[sig] = byName[sig] || { name: f.name, options: f.options, labels: [], he: f.label }).labels.push(t.label);
    }));
    const list = [], byField = {};
    Object.keys(groups).sort().forEach(name => {
      const gs = Object.values(groups[name]);
      gs.forEach(g => {
        g.id = gs.length > 1 ? `${name}@${g.labels[0]}` : name;
        list.push(g);
        g.labels.forEach(l => { byField[l + '.' + name] = g.id; });
      });
    });
    return (dictCat = { list, byField });
  }
  const dictUrl = (label, fname) => { const c = dicts(), id = c.byField[label + '.' + fname] || c.byField['*.' + fname]; return id ? `#/dicts/${encodeURIComponent(id)}` : null; };

  function optLabel(fname, code) {
    const d = S.dicts[fname];
    const he = (d && d[code]) || S.generic[code];
    return he ? `${code} – ${he}` : code;
  }
  function fmtVal(v, f) {
    if (v === null || v === undefined || v === '') return '<span class="muted">—</span>';
    if (Array.isArray(v)) return v.map(x => `<span class="chip">${esc(x)}</span>`).join(' ');
    if (typeof v === 'boolean') return v ? 'כן' : 'לא';
    if (f && f.type === 'enum') return esc(optLabel(f.name, v));
    if (f && (f.type === 'datetime' || f.type === 'date')) return esc(String(v).replace('T', ' ').replace(/:00(\.000)?Z$/, '').replace(/Z$/, ''));
    if (typeof v === 'number') return v.toLocaleString('he-IL');
    return esc(v);
  }

  let toastTimer;
  function toast(msg, bad) {
    const t = $('#toast');
    t.textContent = msg; t.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = 'toast'; }, bad ? 6500 : 2800);
  }
  async function commit(mut, okMsg) {
    try {
      const r = await St.commit(mut);
      toast(okMsg || 'נשמר');
      return r;
    } catch (e) {
      console.error(e);
      toast('השמירה נכשלה: ' + (e.message || e), true);
      throw e;
    }
  }
  function combine(muts, desc) {
    return {
      desc: desc || muts.map(m => m.desc).join(' · '),
      statements: muts.flatMap(m => m.statements),
      apply() { let r; muts.forEach(m => { r = m.apply(); }); return r; }
    };
  }

  /* ================================================================ sidebar */
  const sideState = { q: '', onlyData: false };
  function renderSide() {
    const counts = {};
    for (const n of G.nodes.values()) counts[n.label] = (counts[n.label] || 0) + (G.isCurrent(n) ? 1 : 0);
    const route = location.hash;
    const q = sideState.q.trim().toLowerCase();
    let html = `<input type="search" id="sideFilter" placeholder="סינון סוגי ישויות" value="${esc(sideState.q)}" aria-label="סינון סוגי ישויות">
      <label class="opt"><input type="checkbox" id="onlyData" ${sideState.onlyData ? 'checked' : ''}> רק סוגים שיש בהם צמתים</label>`;
    for (const [ln, lname] of Object.entries(S.layers)) {
      const types = Object.values(S.types).filter(t => String(t.layer) === ln)
        .filter(t => !q || t.label.toLowerCase().includes(q) || t.he.includes(sideState.q.trim()))
        .filter(t => !sideState.onlyData || counts[t.label]);
      if (!types.length) continue;
      const total = types.reduce((a, t) => a + (counts[t.label] || 0), 0);
      const open = q || sideState.onlyData || types.some(t => route.includes('/' + t.label + '/') || route.endsWith('/' + t.label)) || ln === '1';
      html += `<details class="layer" ${open ? 'open' : ''}><summary>שכבה ${ln} · ${esc(lname)}<span class="cnt">${total}</span></summary>`;
      for (const t of types) {
        const c = counts[t.label] || 0;
        const on = route.startsWith('#/type/' + t.label) || route.startsWith('#/node/' + t.label + '/') || route.startsWith('#/new/' + t.label);
        html += `<a class="tlink ${on ? 'on' : ''} ${c ? '' : 'empty'}" href="#/type/${t.label}" title="${esc(t.label)}"><span class="he">${esc(t.he)}</span><span class="n ${c ? 'has' : ''}">${c}</span></a>`;
      }
      html += `</details>`;
    }
    const extra = Object.keys(counts).filter(l => !S.types[l]);
    if (extra.length) {
      html += `<details class="layer" open><summary>תוויות שלא באונטולוגיה</summary>` +
        extra.map(l => `<a class="tlink" href="#/type/${encodeURIComponent(l)}"><span class="he">${esc(l)}</span><span class="n has">${counts[l]}</span></a>`).join('') + `</details>`;
    }
    $('#side').innerHTML = html;
    $('#sideFilter').addEventListener('input', e => { sideState.q = e.target.value; renderSide(); const f = $('#sideFilter'); f.focus(); f.setSelectionRange(f.value.length, f.value.length); });
    $('#onlyData').addEventListener('change', e => { sideState.onlyData = e.target.checked; renderSide(); });
  }

  function renderMode() {
    const b = $('#modeBadge');
    if (St.mode === 'neo4j') { const i = St.neoInfo(); b.className = 'mode neo4j'; b.textContent = 'Neo4j · ' + (i.uri.replace(/^.*:\/\//, '').split('.')[0]); b.title = 'מחובר ל-' + i.uri; }
    else { const p = St.journal.filter(j => !j.synced).length; b.className = 'mode local'; b.textContent = 'מצב מקומי' + (p ? ` · ${p} שינויים לייצוא` : ''); b.title = 'הנתונים נשמרים בדפדפן. לחצו כדי להתחבר ל-Neo4j'; }
    $$('.topnav a').forEach(a => a.classList.toggle('on', location.hash === a.getAttribute('href') || (a.getAttribute('href') === '#/' && (location.hash === '' || location.hash === '#/'))));
  }

  /* ================================================================ search */
  function searchNodes(q, limit = 30) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const res = [];
    for (const n of G.nodes.values()) {
      const k = String(St.nodeKey(n) || '').toLowerCase();
      const nm = St.displayName(n).toLowerCase();
      let score = 0;
      if (k === q) score = 100; else if (k.startsWith(q)) score = 60; else if (k.includes(q)) score = 40; else if (nm.includes(q)) score = 20;
      if (score) res.push([score + (G.isCurrent(n) ? 5 : 0), n]);
    }
    return res.sort((a, b) => b[0] - a[0]).slice(0, limit).map(x => x[1]);
  }
  function initSearch() {
    const inp = $('#globalSearch'), box = $('#searchResults');
    let idx = -1;
    const draw = () => {
      const list = searchNodes(inp.value, 12);
      idx = list.length ? 0 : -1;
      box.hidden = !inp.value.trim();
      box.innerHTML = list.length ? list.map((n, i) => `<a href="${nodeUrl(n)}" class="${i === 0 ? 'active' : ''}"><bdi class="code">${esc(St.nodeKey(n))}</bdi> <span class="muted small">${esc(typeOf(n.label).he)}</span><br><span class="small">${esc(shortName(n, 90))}</span></a>`).join('')
        : `<div class="empty-state small">לא נמצא צומת</div>`;
    };
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', e => {
      const items = $$('a', box);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!items.length) return;
        idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach((a, i) => a.classList.toggle('active', i === idx));
      } else if (e.key === 'Enter' && items[idx]) { location.hash = items[idx].getAttribute('href'); inp.value = ''; box.hidden = true; }
      else if (e.key === 'Escape') { box.hidden = true; }
    });
    box.addEventListener('click', () => { inp.value = ''; box.hidden = true; });
    document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) box.hidden = true; });
  }

  /* ================================================================ dashboard */
  function viewHome() {
    const nodes = [...G.nodes.values()];
    const cur = nodes.filter(G.isCurrent);
    const usedTypes = new Set(cur.map(n => n.label));
    const findings = R.runGate();
    const bySev = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
    findings.forEach(f => { bySev[f.sev] = (bySev[f.sev] || 0) + 1; });
    const activeRels = [...G.rels.values()].filter(r => !r.props.valid_to).length;
    const pending = St.journal.filter(j => !j.synced).length;
    let html = `<h1>ישויות האונטולוגיה האידיאלית</h1>
      <p class="muted">הממשק בונה את הטפסים מתוך התבניות שבאונטולוגיה: ${Object.keys(S.types).length} סוגי צמתים, ${S.relations.length} סוגי קשרים, ומילוני ערכים. כל שינוי נרשם ביומן עם פקודת ה-Cypher שלו.</p>`;
    if (St.mode === 'local') {
      html += `<div class="notice warn">מצב מקומי: הנתונים נשמרים בדפדפן הזה בלבד, והתחילו מגרף הפיילוט. כדי לעבוד על הגרף עצמו, <a href="#/connect">התחברו ל-Neo4j</a>. אפשר גם לייצא את השינויים כ-Cypher ולהריץ אותם בקונסול של Aura${pending ? ` (<a href="#/journal">${pending} שינויים ממתינים</a>)` : ''}.</div>`;
    }
    html += `<div class="grid k4">
      <div class="card kpi"><div class="v">${cur.length}</div><div class="l">צמתים בתוקף${nodes.length > cur.length ? ` · ${nodes.length - cur.length} גרסאות קודמות` : ''}</div></div>
      <div class="card kpi"><div class="v">${activeRels}</div><div class="l">קשרים פעילים</div></div>
      <div class="card kpi"><div class="v">${usedTypes.size}<span class="muted" style="font-size:1rem"> / ${Object.keys(S.types).length}</span></div><div class="l">סוגי צמתים שיש בהם נתונים</div></div>
      <a class="card kpi" href="#/gate" style="color:inherit;text-decoration:none"><div class="v">${findings.length}</div><div class="l">הפרות בשער האיכות · ${bySev.CRITICAL} קריטיות</div></a>
    </div>`;
    html += `<h2>כיסוי לפי שכבה</h2><div class="tbl-wrap"><table><thead><tr><th>שכבה</th><th>סוגים עם נתונים</th><th>צמתים</th><th style="width:40%">סוגים</th></tr></thead><tbody>`;
    for (const [ln, lname] of Object.entries(S.layers)) {
      const types = Object.values(S.types).filter(t => String(t.layer) === ln);
      const cnt = t => cur.filter(n => n.label === t.label).length;
      const withData = types.filter(cnt);
      html += `<tr><td><b>${ln}</b> · ${esc(lname)}</td><td>${withData.length} / ${types.length}</td><td>${types.reduce((a, t) => a + cnt(t), 0)}</td>
        <td>${types.map(t => `<a class="chip" href="#/type/${t.label}" title="${esc(t.he)}" style="${cnt(t) ? '' : 'opacity:.55'}">${esc(t.label)}${cnt(t) ? ' · ' + cnt(t) : ''}</a>`).join(' ')}</td></tr>`;
    }
    html += `</tbody></table></div>`;
    html += `<h2>שינויים אחרונים</h2>`;
    const last = St.journal.slice(-6).reverse();
    html += last.length ? `<div class="tbl-wrap"><table><tbody>${last.map(j => `<tr><td class="small muted" style="white-space:nowrap">${esc(j.ts.replace('T', ' ').slice(0, 16))}</td><td>${esc(j.desc)}</td><td>${j.synced ? '<span class="badge b-pilot">נכתב לגרף</span>' : '<span class="badge b-warn">ממתין לייצוא</span>'}</td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">עוד אין שינויים.</p>`;
    main.innerHTML = html;
  }

  /* ================================================================ type list */
  const listState = { q: '', showClosed: false };
  function summaryFields(t) {
    const pick = ['criticality', 'severity', 'finding_type', 'category', 'threshold_status', 'plan_status', 'quality_gate_status', 'gap_status', 'action_status', 'risk_status', 'approval_status', 'verification_status', 'sector', 'site_type', 'community_type', 'org_type', 'group_type', 'decision_type'];
    const names = t.fields.map(f => f.name);
    return pick.filter(p => names.includes(p)).slice(0, 3).map(p => t.fields.find(f => f.name === p));
  }
  function viewType(label) {
    const t = typeOf(label);
    const all = G.byLabel(label);
    const q = listState.q.trim().toLowerCase();
    const rows = all.filter(n => listState.showClosed || G.isCurrent(n))
      .filter(n => !q || String(St.nodeKey(n)).toLowerCase().includes(q) || St.displayName(n).toLowerCase().includes(q))
      .sort((a, b) => String(St.nodeKey(a)).localeCompare(String(St.nodeKey(b)), 'en', { numeric: true }));
    const sf = summaryFields(t);
    const findings = R.runGate();
    const fcount = uid => findings.filter(f => f.uid === uid).length;
    const closedN = all.length - all.filter(G.isCurrent).length;
    const rels = S.relations.filter(r => r.from.includes(label) || r.to.includes(label));
    let html = `<div class="crumbs"><a href="#/">סקירה</a> › שכבה ${t.layer || '—'} · ${esc(S.layers[t.layer] || '')}</div>
      <div class="row"><h1>${esc(t.he)} <bdi class="muted" style="font-weight:400;font-size:1rem">${esc(label)}</bdi></h1>${badge(t.status)}<span class="spacer"></span>
      ${GRAPH_TYPES.has(label) ? graphBtn('type=' + label, 'כל הצמתים מהסוג בגרף הפיילוט') : ''}
      ${S.types[label] ? `<a class="btn primary" href="#/new/${label}">+ ${esc(t.he)} חדש</a>` : ''}</div>`;
    if (t.desc) html += `<p>${esc(t.desc)}</p>`;
    html += usageHtml(label);
    if (S.types[label]) {
      html += `<p class="small muted">מזהה: <bdi class="code">${esc(t.idPattern)}</bdi> · מי יוצר ומעדכן: ${esc(t.editors || '—')} · הצעת AI: ${esc(t.ai || '—')} · חובה ביצירה: ${(t.createRequired || []).map(x => `<bdi class="code">${esc(x)}</bdi>`).join(', ')}</p>`;
    }
    html += `<div class="row" style="margin:10px 0"><input type="search" id="listQ" placeholder="סינון לפי מזהה או שם" value="${esc(listState.q)}" style="width:260px">
      ${closedN ? `<label class="small"><input type="checkbox" id="showClosed" ${listState.showClosed ? 'checked' : ''}> להציג גם ${closedN} גרסאות קודמות</label>` : ''}
      <span class="spacer"></span><span class="muted small">${rows.length} צמתים</span></div>`;
    if (!rows.length) {
      html += `<div class="card empty-state">${all.length ? 'אין צמתים שמתאימים לסינון.' : `עוד אין צמתים מסוג ${esc(label)} בגרף.`}${S.types[label] && !all.length ? `<br><br><a class="btn primary" href="#/new/${label}">יצירת הצומת הראשון</a>` : ''}</div>`;
    } else {
      html += `<div class="tbl-wrap"><table><thead><tr><th>מזהה</th><th>שם / ניסוח</th>${sf.map(f => `<th>${esc(f.label)}</th>`).join('')}<th title="שדות חובה לפי האונטולוגיה שעוד לא מולאו">שדות חסרים</th><th>ממצאי שער</th></tr></thead><tbody>
        ${rows.map(n => {
          const miss = R.missingRequired(n).length;
          const fc = fcount(n.uid);
          return `<tr class="click ${G.isCurrent(n) ? '' : 'closed'}" data-href="${nodeUrl(n)}"><td class="key">${esc(St.nodeKey(n))}</td><td>${esc(shortName(n, 110))}</td>
          ${sf.map(f => `<td>${fmtVal(n.props[f.name], f)}</td>`).join('')}<td>${miss ? `<span class="badge b-warn">${miss}</span>` : '<span class="muted">0</span>'}</td><td>${fc ? `<span class="badge b-warn">${fc}</span>` : '<span class="muted">0</span>'}</td></tr>`;
        }).join('')}</tbody></table></div>`;
    }
    if (S.types[label]) {
      html += `<details class="more"><summary>שדות וקשרים של ${esc(label)} לפי האונטולוגיה</summary>
        <div class="tbl-wrap"><table><thead><tr><th>שדה</th><th>סוג</th><th>חובה</th><th>ערכים</th><th>משמעות</th></tr></thead><tbody>
        ${t.fields.map(f => `<tr><td class="key">${esc(f.name)}</td><td>${esc(f.type)}</td><td>${{ required: 'כן', optional: 'לא', conditional: esc(f.cond || 'בתנאי'), system: 'מערכת', computed: 'מחושב', key: 'מפתח' }[f.req]}</td><td class="small">${esc(f.options ? f.options.join(' / ') : f.values)}</td><td class="small">${esc(f.help)}</td></tr>`).join('')}
        </tbody></table></div>
        <h3>קשרים</h3><div class="tbl-wrap"><table><thead><tr><th>קשר</th><th>מ-</th><th>אל</th><th>מאפיינים</th><th>משמעות</th></tr></thead><tbody>
        ${rels.map(r => `<tr><td class="rel-type">${esc(r.type)}${r.derived ? ' <span class="muted small">(נגזר)</span>' : ''}</td><td class="small">${esc(r.from.join(', ').replace('*', 'כל צומת'))}</td><td class="small">${esc(r.to.join(', ').replace('*', 'כל צומת'))}</td><td class="small">${esc(r.props.map(p => p.name).join(', ') || '–')}</td><td class="small">${esc(r.meaning)}</td></tr>`).join('')}
        </tbody></table></div></details>`;
    }
    main.innerHTML = html;
    $$('tr.click', main).forEach(tr => tr.addEventListener('click', () => { location.hash = tr.dataset.href; }));
    const lq = $('#listQ');
    lq.addEventListener('input', e => { listState.q = e.target.value; viewType(label); const f = $('#listQ'); f.focus(); f.setSelectionRange(f.value.length, f.value.length); });
    const sc = $('#showClosed'); if (sc) sc.addEventListener('change', e => { listState.showClosed = e.target.checked; viewType(label); });
  }

  /* ================================================================ form widgets */
  const DIMENSIONS = [['availability', 'זמינות'], ['capability', 'יכולת'], ['knowledge_authorization', 'ידע והסמכה'], ['demonstrated_performance', 'ביצוע מוכח'], ['reliability', 'אמינות'], ['extreme_conditions', 'עמידות בתנאי קיצון']];
  const STATUS_SUGGEST = ['DRAFT', 'PROPOSED', 'ACTIVE', 'APPROVED', 'RETIRED', 'REPLACED'];
  function toLocalInput(v, type) {
    if (!v) return '';
    const s = String(v);
    if (type === 'date') return s.slice(0, 10);
    const d = new Date(s);
    if (isNaN(d)) return s.slice(0, 16);
    const p = x => String(x).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  function fromLocalInput(v, type) {
    if (!v) return null;
    if (type === 'date') return v;
    const d = new Date(v);
    return isNaN(d) ? v : d.toISOString();
  }

  // שדה בטופס. ro = נעול
  function widget(f, v, ro, ctx) {
    const id = 'f_' + f.name;
    const dis = ro ? 'disabled' : '';
    const roAttr = ro ? 'readonly' : '';
    if (f.req === 'system' || f.req === 'computed') {
      return `<input id="${id}" data-f="${f.name}" data-t="${f.type}" value="${esc(Array.isArray(v) ? v.join(', ') : (f.type === 'enum' && v ? optLabel(f.name, v) : (v ?? '')))}" readonly class="${f.type === 'string' ? '' : 'ltr'}" data-sys="1">`;
    }
    switch (f.type) {
      case 'enum': {
        if (!f.options) {
          return `<input id="${id}" data-f="${f.name}" data-t="string" value="${esc(v ?? '')}" list="dl_${f.name}" ${roAttr} class="ltr"><datalist id="dl_${f.name}">${STATUS_SUGGEST.map(o => `<option value="${o}">`).join('')}</datalist>`;
        }
        const known = v == null || f.options.includes(v);
        return `<select id="${id}" data-f="${f.name}" data-t="enum" ${dis}><option value="">—</option>
          ${!known ? `<option value="${esc(v)}" selected>${esc(v)} (לא במילון)</option>` : ''}
          ${f.options.map(o => `<option value="${esc(o)}" ${o === v ? 'selected' : ''}>${esc(optLabel(f.name, o))}</option>`).join('')}</select>`;
      }
      case 'list': {
        const arr = Array.isArray(v) ? v : (v ? [v] : []);
        let opts = f.options;
        if (!opts && f.refPrefix) {
          const lbl = { TSK: 'CriticalTask', PHS: 'EvacuationPhase', SCR: 'ReferenceScenario' }[f.refPrefix];
          opts = [...new Set([...G.byLabel(lbl).filter(G.isCurrent).map(St.nodeKey), ...(f.refPrefix === 'PHS' ? Object.keys(S.types.EvacuationPhase.phaseLabels) : []),
            ...(f.refPrefix === 'SCR' ? ['SCR-A', 'SCR-B', 'SCR-C', 'SCR-D', 'SCR-E'] : []), ...arr])].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
        }
        if (opts && opts.length) {
          return `<div class="checks" id="${id}" data-f="${f.name}" data-t="list">${opts.map(o => `<label><input type="checkbox" value="${esc(o)}" ${arr.includes(o) ? 'checked' : ''} ${dis}> <bdi>${esc(f.refPrefix ? o : optLabel(f.name, o))}</bdi></label>`).join('')}</div>
            ${!ro ? `<input class="ltr small" data-extra-for="${f.name}" placeholder="קוד נוסף (אפשר כמה, מופרדים בפסיק)">` : ''}`;
        }
        return `<input id="${id}" data-f="${f.name}" data-t="listtext" value="${esc(arr.join(', '))}" ${roAttr} class="ltr" placeholder="ערכים מופרדים בפסיק">`;
      }
      case 'integer': case 'number':
        return `<input id="${id}" type="number" data-f="${f.name}" data-t="${f.type}" value="${v ?? ''}" ${f.min !== undefined ? `min="${f.min}"` : ''} ${f.max !== undefined ? `max="${f.max}"` : ''} step="${f.type === 'integer' ? 1 : 'any'}" ${roAttr} class="ltr" placeholder="ריק = לא ידוע">`;
      case 'boolean': {
        const val = v === true ? 'true' : v === false ? 'false' : 'null';
        return `<div class="tri ${ro ? 'locked' : ''}" id="${id}" data-f="${f.name}" data-t="boolean" role="radiogroup">
          ${[['true', 'כן'], ['false', 'לא'], ['null', 'לא ידוע']].map(([k, l]) => `<label><input type="radio" name="${id}" value="${k}" ${val === k ? 'checked' : ''} ${dis}>${l}</label>`).join('')}</div>`;
      }
      case 'date': case 'datetime':
        return `<input id="${id}" type="${f.type === 'date' ? 'date' : 'datetime-local'}" data-f="${f.name}" data-t="${f.type}" value="${esc(toLocalInput(v, f.type))}" ${roAttr} class="ltr">`;
      case 'json': {
        if (f.name === 'dimensions') {
          let obj = {};
          try { obj = typeof v === 'string' ? JSON.parse(v) : (v || {}); } catch (e) { obj = {}; }
          return `<div class="mapgrid" id="${id}" data-f="${f.name}" data-t="dims">${DIMENSIONS.map(([k, l]) => `<span>${l}</span><select data-dim="${k}" ${dis}><option value="">—</option>${['HIGH', 'MEDIUM', 'LOW', 'UNKNOWN'].map(o => `<option ${obj[k] === o ? 'selected' : ''} value="${o}">${optLabel('confidence', o)}</option>`).join('')}</select>`).join('')}</div>`;
        }
        return `<textarea id="${id}" data-f="${f.name}" data-t="json" class="ltr mono" ${roAttr} placeholder='JSON, למשל [{"link_type":"...","text":"...","basis":"EVIDENCE"}]'>${esc(typeof v === 'string' ? v : (v ? JSON.stringify(v, null, 1) : ''))}</textarea>`;
      }
      default: {
        const s = v == null ? '' : (Array.isArray(v) ? v.join(', ') : String(v));
        if (f.long || s.length > 90) return `<textarea id="${id}" data-f="${f.name}" data-t="string" ${roAttr} dir="auto">${esc(s)}</textarea>`;
        return `<input id="${id}" data-f="${f.name}" data-t="string" value="${esc(s)}" ${roAttr} dir="auto" ${f.max ? `data-max="${f.max}"` : ''}>`;
      }
    }
  }
  function readWidget(el) {
    const t = el.dataset.t, f = el.dataset.f;
    switch (t) {
      case 'enum': return el.value || null;
      case 'list': {
        const vals = $$('input[type=checkbox]', el).filter(c => c.checked).map(c => c.value);
        const extra = $(`[data-extra-for="${f}"]`, el.closest('.fld'));
        if (extra && extra.value.trim()) extra.value.split(',').map(x => x.trim()).filter(Boolean).forEach(x => { if (!vals.includes(x)) vals.push(x); });
        return vals.length ? vals : null;
      }
      case 'listtext': { const a = el.value.split(',').map(x => x.trim()).filter(Boolean); return a.length ? a : null; }
      case 'integer': return el.value === '' ? null : Math.trunc(Number(el.value));
      case 'number': return el.value === '' ? null : Number(el.value);
      case 'boolean': { const c = $('input:checked', el); return !c || c.value === 'null' ? null : c.value === 'true'; }
      case 'date': case 'datetime': return fromLocalInput(el.value, t);
      case 'dims': {
        const o = {}; $$('select', el).forEach(s => { if (s.value) o[s.dataset.dim] = s.value; });
        return Object.keys(o).length ? JSON.stringify(o) : null;
      }
      case 'json': return el.value.trim() || null;
      case 'xnum': return el.value === '' ? null : Number(el.value);
      case 'xarr': { const a = el.value.split(',').map(x => x.trim()).filter(Boolean); return a.length ? a : null; }
      default: return el.value.trim() === '' ? null : el.value;
    }
  }

  /* ================================================================ node page */
  let page = null; // {mode, label, node, before}
  function fieldBlock(f, v, ro, extraClass) {
    const req = f.req === 'required' || (page.mode === 'create' && (typeOf(page.label).createRequired || []).includes(f.name));
    const wide = f.long || f.type === 'json' || (f.type === 'list' && (f.options || f.refPrefix)) || f.name === 'dimensions';
    const help = [String(f.help || '').replace(/\s*[🆕🔷🟢]/gu, ''), f.cond ? 'חובה ' + f.cond.replace(/^אם/, 'אם') : '', f.type === 'enum' || f.type === 'list' ? '' : (f.values && f.values !== f.help ? 'ערכים: ' + f.values : '')].filter(Boolean).join(' · ');
    const badgeHtml = f.badge === 'new' ? '<span class="badge b-new">חדש</span>' : '';
    return `<div class="fld ${wide ? 'wide' : ''} ${extraClass || ''}" data-wrap="${esc(f.name)}">
      <label for="f_${esc(f.name)}">${esc(f.label)}${req ? '<span class="req" title="חובה">*</span>' : ''} <span class="fname">${esc(f.name)}</span>${dictUrl(page.label, f.name) ? `<a class="dictlink" href="${dictUrl(page.label, f.name)}" data-dict title="קפיצה למילון הערכים של השדה">מילון ערכים</a>` : ''}${badgeHtml}${ro && f.req !== 'system' && f.req !== 'computed' ? ' <span class="badge b-closed">נעול</span>' : ''}</label>
      ${widget(f, v, ro)}
      ${f.max ? `<span class="counter" data-counter="${esc(f.name)}"></span>` : ''}
      <span class="err" data-err="${esc(f.name)}"></span>
      <span class="help">${esc(help)}</span></div>`;
  }

  function isLocked(t, f, mode) {
    if (mode === 'create') return false;
    if (f.name === t.key) return true;
    if (t.lockAllAfterSave) return true;
    return (t.locked || []).includes(f.name);
  }

  function viewNode(label, key, mode, prefill) {
    const t = typeOf(label);
    let n = null;
    if (mode !== 'create') {
      n = G.find(label, key) || [...G.nodes.values()].find(x => x.uid === key);
      if (!n) { main.innerHTML = `<div class="card empty-state">לא נמצא צומת ${esc(label)} עם המזהה <bdi class="code">${esc(key)}</bdi>.<br><a href="#/type/${encodeURIComponent(label)}">חזרה לרשימה</a></div>`; return; }
    }
    const props = mode === 'create' ? createDefaults(t, prefill && prefill.props) : { ...n.props };
    page = { mode, label, node: n, before: mode === 'create' ? {} : { ...n.props }, prefill, touched: new Set(), checked: false };
    const closed = n && !G.isCurrent(n);
    const keyField = { name: t.key, type: 'string', req: 'key', label: 'מזהה', help: `לפי התבנית ${t.idPattern}. לא משתנה אחרי השמירה`, values: '' };
    const skel = S.skeleton;
    const ident = ['name_he', 'name_en', 'description'];
    const life = ['status', 'version', 'valid_from', 'valid_to', 'epistemic_class', 'confidence'];
    const sys = ['created_at', 'updated_at', 'updated_by', 'created_by_type'];
    const schemaNames = new Set([t.key, ...skel.map(f => f.name), ...t.fields.map(f => f.name)]);
    const extras = Object.keys(props).filter(k => !schemaNames.has(k)).sort();
    const sf = name => skel.find(f => f.name === name);
    const roAll = closed;

    let html = `<div class="crumbs"><a href="#/">סקירה</a> › <a href="#/type/${encodeURIComponent(label)}">${esc(t.he)}</a></div>`;
    if (mode === 'create') {
      html += `<div class="node-head"><div class="title"><h1>${esc(t.he)} חדש</h1><div class="muted">${esc(label)} · ${badge(t.status)}</div></div></div>`;
      if (prefill && prefill.note) html += `<div class="notice">${esc(prefill.note)}</div>`;
    } else {
      const fc = R.runGate().filter(f => f.uid === n.uid);
      html += `<div class="node-head"><div class="title"><div class="key">${esc(label)} · <bdi>${esc(St.nodeKey(n))}</bdi>${n.props.version ? ' · גרסה ' + esc(n.props.version) : ''}</div>
        <h1>${esc(St.displayName(n) || St.nodeKey(n))}</h1>
        <div class="row">${badge(t.status)}${closed ? '<span class="badge b-closed">גרסה קודמת (valid_to)</span>' : ''}${fc.length ? `<a href="#gateBox" class="badge b-warn">${fc.length} ממצאי שער</a>` : ''}
        ${R.missingRequired(n).length ? `<span class="badge b-warn" title="${esc(R.missingRequired(n).join(', '))}">${R.missingRequired(n).length} שדות חובה חסרים</span>` : ''}
        ${GRAPH_TYPES.has(label) && GRAPH_IDS.has(String(St.nodeKey(n))) ? graphBtn('node=' + encodeURIComponent(St.nodeKey(n)), 'הצומת בגרף הפיילוט, עם המידע עליו מכל אתרי המודל') : ''}</div></div></div>`;
      html += usageHtml(label, true);
      if (closed) {
        const nxt = G.out(n.uid, true).find(r => r.type === 'REPLACED_BY');
        html += `<div class="notice warn">זו גרסה קודמת, ולכן היא לקריאה בלבד.${nxt ? ` הגרסה הבאה: ${nodeLink(G.nodes.get(nxt.to))}${nxt.props.reason ? ' · ' + esc(nxt.props.reason) : ''}` : ''}</div>`;
      } else if (t.lockAllAfterSave) {
        html += `<div class="notice">צומת ${esc(label)} ננעל אחרי השמירה. תיקון נעשה בגרסה חדשה שמחליפה אותו.</div>`;
      }
    }
    html += `<form id="nodeForm" novalidate autocomplete="off">`;
    html += `<fieldset class="sec"><legend>זהות</legend><div class="fields">
      ${fieldBlock(keyField, props[t.key], roAll || isLocked(t, keyField, mode))}
      ${ident.map(nm => fieldBlock(sf(nm), props[nm], roAll || isLocked(t, sf(nm), mode))).join('')}</div></fieldset>`;
    if (t.fields.length) {
      html += `<fieldset class="sec"><legend>שדות ${esc(t.he)}</legend><div class="fields">
        ${t.fields.map(f => fieldBlock(f, props[f.name], roAll || isLocked(t, f, mode))).join('')}</div></fieldset>`;
    }
    html += `<fieldset class="sec"><legend>מחזור חיים ומעמד ראייתי</legend><div class="fields">
      ${life.map(nm => fieldBlock(sf(nm), props[nm], roAll || isLocked(t, sf(nm), mode))).join('')}</div></fieldset>`;
    if (extras.length) {
      html += `<fieldset class="sec"><legend>שדות מהפיילוט שלא באונטולוגיה (${extras.length})</legend>
        <p class="hint">השדות קיימים בגרף אבל לא בתבנית האידיאלית. לפי פרק המיפוי, למשל, name עובר ל-statement ו-population_capacity ל-planned_population. אפשר לערוך אותם, ולהעתיק את הערך לשדה החדש.</p><div class="fields">
        ${extras.map(k => extraBlock(k, props[k], roAll)).join('')}</div></fieldset>`;
    }
    if (mode !== 'create') {
      html += `<details class="more"><summary>שדות מערכת</summary><fieldset class="sec"><div class="fields">${sys.map(nm => fieldBlock(sf(nm), props[nm], true)).join('')}</div></fieldset></details>`;
    }
    html += `<div class="actions">
      ${roAll ? '' : (mode === 'create' ? `<button type="submit" class="primary">יצירה</button>` : (t.lockAllAfterSave ? '' : `<button type="submit" class="primary" id="saveBtn" disabled>שמירה</button>`))}
      ${mode !== 'create' && !roAll ? `<button type="button" id="verBtn" title="יוצר צומת חדש, סוגר את הישן ב-valid_to ומקשר ב-REPLACED_BY">שמירה כגרסה חדשה…</button>` : ''}
      ${roAll ? '' : `<button type="button" id="checkBtn">בדיקת הטופס</button>`}
      ${mode !== 'create' && !roAll ? `<button type="button" id="resetBtn" class="link" hidden>ביטול שינויים</button>` : ''}
      <span class="dirty-flag" id="dirtyFlag"></span><span class="spacer"></span>
      ${roAll ? '' : `<button type="button" class="link" id="cyBtn">הצגת ה-Cypher</button>`}
    </div><pre class="cy" id="cyPreview" hidden></pre></form>`;

    if (mode !== 'create') {
      html += `<section class="rels" id="relsBox"></section>`;
      html += `<section id="gateBox"></section>`;
    } else {
      html += `<p class="hint" style="margin-top:12px">אחרי היצירה אפשר להוסיף קשרים${(t.relPickers || []).length ? ': ' + t.relPickers.map(x => `<bdi class="code">${esc(x)}</bdi>`).join(', ') : ''}.</p>`;
    }
    main.innerHTML = html;
    bindForm();
    if (mode !== 'create') { renderRels(); renderNodeGate(); }
  }

  function extraBlock(k, v, ro) {
    let input;
    if (typeof v === 'boolean') input = widget({ name: k, type: 'boolean' }, v, ro).replace('data-t="boolean"', 'data-t="boolean" data-x="1"');
    else if (typeof v === 'number') input = `<input id="f_${esc(k)}" type="number" step="any" data-f="${esc(k)}" data-t="xnum" data-x="1" value="${v}" ${ro ? 'readonly' : ''} class="ltr">`;
    else if (Array.isArray(v)) input = `<input id="f_${esc(k)}" data-f="${esc(k)}" data-t="xarr" data-x="1" value="${esc(v.join(', '))}" ${ro ? 'readonly' : ''} class="ltr">`;
    else if (String(v).length > 90) input = `<textarea id="f_${esc(k)}" data-f="${esc(k)}" data-t="string" data-x="1" ${ro ? 'readonly' : ''} dir="auto">${esc(v)}</textarea>`;
    else input = `<input id="f_${esc(k)}" data-f="${esc(k)}" data-t="string" data-x="1" value="${esc(v)}" ${ro ? 'readonly' : ''} dir="auto">`;
    const map = MIGRATE[page.label] && MIGRATE[page.label][k];
    return `<div class="fld ${String(v).length > 90 ? 'wide' : ''}" data-wrap="${esc(k)}"><label for="f_${esc(k)}"><span class="fname" style="font-size:.85rem">${esc(k)}</span><span class="badge b-closed">פיילוט</span></label>${input}
      ${map && !ro ? `<button type="button" class="link small" data-migrate="${esc(k)}" data-to="${esc(map)}" style="align-self:flex-start">העתקה ל-${esc(map)}</button>` : ''}<span class="err" data-err="${esc(k)}"></span></div>`;
  }
  // מיפוי שדות פיילוט ← שדות אידיאליים (פרק "שינויים בשדות קיימים")
  const MIGRATE = {
    Mission: { population_capacity: 'planned_population', planned_duration_days: 'max_duration_days', status: 'plan_status' },
    CriticalTask: { name: 'statement' }, MissionObjective: { name: 'statement' }, PerformanceCriterion: { name: 'statement' },
    MissionConstraint: { description: 'statement' }, OrganizationalPurpose: { description: 'statement' }
  };

  function createDefaults(t, pre) {
    const p = { version: '1.0', valid_from: new Date().toISOString(), status: 'DRAFT' };
    p[t.key] = suggestId(t);
    if (t.fields.some(f => f.name === 'threshold_status')) p.threshold_status = 'THRESHOLD_MISSING';
    if (t.label === 'Mission') { p.owner = 'UNASSIGNED'; p.quality_gate_status = 'NOT_CHECKED'; p.record_status = 'DRAFT'; }
    if (t.label === 'Community') p.keep_together = true;
    if (t.label === 'Finding') p.detected_at = new Date().toISOString();
    return Object.assign(p, pre || {});
  }
  function suggestId(t) {
    const pat = t.idPattern || '';
    const m = pat.match(/^([A-Z][A-Z0-9-]*?-)(n+)$/);
    if (m) {
      const width = m[2].length;
      const re = new RegExp('^' + m[1].replace(/[-]/g, '\\-') + '(\\d+)$');
      let max = 0;
      G.byLabel(t.label).forEach(n => { const mm = String(St.nodeKey(n)).match(re); if (mm) max = Math.max(max, Number(mm[1])); });
      return m[1] + String(max + 1).padStart(width, '0');
    }
    const pre = pat.split('<')[0];
    return /^[A-Z]/.test(pre) ? pre : '';
  }

  function collect() {
    const form = $('#nodeForm');
    const out = {};
    $$('[data-f]', form).forEach(el => {
      if (el.dataset.sys) return;
      if (el.matches('[data-extra-for]')) return;
      out[el.dataset.f] = readWidget(el);
    });
    return out;
  }
  // ממזג את הטופס עם הערכים הקודמים ומחשב שדות נגזרים
  function proposed() {
    const vals = collect();
    const p = { ...page.before, ...vals };
    Object.keys(p).forEach(k => { if (p[k] === null || p[k] === undefined) delete p[k]; });
    if (page.label === 'Evidence') {
      const oc = R.computeOverallConfidence(p);
      if (oc) p.overall_confidence = oc; else delete p.overall_confidence;
    }
    return p;
  }
  function diff(before, after) {
    const patch = {};
    const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
    for (const k of keys) {
      if (['created_at', 'updated_at', 'updated_by', 'created_by_type'].includes(k)) continue;
      const a = before[k], b = after[k];
      if (JSON.stringify(a ?? null) !== JSON.stringify(b ?? null)) patch[k] = b === undefined ? null : b;
    }
    return patch;
  }

  function showErrors(force) {
    const p = proposed();
    const errs = R.validateForm(page.label, p, { mode: page.mode, before: page.before, node: page.node });
    $$('[data-err]').forEach(e => { e.textContent = ''; e.className = 'err'; e.closest('.fld') && e.closest('.fld').classList.remove('invalid'); });
    for (const e of errs) {
      if (!force && !page.checked && !page.touched.has(e.field)) continue;
      const box = $(`[data-err="${CSS.escape(e.field)}"]`);
      if (!box) continue;
      box.textContent = (box.textContent ? box.textContent + ' · ' : '') + e.msg + (e.code ? ` (${e.code})` : '');
      box.className = e.blocking ? 'err' : 'warn';
      if (e.blocking) box.closest('.fld').classList.add('invalid');
    }
    return errs;
  }

  function bindForm() {
    const form = $('#nodeForm');
    const update = ev => {
      if (ev && ev.target) {
        const w = ev.target.closest('[data-wrap]');
        if (w) page.touched.add(w.dataset.wrap);
        // R5: מחיקת ערך סף מחזירה את המעמד ל-THRESHOLD_MISSING
        const f = ev.target.dataset.f;
        if ((f === 'target_value' || f === 'acceptance_threshold') && ev.target.value === '') { const ts = $('#f_threshold_status'); if (ts && !ts.disabled) ts.value = 'THRESHOLD_MISSING'; }
      }
      $$('[data-counter]').forEach(c => {
        const inp = $('#f_' + CSS.escape(c.dataset.counter)); const max = Number(inp.dataset.max || 200);
        c.textContent = inp.value.length ? `${inp.value.length}/${max}` : ''; c.classList.toggle('over', inp.value.length > max);
      });
      if (page.label === 'Evidence') { const oc = R.computeOverallConfidence(proposed()); const el = $('#f_overall_confidence'); if (el) el.value = oc ? optLabel('confidence', oc) : ''; }
      const p = proposed();
      const patch = page.mode === 'create' ? p : diff(page.before, p);
      const dirty = Object.keys(patch).length > 0;
      const sb = $('#saveBtn'); if (sb) sb.disabled = !dirty;
      const rb = $('#resetBtn'); if (rb) rb.hidden = !dirty;
      $('#dirtyFlag').textContent = page.mode !== 'create' && dirty ? `${Object.keys(patch).length} שדות שונו` : '';
      if (!$('#cyPreview').hidden) previewCypher();
      showErrors();
    };
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('focusout', e => { const w = e.target.closest && e.target.closest('[data-wrap]'); if (w) { page.touched.add(w.dataset.wrap); showErrors(); } });
    form.addEventListener('submit', e => { e.preventDefault(); save(); });
    const cb = $('#checkBtn'); if (cb) cb.addEventListener('click', () => {
      page.checked = true; const errs = showErrors(true);
      const b = errs.filter(e => e.blocking).length, w = errs.length - b;
      toast(errs.length ? `${b} שגיאות חוסמות, ${w} אזהרות` : 'הטופס תקין', b > 0);
    });
    const rb = $('#resetBtn'); if (rb) rb.addEventListener('click', () => route());
    const vb = $('#verBtn'); if (vb) vb.addEventListener('click', newVersionDialog);
    const cy = $('#cyBtn'); if (cy) cy.addEventListener('click', () => { const p = $('#cyPreview'); p.hidden = !p.hidden; cy.textContent = p.hidden ? 'הצגת ה-Cypher' : 'הסתרת ה-Cypher'; if (!p.hidden) previewCypher(); });
    $$('[data-migrate]').forEach(b => b.addEventListener('click', () => {
      const src = $('#f_' + CSS.escape(b.dataset.migrate)), dst = $('#f_' + CSS.escape(b.dataset.to));
      if (!src || !dst) return;
      if (dst.tagName === 'SELECT') {
        if (![...dst.options].some(o => o.value === src.value)) { toast(`הערך ${src.value} לא במילון של ${b.dataset.to}. בחרו ערך מהרשימה`, true); dst.focus(); return; }
      }
      dst.value = src.value; dst.dispatchEvent(new Event('input', { bubbles: true }));
      toast(`הועתק ל-${b.dataset.to}. השדה הישן נשאר עד שתרוקנו אותו`);
    }));
    update();
  }

  function buildMutation() {
    const p = proposed();
    const t = typeOf(page.label);
    if (page.mode === 'create') {
      const m = St.M.createNode(page.label, p, user());
      if (page.prefill && page.prefill.linkFrom) {
        const src = G.nodes.get(page.prefill.linkFrom);
        const fake = { uid: '__new__', label: page.label, props: { [t.key]: p[t.key] } };
        const rm = St.M.createRel(page.prefill.relType, src, fake, {}, user());
        return {
          desc: m.desc + ' + ' + rm.desc, statements: [...m.statements, ...rm.statements],
          apply() { const n = m.apply(); G.addRel(page.prefill.relType, src.uid, n.uid, { created_at: St.nowIso(), created_by: user() }); return n; }
        };
      }
      return m;
    }
    const patch = diff(page.before, p);
    return Object.keys(patch).length ? St.M.updateNode(page.node, patch, user(), { bumpMinor: true }) : null;
  }
  function previewCypher() {
    const box = $('#cyPreview');
    try { const m = buildMutation(); box.textContent = m ? m.statements.map(St.inline).join(';\n\n') + ';' : '// אין שינויים'; }
    catch (e) { box.textContent = '// ' + e.message; }
  }

  async function save() {
    page.checked = true;
    const errs = showErrors(true).filter(e => e.blocking);
    if (errs.length) { toast(`יש ${errs.length} שגיאות שחוסמות שמירה`, true); const f = $('.fld.invalid input, .fld.invalid select, .fld.invalid textarea'); if (f) f.focus(); return; }
    const m = buildMutation();
    if (!m) { toast('אין שינויים לשמירה'); return; }
    try {
      const n = await commit(m, page.mode === 'create' ? 'הצומת נוצר' : 'השינויים נשמרו');
      const target = page.mode === 'create' ? n : page.node;
      location.hash = nodeUrl(target);
      route();
    } catch (e) { /* ההודעה כבר הוצגה */ }
  }

  function newVersionDialog() {
    const n = page.node, t = typeOf(page.label);
    const p = proposed();
    const patch = diff(page.before, p);
    delete patch[t.key];
    const errs = R.validateForm(page.label, { ...p, [t.key]: '__tmp__' }, { mode: 'update', before: page.before, node: n }).filter(e => e.blocking && e.field !== t.key);
    if (errs.length) { page.checked = true; showErrors(true); toast('תקנו קודם את השגיאות בטופס', true); return; }
    const dlg = $('#dlg');
    const sug = suggestNextKey(n);
    dlg.innerHTML = `<form method="dialog" id="verForm"><h2>שמירה כגרסה חדשה</h2>
      <p class="small muted">נוצר צומת חדש עם ${Object.keys(patch).length ? `${Object.keys(patch).length} השינויים שבטופס` : 'אותם ערכים'}. הצומת <bdi class="code">${esc(St.nodeKey(n))}</bdi> נסגר ב-valid_to, נוצר קשר REPLACED_BY, וכל ${G.out(n.uid).length + G.inc(n.uid).length} הקשרים הפעילים מועתקים לגרסה החדשה. שום דבר לא נמחק.</p>
      <div class="fld"><label for="vKey">מזהה הגרסה החדשה <span class="fname">${esc(t.key)}</span></label><input id="vKey" class="ltr" required value="${esc(sug)}"><span class="help">לפי התבנית ${esc(t.idPattern)}</span><span class="err" id="vKeyErr"></span></div>
      <div class="fld"><label for="vReason">סיבת השינוי <span class="req">*</span></label><input id="vReason" required placeholder="למשל: החלטת בעל המודל, מעבר לרצועות מרחק"></div>
      <div class="row"><button value="cancel" formnovalidate>ביטול</button><button value="ok" class="primary" id="vOk">יצירת גרסה</button></div></form>`;
    dlg.showModal();
    $('#vOk').addEventListener('click', async e => {
      e.preventDefault();
      const k = $('#vKey').value.trim(), reason = $('#vReason').value.trim();
      const kerr = R.validateForm(page.label, { ...p, [t.key]: k }, { mode: 'create' }).filter(x => x.field === t.key);
      $('#vKeyErr').textContent = kerr.map(x => x.msg).join(' · ');
      if (kerr.length) return;
      if (!reason) { $('#vReason').focus(); return; }
      try {
        const w = await commit(St.M.newVersion(n, k, patch, reason, user()), 'נוצרה גרסה חדשה');
        dlg.close(); location.hash = nodeUrl(w);
      } catch (err) { /* הוצג */ }
    });
  }
  function suggestNextKey(n) {
    const k = String(St.nodeKey(n));
    const m = k.match(/^(.*-V)(\d+)$/i);
    return m ? m[1] + (Number(m[2]) + 1) : k + '-V2';
  }

  /* ================================================================ relations */
  const relState = { showClosed: false };
  function relDef(type) { return S.relations.find(r => r.type === type); }
  function allowedRels(label, dir) {
    return S.relations.filter(r => (dir === 'out' ? r.from : r.to).some(x => x === label || x === '*') && r.type !== 'REPLACED_BY' && !r.derived);
  }
  function renderRels() {
    const n = page.node, box = $('#relsBox');
    if (!box) return;
    const outs = G.out(n.uid, relState.showClosed), ins = G.inc(n.uid, relState.showClosed);
    const closedCount = G.out(n.uid, true).length + G.inc(n.uid, true).length - G.out(n.uid).length - G.inc(n.uid).length;
    const ro = !G.isCurrent(n);
    const row = (r, other, dir) => {
      const props = Object.entries(r.props).filter(([k]) => !['created_at', 'created_by', 'valid_to', 'closed_by', 'close_reason'].includes(k));
      return `<tr class="${r.props.valid_to ? 'closed' : ''}"><td class="rel-type">${dir === 'out' ? '' : '← '}${esc(r.type)}${dir === 'out' ? ' →' : ''}</td>
        <td class="key">${other ? `${nodeLink(other)} <span class="muted small">${esc(other.label)}</span>` : '?'}</td><td>${esc(other ? shortName(other, 70) : '')}</td>
        <td class="small">${props.map(([k, v]) => `<span class="chip">${esc(k)}: ${esc(Array.isArray(v) ? v.join(', ') : v)}</span>`).join(' ') || '<span class="muted">–</span>'}</td>
        <td>${!r.props.valid_to && !ro ? `<button class="small danger" data-close="${esc(r.rid)}" title="סגירה ב-valid_to. הקשר לא נמחק">סגירה</button>` : (r.props.valid_to ? `<span class="small muted">נסגר ${esc(String(r.props.valid_to).slice(0, 10))}</span>` : '')}</td></tr>`;
    };
    const suggested = (typeOf(n.label).relPickers || []).filter(x => relDef(x));
    let html = `<h2>קשרים <span class="muted small" style="font-weight:400">${outs.length + ins.length}</span></h2>
      <div class="row small">${closedCount ? `<label><input type="checkbox" id="relClosed" ${relState.showClosed ? 'checked' : ''}> להציג ${closedCount} קשרים סגורים</label>` : ''}
      ${suggested.length ? `<span class="muted">קשרים בתבנית הטופס:</span> ${suggested.map(x => `<button type="button" class="small" data-quick="${x}">${x}</button>`).join(' ')}` : ''}</div>`;
    html += (outs.length + ins.length) ? `<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>קשר</th><th>צומת</th><th>שם</th><th>מאפיינים</th><th></th></tr></thead><tbody>
      ${outs.map(r => row(r, G.nodes.get(r.to), 'out')).join('')}${ins.map(r => row(r, G.nodes.get(r.from), 'in')).join('')}</tbody></table></div>`
      : `<p class="muted">אין קשרים.</p>`;
    if (!ro) {
      html += `<form class="relform" id="relForm" autocomplete="off">
        <div class="fld"><label for="rDir">כיוון</label><select id="rDir"><option value="out">יוצא מהצומת</option><option value="in">נכנס לצומת</option></select></div>
        <div class="fld"><label for="rType">סוג הקשר</label><select id="rType"></select></div>
        <div class="fld"><label for="rLabel">סוג הצומת השני</label><select id="rLabel"></select></div>
        <div class="fld"><label for="rNode">הצומת</label><input id="rNode" list="rNodeList" placeholder="הקלידו מזהה או שם"><datalist id="rNodeList"></datalist></div>
        <div class="full hint" id="rMeaning"></div>
        <div class="full" id="rProps"></div>
        <div class="full row"><button type="submit" class="primary small">הוספת קשר</button><span class="err small" id="rErr"></span></div></form>`;
    }
    box.innerHTML = html;
    const rc = $('#relClosed'); if (rc) rc.addEventListener('change', e => { relState.showClosed = e.target.checked; renderRels(); });
    $$('[data-close]', box).forEach(b => b.addEventListener('click', async () => {
      const r = G.rels.get(b.dataset.close);
      const reason = prompt('סיבת הסגירה (לא חובה):', '');
      if (reason === null) return;
      try { await commit(St.M.closeRel(r, user(), reason.trim() || null), 'הקשר נסגר'); renderRels(); renderNodeGate(); } catch (e) { /* הוצג */ }
    }));
    if (!ro) bindRelForm(suggested);
  }

  function bindRelForm(suggested) {
    const n = page.node;
    const dir = $('#rDir'), type = $('#rType'), lab = $('#rLabel'), nodeIn = $('#rNode'), dl = $('#rNodeList');
    const fillTypes = () => {
      const list = allowedRels(n.label, dir.value);
      type.innerHTML = list.map(r => `<option value="${r.type}">${r.type}</option>`).join('');
      fillLabels();
    };
    const fillLabels = () => {
      const r = relDef(type.value); if (!r) return;
      let labels = dir.value === 'out' ? r.to : r.from;
      if (labels.includes('*')) labels = [...new Set([...G.nodes.values()].map(x => x.label))].sort();
      lab.innerHTML = labels.map(l => `<option value="${l}">${esc(typeOf(l).he)} (${l}) · ${G.byLabel(l).filter(G.isCurrent).length}</option>`).join('');
      $('#rMeaning').textContent = r.meaning ? `${r.type}: ${r.meaning}` : '';
      $('#rProps').innerHTML = r.props.length ? `<div class="fields">${r.props.map(p => {
        const id = 'rp_' + p.name;
        let inp;
        if (p.options) inp = `<select id="${id}" data-rp="${p.name}"><option value="">—</option>${p.options.map(o => `<option>${o}</option>`).join('')}</select>`;
        else if (p.type === 'boolean') inp = `<select id="${id}" data-rp="${p.name}" data-bool="1"><option value="">לא ידוע</option><option value="true">כן</option><option value="false">לא</option></select>`;
        else if (p.type === 'number') inp = `<input id="${id}" type="number" step="any" data-rp="${p.name}" data-num="1" class="ltr">`;
        else if (p.type === 'datetime') inp = `<input id="${id}" type="datetime-local" data-rp="${p.name}" data-dt="1" class="ltr">`;
        else inp = `<input id="${id}" data-rp="${p.name}" dir="auto">`;
        return `<div class="fld"><label for="${id}">מאפיין הקשר <span class="fname">${p.name}</span></label>${inp}</div>`;
      }).join('')}</div>` : '';
      fillNodes();
      warnCardinality();
    };
    const fillNodes = () => {
      const list = G.byLabel(lab.value).filter(G.isCurrent).filter(x => x.uid !== n.uid);
      dl.innerHTML = list.map(x => `<option value="${esc(St.nodeKey(x))}">${esc(shortName(x, 70))}</option>`).join('');
      nodeIn.placeholder = list.length ? `${list.length} צמתים. הקלידו מזהה או שם` : `אין צמתי ${lab.value}. צרו אחד קודם`;
    };
    const warnCardinality = () => {
      const e = $('#rErr');
      e.textContent = '';
      if (type.value === 'OWNED_BY' && dir.value === 'out' && G.out(n.uid).some(r => r.type === 'OWNED_BY')) { e.className = 'warn small'; e.textContent = 'כבר יש בעלים. הוספה תסגור את הקודם (R1: בעלים יחיד)'; }
    };
    dir.addEventListener('change', fillTypes);
    type.addEventListener('change', fillLabels);
    lab.addEventListener('change', fillNodes);
    fillTypes();
    $$('[data-quick]').forEach(b => b.addEventListener('click', () => {
      const r = relDef(b.dataset.quick);
      dir.value = r.from.includes(n.label) || r.from.includes('*') ? 'out' : 'in';
      fillTypes(); type.value = b.dataset.quick; fillLabels(); nodeIn.focus();
    }));
    $('#relForm').addEventListener('submit', async e => {
      e.preventDefault();
      const err = $('#rErr'); err.className = 'err small';
      const q = nodeIn.value.trim();
      const cand = G.byLabel(lab.value).filter(G.isCurrent);
      const other = cand.find(x => String(St.nodeKey(x)) === q) || cand.filter(x => St.displayName(x).includes(q)).length === 1 && cand.find(x => St.displayName(x).includes(q));
      if (!other) { err.textContent = 'בחרו צומת קיים מהרשימה'; nodeIn.focus(); return; }
      const props = {};
      $$('[data-rp]').forEach(i => {
        if (i.value === '') return;
        props[i.dataset.rp] = i.dataset.bool ? i.value === 'true' : i.dataset.num ? Number(i.value) : i.dataset.dt ? new Date(i.value).toISOString() : i.value;
      });
      const [a, b] = dir.value === 'out' ? [n, other] : [other, n];
      if (G.out(a.uid).some(r => r.type === type.value && r.to === b.uid)) { err.textContent = 'הקשר הזה כבר קיים'; return; }
      if (type.value === 'VERIFIED_BY' && a.label === 'Verification') {
        const owners = G.out(a.uid).filter(r => r.type === 'VERIFIES').flatMap(r => G.out(r.to).filter(x => x.type === 'OWNED_BY').map(x => x.to));
        if (owners.includes(b.uid)) { err.textContent = 'המאמת חייב להיות שונה מבעל הפעולה (V-COMMON-5)'; return; }
      }
      const muts = [];
      if (type.value === 'OWNED_BY') G.out(a.uid).filter(r => r.type === 'OWNED_BY').forEach(r => muts.push(St.M.closeRel(r, user(), 'החלפת בעלים')));
      if (type.value === 'OWNED_BY' && !props.since) props.since = St.nowIso();
      muts.push(St.M.createRel(type.value, a, b, props, user()));
      try { await commit(muts.length > 1 ? combine(muts) : muts[0], 'הקשר נוסף'); renderRels(); renderNodeGate(); } catch (e2) { /* הוצג */ }
    });
  }

  function renderNodeGate() {
    const box = $('#gateBox'); if (!box) return;
    const n = page.node;
    const all = R.runGate();
    const mine = all.filter(f => f.uid === n.uid);
    const miss = R.missingRequired(n);
    let html = `<h2>שער האיכות לצומת</h2>`;
    if (n.label === 'Mission') {
      const comp = R.gateStatusFor(n, all);
      const stored = n.props.quality_gate_status;
      html += `<div class="notice ${comp === stored ? 'ok' : 'warn'}">תוצאת השער המחושבת: <b>${esc(optLabel('quality_gate_status', comp))}</b>. הערך השמור: ${esc(stored ? optLabel('quality_gate_status', stored) : '—')}.
        ${comp !== stored && G.isCurrent(n) ? ` <button type="button" class="small" id="setGate">עדכון quality_gate_status ל-${esc(comp)}</button>` : ''}</div>`;
    }
    html += mine.length ? `<div class="tbl-wrap"><table><thead><tr><th>חומרה</th><th>כלל</th><th>בדיקה</th><th></th></tr></thead><tbody>
      ${mine.map((f, i) => `<tr><td>${sev(f.sev)}</td><td class="key">${esc(f.rule)}</td><td>${esc(f.msg)}${f.findingType ? ` <span class="chip">${esc(f.findingType)}</span>` : ''}</td>
      <td>${G.isCurrent(n) ? `<button type="button" class="small" data-mkfind="${i}">יצירת Finding</button>` : ''}</td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">אין הפרות של R1–R8 או V-* בצומת הזה.</p>`;
    if (miss.length) html += `<p class="small">שדות חובה לפי האונטולוגיה שעוד לא מולאו: ${miss.map(m => `<bdi class="code">${esc(m)}</bdi>`).join(', ')}</p>`;
    box.innerHTML = html;
    const sg = $('#setGate');
    if (sg) sg.addEventListener('click', async () => {
      try { await commit(St.M.updateNode(n, { quality_gate_status: R.gateStatusFor(n, R.runGate()) }, user()), 'quality_gate_status עודכן'); route(); } catch (e) { /* הוצג */ }
    });
    $$('[data-mkfind]', box).forEach(b => b.addEventListener('click', () => startFinding(n, mine[Number(b.dataset.mkfind)])));
  }

  function startFinding(n, f) {
    const short = String(St.nodeKey(n)).replace(/^MIS-EVAC-/, '').replace(/[^A-Z0-9]/gi, '').slice(0, 8).toUpperCase() || 'GEN';
    let i = 1; while (G.find('Finding', `FND-${short}-${String(i).padStart(2, '0')}`)) i++;
    const layer = typeOf(n.label).layer || 1;
    const ruleCode = f.rule.startsWith('R') ? (S.types.Finding.fields.find(x => x.name === 'gate_rule').options.find(o => o.startsWith(f.rule)) || null) : null;
    window.__prefill = {
      props: { finding_id: `FND-${short}-${String(i).padStart(2, '0')}`, finding_type: f.findingType || null, severity: f.sev, gate_rule: ruleCode, layer, description: f.msg, detected_by: 'AUDIT', status: 'DRAFT' },
      linkFrom: n.uid, relType: 'HAS_FINDING', note: `ממצא חדש מתוך שער האיכות. בשמירה נוצר גם קשר HAS_FINDING מ-${St.nodeKey(n)}.`
    };
    location.hash = '#/new/Finding';
  }

  /* ================================================================ gate page */
  const gateState = { sev: '', rule: '' };
  function viewGate() {
    const all = R.runGate();
    const rules = [...new Set(all.map(f => f.rule))].sort();
    const rows = all.filter(f => (!gateState.sev || f.sev === gateState.sev) && (!gateState.rule || f.rule === gateState.rule));
    const by = {}; all.forEach(f => { by[f.sev] = (by[f.sev] || 0) + 1; });
    const missions = G.byLabel('Mission').filter(G.isCurrent);
    let html = `<h1>שער האיכות</h1><p class="muted">הכללים R1–R8 וכללי V-* רצים על כל הגרף שבזיכרון, לפי פרק "כללי תקינות ושער האיכות". הבדיקה לא כותבת לגרף. אפשר ליצור Finding מכל הפרה, ולעדכן את quality_gate_status של משימה.</p>`;
    const total = all.length || 1;
    html += `<div class="bar" style="margin:10px 0 4px">${['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(s => by[s] ? `<span class="sev-${s}" style="width:${by[s] / total * 100}%"></span>` : '').join('')}</div>
      <div class="row small">${['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(s => `${sev(s)} ${by[s] || 0}`).join(' &nbsp; ')}</div>`;
    if (missions.length) {
      html += `<h2>תוצאת השער לפי משימה</h2><div class="tbl-wrap"><table><thead><tr><th>משימה</th><th>שם</th><th>מחושב</th><th>שמור בגרף</th><th></th></tr></thead><tbody>
        ${missions.map(m => { const c = R.gateStatusFor(m, all), s = m.props.quality_gate_status; return `<tr><td class="key">${nodeLink(m)}</td><td>${esc(shortName(m, 60))}</td><td><b>${esc(optLabel('quality_gate_status', c))}</b></td><td>${esc(s ? optLabel('quality_gate_status', s) : '—')}</td>
        <td>${c !== s ? `<button class="small" data-setgate="${esc(m.uid)}">עדכון ל-${esc(c)}</button>` : '<span class="badge b-pilot">תואם</span>'}</td></tr>`; }).join('')}</tbody></table></div>
        <p class="hint">החישוב: ממצא CRITICAL ⇒ נכשל; R7 קריטי ⇒ טרם אושר; HIGH ⇒ נדרשת הבהרה; MEDIUM או LOW ⇒ מוכן עם אזהרות. נחשבים ממצאי המשימה ומשימותיה הקריטיות.</p>`;
    }
    html += `<h2>הפרות (${rows.length})</h2><div class="row"><select id="gSev"><option value="">כל החומרות</option>${['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(s => `<option ${gateState.sev === s ? 'selected' : ''} value="${s}">${SEV_HE[s]}</option>`).join('')}</select>
      <select id="gRule"><option value="">כל הכללים</option>${rules.map(r => `<option ${gateState.rule === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>`;
    html += `<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>חומרה</th><th>כלל</th><th>צומת</th><th>בדיקה</th><th>סוג ממצא</th><th></th></tr></thead><tbody>
      ${rows.map((f, i) => { const n = f.uid && G.nodes.get(f.uid); return `<tr><td>${sev(f.sev)}</td><td class="key">${esc(f.rule)}</td><td>${n ? nodeLink(n) + ` <span class="muted small">${esc(n.label)}</span>` : '<span class="muted">הגרף כולו</span>'}</td><td>${esc(f.msg)}</td><td class="small">${esc(f.findingType || '')}</td>
      <td>${n ? `<button class="small" data-mk="${i}">יצירת Finding</button>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
    main.innerHTML = html;
    $('#gSev').addEventListener('change', e => { gateState.sev = e.target.value; viewGate(); });
    $('#gRule').addEventListener('change', e => { gateState.rule = e.target.value; viewGate(); });
    $$('[data-mk]').forEach(b => b.addEventListener('click', () => { const f = rows[Number(b.dataset.mk)]; startFinding(G.nodes.get(f.uid), f); }));
    $$('[data-setgate]').forEach(b => b.addEventListener('click', async () => {
      const m = G.nodes.get(b.dataset.setgate);
      try { await commit(St.M.updateNode(m, { quality_gate_status: R.gateStatusFor(m, R.runGate()) }, user()), 'quality_gate_status עודכן'); viewGate(); } catch (e) { /* הוצג */ }
    }));
  }

  /* ================================================================ journal */
  function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain;charset=utf-8' }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function viewJournal() {
    const pend = St.journal.filter(j => !j.synced);
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    let html = `<h1>יומן שינויים וייצוא</h1>`;
    html += St.mode === 'local'
      ? `<div class="notice">במצב מקומי השינויים נשמרים בדפדפן. כדי להעביר אותם לגרף: מורידים את קובץ ה-Cypher, מדביקים אותו ב-Query של קונסול Aura ומריצים. אחרי ההרצה מסמנים "הועבר לגרף".</div>`
      : `<div class="notice ok">מחובר ל-Neo4j: כל שינוי נכתב מיד לגרף, והיומן הוא תיעוד בלבד.</div>`;
    html += `<div class="row" style="margin:10px 0 4px">
      <button class="primary" id="dlCy" ${pend.length ? '' : 'disabled'}>הורדת ${pend.length} שינויים כ-Cypher</button>
      <button id="cpCy" ${pend.length ? '' : 'disabled'}>העתקה ללוח</button>
      <button id="markSync" ${pend.length ? '' : 'disabled'}>סימון "הועבר לגרף"</button>
      <span class="spacer"></span>
      <button id="dlJson">ייצוא הגרף כ-JSON</button>
      ${St.mode === 'local' ? `<label class="btn" for="upJson">ייבוא JSON</label><input type="file" id="upJson" accept=".json,application/json" hidden>
      <button class="danger" id="resetSeed">איפוס לגרף הפיילוט</button>` : ''}</div>`;
    if (pend.length) html += `<details class="more"><summary>תצוגה מקדימה של ה-Cypher</summary><pre class="cy">${esc(St.pendingCypher())}</pre></details>`;
    const list = St.journal.slice().reverse();
    html += `<h2>היסטוריה (${list.length})</h2>` + (list.length ? `<div class="tbl-wrap"><table><thead><tr><th>מועד</th><th>שינוי</th><th>מצב</th><th>Cypher</th></tr></thead><tbody>
      ${list.map(j => `<tr><td class="small" style="white-space:nowrap">${esc(j.ts.replace('T', ' ').slice(0, 19))}</td><td>${esc(j.desc)}</td><td>${j.synced ? '<span class="badge b-pilot">בגרף</span>' : '<span class="badge b-warn">ממתין</span>'}</td>
      <td><details><summary class="small" style="cursor:pointer;color:var(--accent)">הצגה</summary><pre class="cy">${esc(j.cypher)}</pre></details></td></tr>`).join('')}</tbody></table></div>` : `<p class="muted">היומן ריק.</p>`);
    main.innerHTML = html;
    const dl = $('#dlCy'); if (dl) dl.addEventListener('click', () => download(`ontology-changes-${stamp}.cypher`, `// שינויים מאפליקציית ישויות האונטולוגיה, ${new Date().toLocaleString('he-IL')}\n// להרצה ב-Query של קונסול Neo4j Aura. כל פקודה מסתיימת ב-;\n\n` + St.pendingCypher() + '\n'));
    const cp = $('#cpCy'); if (cp) cp.addEventListener('click', async () => { try { await navigator.clipboard.writeText(St.pendingCypher()); toast('הועתק ללוח'); } catch (e) { toast('ההעתקה נכשלה. השתמשו בהורדה', true); } });
    const ms = $('#markSync'); if (ms) ms.addEventListener('click', () => { if (confirm(`לסמן ${pend.length} שינויים כאילו הורצו בגרף?`)) { St.markSynced(); viewJournal(); } });
    $('#dlJson').addEventListener('click', () => download(`ontology-graph-${stamp}.json`, St.exportJson(), 'application/json'));
    const up = $('#upJson'); if (up) up.addEventListener('change', async () => {
      const f = up.files[0]; if (!f) return;
      if (!confirm('הייבוא מחליף את הגרף המקומי. להמשיך?')) return;
      try { St.importJson(await f.text()); toast('הגרף יובא'); viewJournal(); } catch (e) { toast('הייבוא נכשל: ' + e.message, true); }
    });
    const rs = $('#resetSeed'); if (rs) rs.addEventListener('click', () => { if (confirm('לאפס את הנתונים המקומיים ואת היומן, ולחזור לגרף הפיילוט? שינויים שלא יוצאו יאבדו.')) { St.resetLocal(); toast('אופס לגרף הפיילוט'); viewJournal(); } });
  }

  /* ================================================================ connect */
  const CONN_KEY = 'mrfps-ontology-app:conn';
  function viewConnect() {
    const saved = JSON.parse(localStorage.getItem(CONN_KEY) || '{}');
    const info = St.neoInfo();
    let html = `<h1>חיבור ל-Neo4j</h1>`;
    if (St.mode === 'neo4j') {
      html += `<div class="notice ok">מחובר ל-<bdi class="code">${esc(info.uri)}</bdi> כמשתמש <bdi class="code">${esc(info.user)}</bdi>. שינויים נכתבים לגרף מיד, בטרנזקציה.</div>
        <div class="row"><button id="reloadBtn">טעינה מחדש מהגרף</button><button id="discBtn" class="danger">ניתוק וחזרה למצב מקומי</button></div>`;
    } else {
      html += `<p>במצב Neo4j האפליקציה קוראת את כל הגרף בכניסה, וכל שמירה רצה ישירות עליו. הסיסמה נשלחת רק לשרת Neo4j ולא נשמרת: לא בדפדפן ולא בקובץ.</p>
      <form id="connForm" class="card" style="max-width:620px" autocomplete="off">
        <div class="fld"><label for="cUri">כתובת (URI)</label><input id="cUri" class="ltr" required value="${esc(saved.uri || '')}" placeholder="neo4j+s://xxxxxxxx.databases.neo4j.io"><span class="help">ב-Aura: הכתובת מעמוד המופע, מתחילה ב-neo4j+s://</span></div>
        <div class="fld"><label for="cUser">שם משתמש</label><input id="cUser" class="ltr" required value="${esc(saved.user || 'neo4j')}"></div>
        <div class="fld"><label for="cPass">סיסמה</label><input id="cPass" type="password" class="ltr" required autocomplete="new-password"><span class="help">סיסמת מסד הנתונים של המופע (לא סיסמת החשבון ב-Aura)</span></div>
        <div class="fld"><label for="cDb">מסד נתונים (לא חובה)</label><input id="cDb" class="ltr" value="${esc(saved.database || '')}" placeholder="ריק = ברירת המחדל"></div>
        <div class="row" style="margin-top:10px"><button class="primary" type="submit" id="connBtn">התחברות</button><span class="err" id="connErr"></span></div>
      </form>
      <p class="hint">מנהל ההתקן של Neo4j נטען מ-cdn.jsdelivr.net בזמן ההתחברות. בלי רשת, המצב המקומי ממשיך לעבוד.</p>`;
    }
    html += `<h2>שם המעדכן</h2><p class="small muted">נרשם בשדה updated_by בכל שינוי. מומלץ תפקיד או כינוי, לא כתובת מייל.</p>
      <div class="row"><input id="userName" value="${esc(user())}" style="width:260px"><button id="saveUser">שמירה</button></div>`;
    if (St.mode === 'neo4j') {
      html += `<h2>שאילתת קריאה</h2><p class="small muted">רצה בסשן קריאה בלבד: פקודות כתיבה ייכשלו. לשינויים משתמשים בטפסים.</p>
        <textarea id="qText" class="ltr mono" rows="4">MATCH (t:CriticalTask {node_id:'TSK-07'}) UNWIND keys(t) AS field RETURN field, t[field] AS value ORDER BY field</textarea>
        <div class="row" style="margin:6px 0"><button id="qRun" class="primary">הרצה</button></div><div id="qOut"></div>`;
    }
    main.innerHTML = html;
    $('#saveUser').addEventListener('click', () => { const v = $('#userName').value.trim(); if (/@/.test(v) && !confirm('נראה כמו כתובת מייל. לשמור בכל זאת?')) return; localStorage.setItem(USER_KEY, v || 'web-app'); toast('נשמר'); });
    const cf = $('#connForm');
    if (cf) cf.addEventListener('submit', async e => {
      e.preventDefault();
      const cfg = { uri: $('#cUri').value.trim(), user: $('#cUser').value.trim(), password: $('#cPass').value, database: $('#cDb').value.trim() };
      $('#connBtn').disabled = true; $('#connErr').textContent = 'מתחבר…'; $('#connErr').className = 'muted';
      try {
        await St.connectNeo4j(cfg);
        localStorage.setItem(CONN_KEY, JSON.stringify({ uri: cfg.uri, user: cfg.user, database: cfg.database }));
        toast(`מחובר. נטענו ${G.nodes.size} צמתים ו-${G.rels.size} קשרים`);
        location.hash = '#/';
      } catch (err) {
        console.error(err);
        const m = String(err.message || err);
        $('#connErr').className = 'err';
        $('#connErr').textContent = /auth|unauthorized|credentials/i.test(m) ? 'ההזדהות נכשלה: שם המשתמש או הסיסמה שגויים. אם שכחתם אותה: בקונסול Aura, ⋯ ← Reset password.' : 'החיבור נכשל: ' + m;
      } finally { const b = $('#connBtn'); if (b) b.disabled = false; $('#cPass') && ($('#cPass').value = ''); }
    });
    const rb = $('#reloadBtn'); if (rb) rb.addEventListener('click', async () => { try { await St.reload(); toast(`נטענו ${G.nodes.size} צמתים`); } catch (e) { toast(e.message, true); } });
    const db = $('#discBtn'); if (db) db.addEventListener('click', async () => { await St.disconnect(); toast('נותק. חזרה למצב מקומי'); viewConnect(); });
    const qr = $('#qRun'); if (qr) qr.addEventListener('click', async () => {
      const out = $('#qOut'); out.innerHTML = '<p class="muted">מריץ…</p>';
      try {
        const r = await St.query($('#qText').value);
        out.innerHTML = r.rows.length ? `<div class="tbl-wrap"><table><thead><tr>${r.keys.map(k => `<th>${esc(k)}</th>`).join('')}</tr></thead><tbody>${r.rows.map(row => `<tr>${row.map(v => `<td dir="auto">${esc(Array.isArray(v) ? JSON.stringify(v) : v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small muted">${r.rows.length} שורות</p>` : '<p class="muted">אין תוצאות.</p>';
      } catch (e) { out.innerHTML = `<div class="notice bad">${esc(e.message)}</div>`; }
    });
  }

  /* ================================================================ dictionaries */
  function viewDicts(sel) {
    const D = dicts().list;
    main.innerHTML = `<div class="crumbs"><a href="#/">סקירה</a></div>
      <h1>מילוני ערכים</h1>
      <p class="muted">${D.length} רשימות סגורות. ליד כל שדה כזה בטופס יש קישור "מילון ערכים", והשדה מקבל ערך רק מהרשימה שלו.</p>
      <div class="fld" style="max-width:360px"><label for="dictFilter">סינון</label><input id="dictFilter" placeholder="שם שדה, קוד או תרגום"></div>
      ${D.map(d => `<section class="card dict ${d.id === sel ? 'hit' : ''}" id="dict-${esc(d.id)}" data-text="${esc((d.id + ' ' + d.he + ' ' + d.options.map(o => optLabel(d.name, o)).join(' ')).toLowerCase())}">
        <h2><bdi class="code">${esc(d.name)}</bdi> · ${esc(d.he || '')}</h2>
        <div class="used">בשימוש ב: ${d.labels.map(l => l === '*' ? 'כל סוגי הצמתים' : `<a href="#/type/${encodeURIComponent(l)}">${esc(typeOf(l).he)}</a>`).join(' · ')}</div>
        <table><tbody>${d.options.map(o => { const lbl = optLabel(d.name, o); return `<tr><td>${esc(o)}</td><td>${lbl === o ? '<span class="muted">—</span>' : esc(lbl.slice(o.length + 3))}</td></tr>`; }).join('')}</tbody></table>
      </section>`).join('')}`;
    $('#dictFilter').addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      main.querySelectorAll('.dict').forEach(s => { s.hidden = !!q && !s.dataset.text.includes(q); });
    });
  }

  /* ================================================================ router */
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#/, '')) || '/';
    const parts = h.split('/').filter(Boolean);
    document.body.classList.remove('side-open');
    page = null;
    try {
      if (!parts.length) viewHome();
      else if (parts[0] === 'type' && parts[1]) viewType(parts[1]);
      else if (parts[0] === 'node' && parts[1]) viewNode(parts[1], parts.slice(2).join('/'), 'update');
      else if (parts[0] === 'new' && parts[1] && S.types[parts[1]]) { const pre = window.__prefill; window.__prefill = null; viewNode(parts[1], null, 'create', pre); }
      else if (parts[0] === 'gate') viewGate();
      else if (parts[0] === 'dicts') viewDicts(parts[1]);
      else if (parts[0] === 'journal') viewJournal();
      else if (parts[0] === 'connect') viewConnect();
      else viewHome();
    } catch (e) {
      console.error(e);
      main.innerHTML = `<div class="notice bad">שגיאה בהצגת הדף: ${esc(e.message)}</div>`;
    }
    renderSide(); renderMode();
    main.focus({ preventScroll: true });
    const hit = parts[0] === 'dicts' && parts[1] && document.getElementById('dict-' + parts[1]);
    if (hit) hit.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
  }

  // מעבר מטופס עם שינויים שלא נשמרו דרך קישור המילון
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-dict]');
    if (a && $('#saveBtn') && !$('#saveBtn').disabled && !confirm('יש בטופס שינויים שלא נשמרו. לעבור למילון ולוותר עליהם?')) e.preventDefault();
  });

  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', e => {
    if (page && page.mode !== 'create' && $('#saveBtn') && !$('#saveBtn').disabled) { e.preventDefault(); e.returnValue = ''; }
  });
  $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('side-open'));
  St.onChange(() => { renderSide(); renderMode(); });
  initSearch();
  St.init().then(route);
})();
