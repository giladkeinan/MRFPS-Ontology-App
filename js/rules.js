/* כללי התקינות: בדיקת טופס לפני שמירה, ושער האיכות (R1–R8 ו-V-*) על כל הגרף.
   ההגדרות מתוך פרק "כללי תקינות ושער האיכות" באונטולוגיה האידיאלית. */
(function () {
  const St = window.Store, S = St.S, G = St.G;
  const SEV_ORDER = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1, INFO: 0 };
  const has = v => v !== null && v !== undefined && !(typeof v === 'string' && v.trim() === '') && !(Array.isArray(v) && v.length === 0);
  const outT = (n, type) => G.out(n.uid).filter(r => r.type === type).map(r => G.nodes.get(r.to)).filter(Boolean);
  const incT = (n, type) => G.inc(n.uid).filter(r => r.type === type).map(r => G.nodes.get(r.from)).filter(Boolean);
  const cur = label => G.byLabel(label).filter(n => G.isCurrent(n));
  const key = St.nodeKey;

  /* ------------------------------------------------------------ בדיקת טופס */
  // מחזיר [{field, msg, blocking}] עבור צומת מוצע (props) לפני שמירה
  function validateForm(label, props, ctx) {
    ctx = ctx || {};
    const t = S.types[label];
    const errs = [];
    const add = (field, msg, blocking = true, code) => errs.push({ field, msg, blocking, code });
    const k = t.key;
    const allFields = [...S.skeleton, ...t.fields];

    // V-COMMON-1: מפתח לפי התבנית וייחודי
    const kv = props[k];
    if (!has(kv)) add(k, 'חובה למלא מזהה');
    else {
      if (!new RegExp(t.idRegex).test(kv)) add(k, `המזהה לא תואם לתבנית ${t.idPattern}`, true, 'V-COMMON-1');
      const other = G.find(label, kv);
      if (ctx.mode === 'create' && other) add(k, 'המזהה כבר קיים', true, 'V-COMMON-1');
    }
    // שדות חובה: ביצירה – לפי התבנית; בעדכון – אי אפשר לרוקן שדה חובה שהיה מלא
    const req = new Set(t.createRequired || []);
    for (const f of allFields) {
      const v = props[f.name];
      if (ctx.mode === 'create' && req.has(f.name) && !has(v) && f.type !== 'boolean') add(f.name, 'שדה חובה ביצירה');
      if (ctx.mode === 'update' && f.req === 'required' && ctx.before && has(ctx.before[f.name]) && !has(v) && f.type !== 'boolean') add(f.name, 'אי אפשר לרוקן שדה חובה');
      if (!has(v)) continue;
      // סוג וטווח
      if (f.type === 'integer' || f.type === 'number') {
        const n = Number(v);
        if (Number.isNaN(n)) add(f.name, 'נדרש מספר');
        else {
          if (f.type === 'integer' && !Number.isInteger(n)) add(f.name, 'נדרש מספר שלם');
          if (f.min !== undefined && n < f.min) add(f.name, `הערך המינימלי הוא ${f.min}`);
          if (f.max !== undefined && n > f.max) add(f.name, `הערך המרבי הוא ${f.max}`);
        }
      }
      // V-COMMON-3: ערך מהמילון
      if (f.type === 'enum' && f.options && !f.options.includes(v)) add(f.name, `הערך ${v} לא במילון הפעיל`, false, 'V-COMMON-3');
      if (f.max && typeof v === 'string' && v.length > f.max) add(f.name, `${v.length} תווים, מעל ${f.max}`, false);
      if (f.type === 'json' && typeof v === 'string') { try { JSON.parse(v); } catch (e) { add(f.name, 'JSON לא תקין'); } }
    }
    // V-COMMON-2
    if (has(props.valid_from) && has(props.valid_to) && String(props.valid_to) <= String(props.valid_from)) add('valid_to', 'valid_to חייב להיות מאוחר מ-valid_from', true, 'V-COMMON-2');
    // V-COMMON-4
    if (ctx.before && ctx.before.created_by_type === 'AI_PROPOSED' && ['APPROVED', 'ACTIVE'].includes(props.record_status || props.approval_status || props.status) && !has(props.approved_by))
      add('approved_by', 'כרטיס שהוצע ב-AI לא עובר לאישור בלי approved_by אנושי', true, 'V-COMMON-4');
    // R5: סף ריק ⇒ THRESHOLD_MISSING; סף מלא ⇒ לא THRESHOLD_MISSING
    const thr = ['target_value', 'acceptance_threshold'].find(x => allFields.some(f => f.name === x));
    if (thr && allFields.some(f => f.name === 'threshold_status')) {
      if (!has(props[thr]) && has(props.threshold_status) && !['THRESHOLD_MISSING', 'BINARY'].includes(props.threshold_status))
        add('threshold_status', 'אין ערך סף, ולכן המעמד חייב להיות THRESHOLD_MISSING (R5)', true, 'R5');
      if (has(props[thr]) && props.threshold_status === 'THRESHOLD_MISSING')
        add('threshold_status', 'יש ערך סף, אבל המעמד THRESHOLD_MISSING. ודאו שהסף מגיע ממקור (R5)', false, 'R5');
      if (has(props[thr]) && !has(props.unit)) add('unit', 'יש סף, ולכן חובה יחידה', true, 'V-RR-1');
    }
    if (label === 'PerformanceCriterion' && props.is_measurable === true && !has(props.measurement_method)) add('measurement_method', 'קריטריון מדיד צריך שיטת מדידה', false);
    if (label === 'MissionCondition' && has(props.baseline_value) && props.baseline_value === props.stress_value) add('stress_value', 'תנאי הלחץ זהה לתנאי הבסיס (R6)', false, 'R6');
    if (label === 'EvacuationZone' && has(props.band_min_km) && has(props.band_max_km) && Number(props.band_max_km) <= Number(props.band_min_km)) add('band_max_km', 'הגבול העליון חייב להיות גדול מהתחתון');
    if (label === 'PlanApproval' && props.approval_status === 'APPROVED' && !has(props.approved_at)) add('approved_at', 'אישור במעמד APPROVED צריך מועד', true);
    if (label === 'Evidence') {
      if (props.evidence_type === 'DECLARATION' && props.verification_status === 'VERIFIED') add('verification_status', 'הצהרה לא יכולה להיות VERIFIED', true, 'V-EV-2');
    }
    if (label === 'Decision' && props.decision_type === 'EVACUATION_ORDER' && !has(props.area_and_destination)) add('area_and_destination', 'הוראת פינוי צריכה גוף מפנה, אזור, אופן ויעד (החלטה 4877)', true, 'V-DEC-1');
    if (label === 'CorrectiveAction' && ctx.before && ['AUTHORIZED', 'ASSIGNED', 'IN_PROGRESS', 'IMPLEMENTED', 'IN_VERIFICATION', 'VERIFIED'].includes(ctx.before.action_status) && props.closure_test !== ctx.before.closure_test)
      add('closure_test', 'מבחן הסגירה נעול אחרי AUTHORIZED', true, 'V-CA-1');
    if (label === 'Gap' && props.gap_status === 'CLOSED' && ctx.node) {
      const ok = incT(ctx.node, 'VERIFIES').some(v => v.props.outcome === 'EFFECTIVE');
      if (!ok) add('gap_status', 'פער נסגר רק אחרי Verification עם outcome = EFFECTIVE', true, 'V-GAP-1');
    }
    if (label === 'Recommendation' && ['RECOMMENDED'].includes(props.recommendation_status) && !has(props.verification_method)) add('verification_method', 'המלצה בלי דרך אימות נחסמת', true);
    // V-PRV-1: אין מידע אישי על תושבים
    for (const [f, v] of Object.entries(props)) {
      if (typeof v !== 'string') continue;
      if (/(^|\D)\d{9}(\D|$)/.test(v) || /(^|\D)0\d{1,2}-?\d{7}(\D|$)/.test(v)) add(f, 'נראה כמו מספר זהות או טלפון. אין לשמור מידע אישי (V-PRV-1)', true, 'V-PRV-1');
    }
    return errs;
  }

  // ערך מחושב: overall_confidence = הממד החלש ביותר (V-EV-1)
  function computeOverallConfidence(p) {
    const dims = ['reliability', 'freshness', 'condition_match', 'relevance', 'consistency', 'independence', 'traceability'];
    const r = { HIGH: 3, MEDIUM: 2, LOW: 1 };
    const vals = dims.map(d => p[d]).filter(v => r[v]);
    if (vals.length < dims.length) return null;
    const min = Math.min(...vals.map(v => r[v]));
    return Object.keys(r).find(k => r[k] === min);
  }

  /* ------------------------------------------------------------ שער האיכות */
  function runGate() {
    const out = [];
    const F = (rule, sev, n, msg, findingType) => out.push({ rule, sev, uid: n ? n.uid : null, label: n ? n.label : null, key: n ? key(n) : null, msg, findingType });

    const missions = cur('Mission');
    const owned = n => {
      const roles = outT(n, 'OWNED_BY');
      if (roles.length === 1) return true;
      if (roles.length > 1) return 'many';
      return n.label === 'Mission' && has(n.props.owner) && n.props.owner !== 'UNASSIGNED' ? 'string' : false;
    };

    // R1 – בעלים יחיד
    for (const label of ['Mission', 'CriticalTask', 'ReadinessRequirement', 'Gap', 'Risk', 'CorrectiveAction']) {
      for (const n of cur(label)) {
        const o = owned(n);
        if (o === false) F('R1', 'CRITICAL', n, 'אין בעלים יחיד (OWNED_BY אל Role, או owner שאינו UNASSIGNED)', 'MISSING_SINGLE_OWNER');
        else if (o === 'many') F('R1', 'CRITICAL', n, 'יותר מבעלים אחד פעיל', 'MISSING_SINGLE_OWNER');
        else if (o === 'string') F('R1', 'LOW', n, 'הבעלים רשום רק כמחרוזת owner. מומלץ קשר OWNED_BY אל Role');
      }
    }
    // R1_AUTHORITY_BUDGET_ALIGNMENT – לבעל המשימה יש סמכות ומקור תקציבי
    for (const m of missions) {
      if (has(m.props.budget_source_status) && m.props.budget_source_status !== 'SECURED') F('R1', 'HIGH', m, 'אין מקור תקציבי מאושר למשימה (budget_source_status)', 'GAP_BUDGET_SOURCE_MISSING');
      const role = outT(m, 'OWNED_BY')[0];
      if (role && role.props.decision_authority === false) F('R1', 'HIGH', m, `לבעלים ${key(role)} אין סמכות החלטה`, 'EXTRATERRITORIAL_AUTHORITY_GAP');
    }
    // R2 – משימות קריטיות וקריטריונים
    for (const m of missions) {
      if (!outT(m, 'HAS_CRITICAL_TASK').length) F('R2', 'HIGH', m, 'אין למשימה אף משימה קריטית', 'MISSING_CRITICAL_TASKS');
    }
    for (const t of cur('CriticalTask')) {
      if (!outT(t, 'MEASURED_BY').length) F('R2', 'HIGH', t, 'אין למשימה הקריטית קריטריון ביצוע (MEASURED_BY)', 'UNMEASURABLE_CRITERION');
    }
    // R3 – תנאי לחץ ותשובה לכל תרחיש ייחוס
    for (const m of missions) {
      const conds = outT(m, 'OPERATES_UNDER').filter(c => G.isCurrent(c));
      if (!conds.some(c => has(c.props.stress_value))) F('R3', 'HIGH', m, 'אין תנאי לחץ (OPERATES_UNDER עם stress_value)');
      const tpl = outT(m, 'INSTANTIATED_FROM')[0];
      const codes = (tpl && tpl.props.reference_scenario_codes) || [];
      const answered = new Set(outT(m, 'RESPONDS_TO').map(key));
      const miss = codes.filter(c => !answered.has(c));
      if (miss.length) F('R3', 'HIGH', m, 'אין תשובה לתרחישי ייחוס: ' + miss.join(', '), 'GAP_SCENARIO_NOT_COVERED');
      if (tpl && !codes.length) F('R3', 'LOW', m, `בתבנית ${key(tpl)} לא הוגדרו reference_scenario_codes`);
    }
    // R4 – שלמות מול התבנית, ומקור לנתוני אוכלוסייה
    const hasRegistry = cur('InformationSystem').some(s => s.props.system_type === 'POPULATION_REGISTRY');
    for (const m of missions) {
      const tpl = outT(m, 'INSTANTIATED_FROM')[0];
      if (!tpl) { F('R4', 'HIGH', m, 'המשימה לא מקושרת לתבנית (INSTANTIATED_FROM)'); continue; }
      const tasks = outT(m, 'HAS_CRITICAL_TASK');
      const have = new Set(tasks.map(key));
      const missT = (tpl.props.mandatory_task_codes || []).filter(c => !have.has(c));
      if (missT.length) F('R4', 'HIGH', m, `חסרות ${missT.length} משימות חובה מהתבנית: ${missT.join(', ')}`, 'MISSING_CRITICAL_TASKS');
      const phases = new Set(tasks.flatMap(t => outT(t, 'IN_PHASE').map(key)));
      const missP = (tpl.props.mandatory_phase_codes || []).filter(c => !phases.has(c));
      if (missP.length) F('R4', 'HIGH', m, 'שלבי חובה בלי משימה: ' + missP.join(', '));
      if (!hasRegistry) F('R4', 'HIGH', m, 'אין בגרף מערכת POPULATION_REGISTRY כמקור לנתוני אוכלוסייה', 'MISSING_POPULATION_REGISTRY');
    }
    // R5 – אין ספים מומצאים
    for (const n of [...G.nodes.values()].filter(G.isCurrent)) {
      const p = n.props;
      if (!('threshold_status' in p)) continue;
      const thr = has(p.target_value) ? p.target_value : (has(p.acceptance_threshold) ? p.acceptance_threshold : null);
      if (thr === null && !['THRESHOLD_MISSING', 'BINARY'].includes(p.threshold_status)) F('R5', 'HIGH', n, `אין ערך סף, אבל המעמד ${p.threshold_status}`);
      if (thr !== null && !has(p.threshold_source) && !outT(n, 'DERIVED_FROM').length && n.label !== 'RequiredOutcome') F('R5', 'MEDIUM', n, `לסף ${thr} אין מקור (threshold_source או DERIVED_FROM)`);
    }
    // R6 – תנאי לחץ שונה מבסיס, ושוויון גאוגרפי
    for (const c of cur('MissionCondition')) {
      if (!has(c.props.stress_value)) F('R6', 'MEDIUM', c, 'אין stress_value');
      else if (c.props.stress_value === c.props.baseline_value) F('R6', 'MEDIUM', c, 'stress_value זהה ל-baseline_value', 'SCOPE_BLIND_SPOT');
    }
    const zones = cur('EvacuationZone');
    if (zones.length) {
      for (const sector of ['NORTH', 'SOUTH']) {
        const covered = missions.some(m => outT(m, 'COVERS_ZONE').some(z => z.props.sector === sector));
        if (!covered) F('R6', 'MEDIUM', null, `אין מופע משימה שמכסה אזור בגזרת ${sector === 'NORTH' ? 'צפון' : 'דרום'}`, 'MISSING_NORTHERN_INSTANCE');
      }
    } else if (missions.length) {
      F('R6', 'MEDIUM', null, 'אין צמתי EvacuationZone, ולכן אי אפשר לבדוק שוויון גאוגרפי');
    }
    // R7 – אישור תוכנית בתוקף למשימה פעילה
    const now = new Date().toISOString();
    for (const m of missions) {
      const active = m.props.record_status === 'ACTIVE' || /^APPROVED/.test(m.props.plan_status || '');
      const apps = outT(m, 'APPROVED_THROUGH');
      const valid = apps.some(a => a.props.approval_status === 'APPROVED' && (!a.props.expires_at || String(a.props.expires_at) > now));
      if (active && !valid) F('R7', 'CRITICAL', m, 'משימה פעילה או מאושרת בלי PlanApproval בתוקף', 'INTERMINISTERIAL_DRAFT_ONLY');
      if (apps.some(a => a.props.approval_status === 'APPROVED' && a.props.expires_at && String(a.props.expires_at) <= now)) F('R7', 'HIGH', m, 'יש אישור שפג תוקפו');
    }
    // R8 – ראיה מאומתת לדרישה מאושרת, ומקור לכל כרטיס פעיל
    for (const rr of cur('ReadinessRequirement')) {
      if (rr.props.approval_status !== 'APPROVED') continue;
      const claims = incT(rr, 'ABOUT');
      const ok = claims.some(c => incT(c, 'SUPPORTS').some(e => e.props.verification_status === 'VERIFIED'));
      if (!ok) F('R8', 'HIGH', rr, 'דרישה מאושרת בלי ראיה VERIFIED (Evidence → SUPPORTS → Claim → ABOUT)');
    }
    for (const n of [...G.nodes.values()].filter(G.isCurrent)) {
      const active = n.props.record_status === 'ACTIVE' || n.props.status === 'ACTIVE';
      if (active && !outT(n, 'DERIVED_FROM').length) F('R8', 'HIGH', n, 'כרטיס פעיל בלי מקור (DERIVED_FROM)');
    }

    // V-* ברמת הגרף
    for (const s of cur('ReceptionSite')) {
      const reserved = G.out(s.uid).filter(r => r.type === 'ASSIGNED_TO').reduce((a, r) => a + (Number(r.props.capacity_reserved) || 0), 0);
      if (has(s.props.capacity_persons) && reserved > Number(s.props.capacity_persons)) F('V-SIT-2', 'HIGH', s, `שובצו ${reserved} מעל קיבולת ${s.props.capacity_persons}`);
    }
    for (const c of cur('Community')) {
      const zs = outT(c, 'IN_ZONE');
      if (zs.length && has(c.props.distance_km) && !zs.some(z => Number(c.props.distance_km) >= Number(z.props.band_min_km) && Number(c.props.distance_km) <= Number(z.props.band_max_km)))
        F('V-COM-1', 'LOW', c, 'distance_km לא בטווח של אף אזור IN_ZONE');
      const planned = G.out(c.uid).filter(r => r.type === 'HOSTED_BY').reduce((a, r) => a + (Number(r.props.planned_persons) || 0), 0);
      if (has(c.props.population) && planned < Number(c.props.population)) F('V-COM-2', 'MEDIUM', c, `מתוכננים לקליטה ${planned} מתוך ${c.props.population}`, 'GAP_COMMUNITY_UNASSIGNED');
    }
    for (const m of missions) {
      const tpl = outT(m, 'INSTANTIATED_FROM')[0];
      if (tpl && has(tpl.props.review_cycle_months)) {
        const limit = new Date(); limit.setMonth(limit.getMonth() - Number(tpl.props.review_cycle_months));
        if (!has(m.props.last_exercised_at) || new Date(m.props.last_exercised_at) < limit) F('V-MIS-2', 'MEDIUM', m, 'לא תורגל בתוך מחזור העדכון של התבנית', 'GAP_NOT_EXERCISED');
      }
      if (Number(m.props.max_duration_days || m.props.planned_duration_days) > 21) {
        if (!cur('ServiceArrangement').length) F('V-MIS-3', 'MEDIUM', m, 'אופק מעל 21 יום בלי הסדרי רציפות שירות', 'GAP_SERVICE_CONTINUITY');
      }
      const rules = [...outT(m, 'GOVERNED_BY_RULE'), ...cur('DecisionRule')];
      if (!rules.some(r => r.props.rule_type === 'RETURN_CRITERION')) F('V-MIS-4', 'MEDIUM', m, 'אין DecisionRule מסוג RETURN_CRITERION', 'GAP_RETURN_CRITERIA_MISSING');
    }
    for (const rr of cur('ReadinessRequirement')) if (!outT(rr, 'ACTIVE_UNDER').length) F('V-RR-2', 'HIGH', rr, 'אין ACTIVE_UNDER לתנאי או לתרחיש');
    for (const d of cur('Decision')) {
      if (d.props.timing === 'RETROACTIVE') F('V-DEC-2', 'MEDIUM', d, 'החלטה בדיעבד', 'GAP_DECISION_LATENCY');
      if (d.props.decision_type === 'EVACUATION_ORDER' && !outT(d, 'DECIDED_BY').some(r => r.props.decision_authority === true)) F('V-DEC-1', 'HIGH', d, 'הוראת פינוי בלי DECIDED_BY אל תפקיד מוסמך');
    }
    for (const e of cur('Evidence')) {
      const oc = computeOverallConfidence(e.props);
      if (oc && e.props.overall_confidence && e.props.overall_confidence !== oc) F('V-EV-1', 'LOW', e, `overall_confidence צריך להיות ${oc} (החוליה החלשה)`);
      if (e.props.evidence_type === 'DECLARATION' && e.props.verification_status === 'VERIFIED') F('V-EV-2', 'HIGH', e, 'הצהרה מסומנת VERIFIED');
    }
    for (const v of cur('Verification')) {
      const verifiers = outT(v, 'VERIFIED_BY').map(r => r.uid);
      for (const target of outT(v, 'VERIFIES')) {
        if (outT(target, 'OWNED_BY').some(o => verifiers.includes(o.uid))) F('V-COMMON-5', 'HIGH', v, `המאמת הוא גם בעל ${key(target)}`);
      }
    }
    if (cur('InformationSystem').length && !cur('InformationSystem').some(s => s.props.system_type === 'POPULATION_REGISTRY' && s.props.covers_self_evacuees === true))
      F('V-REG-1', 'MEDIUM', null, 'אין מערכת POPULATION_REGISTRY שמכסה מתפנים עצמאיים', 'GAP_REGISTRY_FRAGMENTED');

    out.sort((a, b) => SEV_ORDER[b.sev] - SEV_ORDER[a.sev] || a.rule.localeCompare(b.rule));
    return out;
  }

  // שדות חובה חסרים לפי המילון (לא חלק מהשער, אבל מראה כמה הצומת רחוק מהאונטולוגיה)
  function missingRequired(n) {
    const t = S.types[n.label];
    if (!t) return [];
    return [...S.skeleton, ...t.fields].filter(f => f.req === 'required' && f.type !== 'boolean' && !has(n.props[f.name])).map(f => f.name)
      .concat([...S.skeleton, ...t.fields].filter(f => f.req === 'required' && f.type === 'boolean' && !(f.name in n.props)).map(f => f.name));
  }

  // quality_gate_status מחושב למשימה, לפי החומרה הגבוהה של ממצאי המשימה והמשימות הקריטיות שלה
  function gateStatusFor(m, findings) {
    const scope = new Set([m.uid, ...outT(m, 'HAS_CRITICAL_TASK').map(t => t.uid)]);
    const mine = findings.filter(f => f.uid && scope.has(f.uid));
    if (mine.some(f => f.sev === 'CRITICAL' && f.rule !== 'R7')) return 'FAILED_QUALITY_GATE';
    if (mine.some(f => f.rule === 'R7' && f.sev === 'CRITICAL')) return 'NOT_YET_AUTHORIZED';
    if (mine.some(f => f.sev === 'HIGH')) return 'REQUIRES_CLARIFICATION';
    if (mine.some(f => f.sev === 'MEDIUM' || f.sev === 'LOW')) return 'READY_WITH_WARNINGS';
    return 'READY_FOR_MODELING';
  }

  window.Rules = { validateForm, runGate, missingRequired, gateStatusFor, computeOverallConfidence, SEV_ORDER, has };
})();
