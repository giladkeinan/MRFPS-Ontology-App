/* נתוני פתיחה למצב מקומי: גרף הפיילוט (38 צמתים, 72 קשרים), כפי שהוא ב-Neo4j Aura fde0881d.
   מקור: gemini-code-1795634267899-fixed.cypher. TSK-07 = MEDIUM, כמו בגרף אחרי העדכון של 11.12.2026. */
(function () {
  const N = [];
  const R = [];
  const node = (label, props) => N.push({ label, props });
  const rel = (type, fl, fk, tl, tk, props) => R.push({ type, from: [fl, fk], to: [tl, tk], props: props || {} });

  node('MissionTemplate', {
    template_id: 'TPL-MIS-EVAC-001', name_he: 'תבנית משימה: פינוי אוכלוסייה וקליטתה בחירום',
    name_en: 'Population Evacuation & Reception Template', domain: 'EMERGENCY_CIVIL_DEFENSE', version: '1.0',
    mandatory_task_codes: ['TSK-01', 'TSK-02', 'TSK-03', 'TSK-04', 'TSK-05', 'TSK-06', 'TSK-07', 'TSK-08', 'TSK-09', 'TSK-10', 'TSK-11', 'TSK-12']
  });
  node('OrganizationalPurpose', { node_id: 'PUR-001', description: 'הגנה על חיי אזרחים באזור מאוים ושמירה על רציפות חייהם וקהילתם עד חזרתם הביתה' });

  node('Mission', {
    node_id: 'MIS-EVAC-NAT-01', name_he: 'קליטה וטיפול באוכלוסייה מפונה בשעת חירום ("מלון אורחים")',
    name_en: 'Malon Orchim - National Reception & Care Plan', normative_source: 'החלטת ממשלה 4877 (06.07.2012)',
    owner: 'UNASSIGNED', owner_notes: 'פיצול סמכויות: תכלול רח"ל/משהב"ט, ביצוע קליטה משרד הפנים/פס"ח',
    criticality: 'CRITICAL', geographic_scope: 'כלל-ארצי (ללא חיתוך גזרתי לצפון או לדרום)', population_capacity: 300000,
    planned_duration_days: 14, status: 'APPROVED_ON_PAPER', quality_gate_status: 'NOT_YET_AUTHORIZED', version: '1.0',
    valid_from: '2012-07-06T00:00:00Z'
  });
  node('Mission', {
    node_id: 'MIS-EVAC-NAT-02', name_he: 'פינוי מבצעי מהיר של יישובים צמודי-גדר תחת אש ("מרחק בטוח צפון")',
    name_en: 'Merchak Batuach North - Tactical Border Evacuation', normative_source: 'תוכנית אופרטיבית מסווגת של צה"ל ורח"ל (פוסט-2014)',
    owner: 'פיקוד הצפון / פיקוד העורף (מחוז צפון)', owner_notes: 'אחריות לשלב היציאה בלבד; העברת מקל לרח"ל ומשרד הפנים בשלב הקליטה',
    criticality: 'CRITICAL', geographic_scope: '0-2 ק"מ מגבול לבנון (28 יישובים סמוכי-גדר; ללא קריית שמונה ושלומי)',
    population_capacity: 35000, planned_duration_days: 14, status: 'MILITARY_APPROVED_INTERMINISTERIAL_DRAFT',
    quality_gate_status: 'READY_WITH_WARNINGS', version: '1.0', valid_from: '2021-08-01T00:00:00Z'
  });
  node('Mission', {
    node_id: 'MIS-EVAC-NAT-03', name_he: 'תוכנית ריענון והפוגה לאוכלוסייה בעוטף עזה ("משב רוח")',
    name_en: 'Mashav Ruach - Civilian Respite Program (South Only)', normative_source: 'תוכנית משהב"ט ורח"ל (הופעלה בעלות השחר 2022 ומגן וחץ 2023)',
    owner: 'משרד הביטחון ורח"ל (בשיתוף רשויות עוטף עזה)', owner_notes: 'קיימת בדרום בלבד; נעדרת לחלוטין בגזרת הצפון טרום אוקטובר 2023',
    criticality: 'MEDIUM', geographic_scope: 'דרום בלבד: 4-7 ק"מ מרצועת עזה + שדרות (היעדר מופע בצפון)', planned_duration_days: 7,
    status: 'ACTIVE_SOUTH_MISSING_NORTH', quality_gate_status: 'MISSING_NORTHERN_INSTANCE', version: '1.0', valid_from: '2022-08-01T00:00:00Z'
  });
  node('Mission', {
    node_id: 'MIS-EVAC-LOC-01', name_he: 'פינוי תושבי הרשות/היישוב, מרשם אוכלוסין ורציפות קהילתית (ק"ש / מטה אשר / חניתה)',
    name_en: 'Local Authority & Community Evacuation and Continuity', normative_source: 'ממצאי ביקורת המדינה ומקרי הבוחן (קריית שמונה, מטה אשר, קיבוץ חניתה)',
    owner: 'ראש הרשות המקומית / יו"ר צח"י', owner_notes: 'סמכות מוניציפלית בתחום הרשות בלבד; חסר סמכות ותקציב מחוץ לתחום השיפוט',
    criticality: 'CRITICAL', geographic_scope: 'תחום הרשות/היישוב המפונה ומוקדי הקליטה המפוזרים ברחבי הארץ',
    status: 'INCOMPLETE_LOCAL_READINESS', quality_gate_status: 'FAILED_QUALITY_GATE', version: '1.0', valid_from: '2023-10-06T00:00:00Z'
  });
  const missions = ['MIS-EVAC-NAT-01', 'MIS-EVAC-NAT-02', 'MIS-EVAC-NAT-03', 'MIS-EVAC-LOC-01'];
  missions.forEach(m => {
    rel('IS_REALIZED_BY', 'OrganizationalPurpose', 'PUR-001', 'Mission', m);
    rel('INSTANTIATED_FROM', 'Mission', m, 'MissionTemplate', 'TPL-MIS-EVAC-001', { version: '1.0' });
  });
  rel('SUB_MISSION_OF', 'Mission', 'MIS-EVAC-LOC-01', 'Mission', 'MIS-EVAC-NAT-01', { relation_type: 'LOCAL_EXECUTION_LAYER' });
  rel('SUB_MISSION_OF', 'Mission', 'MIS-EVAC-LOC-01', 'Mission', 'MIS-EVAC-NAT-02', { relation_type: 'LOCAL_EXECUTION_LAYER' });

  [['OBJ-01', 'יציאה בטוחה ומהירה מאזור הסכנה'], ['OBJ-02', 'קליטה ראויה, שיבוץ ורישום מפונים'],
   ['OBJ-03', 'רציפות חיים ושירותים חיוניים במתקני הקליטה'], ['OBJ-04', 'שמירה על לכידות הקהילה ותפקוד הרשות המפונה'],
   ['OBJ-05', 'הסדרה חוקית, סמכותית ותקציבית'], ['OBJ-06', 'ניהול פינוי ממושך וחזרה בטוחה הביתה']]
    .forEach(([id, name]) => node('MissionObjective', { node_id: id, name }));
  [['MIS-EVAC-NAT-01', ['OBJ-02', 'OBJ-03', 'OBJ-05', 'OBJ-06']], ['MIS-EVAC-NAT-02', ['OBJ-01', 'OBJ-02']],
   ['MIS-EVAC-NAT-03', ['OBJ-01', 'OBJ-02', 'OBJ-05']], ['MIS-EVAC-LOC-01', ['OBJ-01', 'OBJ-02', 'OBJ-03', 'OBJ-04']]]
    .forEach(([m, objs]) => objs.forEach(o => rel('HAS_OBJECTIVE', 'Mission', m, 'MissionObjective', o)));

  [
    ['TSK-01', 'OBJ-01', 'קבלת החלטת פינוי והפעלה', 'CRITICAL', ['MIS-EVAC-NAT-02', 'MIS-EVAC-NAT-03']],
    ['TSK-02', 'OBJ-01', 'התרעה, שינוע והסעות בצירים מאובטחים', 'CRITICAL', ['MIS-EVAC-NAT-02', 'MIS-EVAC-NAT-03', 'MIS-EVAC-LOC-01']],
    ['TSK-03', 'OBJ-01', 'תיאום רשות–צבא בזמן אמת (צח"י וחטמ"ר)', 'CRITICAL', ['MIS-EVAC-NAT-02', 'MIS-EVAC-LOC-01']],
    ['TSK-12', 'OBJ-01', 'איתור ופינוי אוכלוסיות מיוחדות וסיעודיות', 'CRITICAL', ['MIS-EVAC-NAT-02', 'MIS-EVAC-LOC-01']],
    ['TSK-04', 'OBJ-02', 'הכנת מתקני קליטה לאומיים (בתי ספר מול מלונות)', 'HIGH', ['MIS-EVAC-NAT-01', 'MIS-EVAC-NAT-02', 'MIS-EVAC-NAT-03']],
    ['TSK-05', 'OBJ-02', 'היערכות קליטה רשותית (יעד 4% לרשות קולטת)', 'HIGH', ['MIS-EVAC-NAT-01']],
    ['TSK-06', 'OBJ-02', 'רישום מפונים ותמונת אוכלוסייה (כולל מתפנים עצמאיים)', 'HIGH', ['MIS-EVAC-NAT-01', 'MIS-EVAC-LOC-01']],
    ['TSK-07', 'OBJ-03', 'אספקת שירותים בסיסיים (לינה, מזון, תרופות)', 'MEDIUM', ['MIS-EVAC-NAT-01']],
    ['TSK-08', 'OBJ-03', 'רציפות חינוך, בריאות ורווחה בפיזור גיאוגרפי', 'HIGH', ['MIS-EVAC-NAT-01', 'MIS-EVAC-LOC-01']],
    ['TSK-09', 'OBJ-04', 'פינוי וקליטה קהילתיים ושמירת לכידות היישוב', 'HIGH', ['MIS-EVAC-LOC-01']],
    ['TSK-10', 'OBJ-05', 'הסדרה חוקית ותקציבית מראש (הסכמי מסגרת ושיפוי)', 'HIGH', ['MIS-EVAC-NAT-01', 'MIS-EVAC-NAT-03']],
    ['TSK-11', 'OBJ-06', 'ניהול פינוי ממושך וקריטריונים לחזרה בטוחה הביתה', 'HIGH', ['MIS-EVAC-NAT-01']]
  ].forEach(([id, obj, name, crit, ms]) => {
    node('CriticalTask', { node_id: id, name, criticality: crit });
    rel('BELONGS_TO_OBJECTIVE', 'CriticalTask', id, 'MissionObjective', obj);
    ms.forEach(m => rel('HAS_CRITICAL_TASK', 'Mission', m, 'CriticalTask', id));
  });

  node('MissionCondition', { node_id: 'CON-DURATION-14D', category: 'DURATION', baseline_value: 'עד 14 יום (תרחיש לחימה קצר)', stress_value: 'פינוי ממושך של חודשים עד שנה וחצי' });
  node('MissionCondition', { node_id: 'CON-GEO-2KM', category: 'GEOGRAPHIC_RANGE', baseline_value: '0-2 ק"מ מגבול לבנון (28 יישובים)', stress_value: 'הרחבה ל-0-5 ק"מ וערים (קריית שמונה ושלומי)' });
  node('MissionConstraint', { node_id: 'CTR-AUTH-SPLIT', description: 'היעדר סמכות מחייבת לרח"ל כלפי משרדי ממשלה ומחלוקת מול משרד הפנים והאוצר' });
  node('MissionConstraint', { node_id: 'CTR-PRIVACY-DATA', description: 'מגבלות הגנת פרטיות המונעות העברת נתוני אוכלוסיות מיוחדות בין קופות חולים, רווחה ורשות' });
  node('PerformanceCriterion', { node_id: 'PCR-NAT-CAPACITY', name: 'קיבולת קליטה ארצית מוצהרת', target_value: 300000, unit: 'persons', is_measurable: true, is_verifiable: false, threshold_status: 'DECLARED_UNVERIFIED' });
  node('PerformanceCriterion', { node_id: 'PCR-EVAC-TIME', name: 'משך זמן השלמת פינוי מרגע קבלת החלטה', is_measurable: false, is_verifiable: false, threshold_status: 'THRESHOLD_MISSING' });
  rel('OPERATES_UNDER', 'Mission', 'MIS-EVAC-NAT-01', 'MissionCondition', 'CON-DURATION-14D');
  rel('CONSTRAINED_BY', 'Mission', 'MIS-EVAC-NAT-01', 'MissionConstraint', 'CTR-AUTH-SPLIT');
  rel('EVALUATED_BY', 'Mission', 'MIS-EVAC-NAT-01', 'PerformanceCriterion', 'PCR-NAT-CAPACITY');
  rel('OPERATES_UNDER', 'Mission', 'MIS-EVAC-NAT-02', 'MissionCondition', 'CON-DURATION-14D');
  rel('OPERATES_UNDER', 'Mission', 'MIS-EVAC-NAT-02', 'MissionCondition', 'CON-GEO-2KM');
  rel('CONSTRAINED_BY', 'Mission', 'MIS-EVAC-NAT-02', 'MissionConstraint', 'CTR-PRIVACY-DATA');
  rel('EVALUATED_BY', 'Mission', 'MIS-EVAC-NAT-02', 'PerformanceCriterion', 'PCR-EVAC-TIME');

  [
    ['FND-NAT01-01', 'MIS-EVAC-NAT-01', 'MISSING_SINGLE_OWNER', 'CRITICAL', 'R1_SINGLE_ACCOUNTABLE_OWNER', 'פיצול אחריות בין רח"ל/משהב"ט (תכלול) למשרד הפנים/פס"ח (ביצוע) ללא גורם מתכלל בעל סמכות מחייבת'],
    ['FND-NAT01-02', 'MIS-EVAC-NAT-01', 'NOT_EXECUTABLE_PAPER_PLAN', 'CRITICAL', 'R5_VERIFIABILITY_AND_BUDGET', 'דוח מבקר המדינה (2016, 2022) קבע כי התוכנית אינה בת-ביצוע: לא הוכנו תשתיות פיזיות ולא הוקצה תקציב'],
    ['FND-NAT01-03', 'MIS-EVAC-NAT-01', 'MISSING_CRITICAL_TASKS', 'HIGH', 'R4_TEMPLATE_COMPLETENESS', 'חסרים מנגנונים מוסדרים למתפנים עצמאיים (TSK-06), לקליטה קהילתית (TSK-09) ולשהייה ממושכת מעל 14 יום (TSK-11)'],
    ['FND-NAT02-01', 'MIS-EVAC-NAT-02', 'SCOPE_BLIND_SPOT', 'CRITICAL', 'R6_CONDITION_STRESS_COVERAGE', 'התוכנית מוגבלת ל-28 יישובים בטווח 0-2 ק"מ בצפון ואינה כוללת את טווח 2-5 ק"מ וערים (קריית שמונה ושלומי)'],
    ['FND-NAT02-02', 'MIS-EVAC-NAT-02', 'INTERMINISTERIAL_DRAFT_ONLY', 'HIGH', 'R7_AUTHORIZATION_STATUS', 'התוכנית אושרה צבאית (אוגוסט 2021) אך המעטפת האזרחית-ממשלתית נותרה טיוטה לא מאושרת'],
    ['FND-NAT03-01', 'MIS-EVAC-NAT-03', 'MISSING_NORTHERN_INSTANCE', 'CRITICAL', 'R6_GEOGRAPHIC_PARITY', 'תוכנית ריענון והפוגה קיימת לעוטף עזה (4-7 ק"מ ושדרות) אך נעדרת לחלוטין בגזרת הצפון טרום 2023'],
    ['FND-LOC01-01', 'MIS-EVAC-LOC-01', 'MISSING_POPULATION_REGISTRY', 'CRITICAL', 'R4_DATA_INFRASTRUCTURE', 'היעדר מערכת רישום אחודה בזמן אמת; הרשויות נאלצו לאלתר טבלאות אקסל ידניות לאיתור תושבים'],
    ['FND-LOC01-02', 'MIS-EVAC-LOC-01', 'EXTRATERRITORIAL_AUTHORITY_GAP', 'HIGH', 'R1_AUTHORITY_BUDGET_ALIGNMENT', 'לראש הרשות המפונה אין סמכות סטטוטורית ותקציב להפעיל שירותי חינוך ורווחה בתוך רשויות קולטות']
  ].forEach(([fid, m, type, sev, rule, desc]) => {
    node('Finding', { finding_id: fid, finding_type: type, severity: sev, gate_rule: rule, description: desc });
    rel('HAS_FINDING', 'Mission', m, 'Finding', fid);
  });

  window.SEED = { nodes: N, rels: R, source: 'גרף הפיילוט (Neo4j Aura fde0881d), 11.12.2026' };
})();
