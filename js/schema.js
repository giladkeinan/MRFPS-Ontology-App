/* נוצר אוטומטית מ-tools/gen_schema.py – לא לערוך ידנית. */
window.SCHEMA = {
 "generatedFrom": "אונטולוגיה אידיאלית לתכנון פינוי יישובים בחירום – MRFPS (rev 22, שינויי מיפוי לוגיקת הפעולה ושינויי אתר הדוגמאות, 12.12.2026)",
 "layers": {
  "1": "משימה ותכלית",
  "2": "המוכנות הנדרשת",
  "3": "מודל המציאות",
  "4": "ראיות וידע",
  "5": "זיהוי והערכה",
  "6": "סיכון, התרעה מוקדמת וכשל",
  "7": "תרחישים, סימולציה ואתגור",
  "8": "התערבות, החלטה ופעולה",
  "9": "אימות, למידה ועדכון המוכנות"
 },
 "skeleton": [
  {
   "name": "name_he",
   "type": "string",
   "req": "required",
   "label": "שם בעברית",
   "help": "שם בעברית. 🆕 מאחד את name ו-description של הפיילוט",
   "values": "עד 200 תווים",
   "badge": "new",
   "max": 200
  },
  {
   "name": "name_en",
   "type": "string",
   "req": "optional",
   "label": "שם באנגלית",
   "help": "שם באנגלית",
   "values": "עד 200 תווים",
   "max": 200
  },
  {
   "name": "description",
   "type": "string",
   "req": "optional",
   "label": "הסבר חופשי",
   "help": "הסבר חופשי",
   "values": "עד 2000 תווים",
   "long": true
  },
  {
   "name": "status",
   "type": "enum",
   "req": "required",
   "label": "מצב הכרטיס",
   "help": "מצב הכרטיס",
   "values": "לפי מחזור החיים של התווית (פרק מילוני ערכים)"
  },
  {
   "name": "version",
   "type": "string",
   "req": "required",
   "label": "גרסת הכרטיס",
   "help": "גרסת הכרטיס",
   "values": "major.minor"
  },
  {
   "name": "valid_from",
   "type": "datetime",
   "req": "required",
   "label": "זמן תוקף במציאות",
   "help": "זמן תוקף במציאות",
   "values": "ISO 8601"
  },
  {
   "name": "valid_to",
   "type": "datetime",
   "req": "optional",
   "label": "זמן תוקף במציאות",
   "help": "זמן תוקף במציאות",
   "values": "ISO 8601"
  },
  {
   "name": "created_at",
   "type": "datetime",
   "req": "system",
   "label": "זמן רישום במערכת (בי-טמפורלי)",
   "help": "זמן רישום במערכת (בי-טמפורלי)",
   "values": "ISO 8601"
  },
  {
   "name": "updated_at",
   "type": "datetime",
   "req": "system",
   "label": "זמן רישום במערכת (בי-טמפורלי)",
   "help": "זמן רישום במערכת (בי-טמפורלי)",
   "values": "ISO 8601"
  },
  {
   "name": "updated_by",
   "type": "string",
   "req": "system",
   "label": "מי שינה",
   "help": "מי שינה. 🆕",
   "values": "מזהה משתמש",
   "badge": "new"
  },
  {
   "name": "epistemic_class",
   "type": "enum",
   "req": "required",
   "label": "ראיה, הסקה או לא ידוע",
   "help": "ראיה, הסקה או לא ידוע. 🆕",
   "values": "E / I / U",
   "badge": "new",
   "options": [
    "E",
    "I",
    "U"
   ]
  },
  {
   "name": "confidence",
   "type": "enum",
   "req": "optional",
   "label": "רמת ביטחון איכותנית",
   "help": "רמת ביטחון איכותנית. אין סקאלה מספרית מאושרת במודל",
   "values": "HIGH / MEDIUM / LOW / UNKNOWN",
   "options": [
    "HIGH",
    "MEDIUM",
    "LOW",
    "UNKNOWN"
   ]
  },
  {
   "name": "created_by_type",
   "type": "enum",
   "req": "system",
   "label": "מי יצר",
   "help": "מי יצר. כרטיס של AI נשאר במעמד הצעה עד אישור אדם. 🆕",
   "values": "HUMAN / AI_PROPOSED",
   "badge": "new",
   "options": [
    "HUMAN",
    "AI_PROPOSED"
   ]
  }
 ],
 "types": {
  "OrganizationalPurpose": {
   "label": "OrganizationalPurpose",
   "he": "תכלית ארגונית",
   "status": "pilot",
   "layer": 1,
   "idPattern": "PUR-nnn",
   "idRegex": "^PUR\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "ניסוח התכלית",
     "help": "ניסוח התכלית. מחליף את description של הפיילוט",
     "values": "משפט אחד",
     "long": true
    },
    {
     "name": "beneficiary",
     "type": "string",
     "req": "required",
     "label": "למי התכלית משרתת, למשל תושבי קו העימות",
     "help": "למי התכלית משרתת, למשל תושבי קו העימות. 🆕",
     "values": "טקסט",
     "badge": "new"
    }
   ],
   "createRequired": [
    "statement",
    "beneficiary"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [],
   "editors": "מנהל האונטולוגיה",
   "ai": "NONE",
   "key": "node_id"
  },
  "MissionTemplate": {
   "label": "MissionTemplate",
   "he": "תבנית משימה",
   "status": "pilot",
   "layer": 1,
   "idPattern": "TPL-MIS-<תחום>-<nnn>",
   "idRegex": "^TPL\\-MIS\\-[A-Za-z0-9_-]+\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "domain",
     "type": "enum",
     "req": "required",
     "label": "תחום",
     "help": "תחום",
     "values": "EMERGENCY_CIVIL_DEFENSE",
     "options": [
      "EMERGENCY_CIVIL_DEFENSE"
     ]
    },
    {
     "name": "scope_level",
     "type": "enum",
     "req": "required",
     "label": "רמת התבנית",
     "help": "רמת התבנית. 🔷 (הפיילוט: NATIONAL / LOCAL; REGIONAL 🆕)",
     "values": "NATIONAL / REGIONAL / LOCAL",
     "badge": "new",
     "options": [
      "NATIONAL",
      "REGIONAL",
      "LOCAL"
     ]
    },
    {
     "name": "mandatory_task_codes",
     "type": "list",
     "req": "required",
     "label": "משימות החובה של כל מופע",
     "help": "משימות החובה של כל מופע",
     "values": "קודי TSK",
     "refPrefix": "TSK"
    },
    {
     "name": "mandatory_phase_codes",
     "type": "list",
     "req": "required",
     "label": "שלבי החובה שכל מופע מכסה",
     "help": "שלבי החובה שכל מופע מכסה. 🆕",
     "values": "קודי PHS",
     "badge": "new",
     "refPrefix": "PHS"
    },
    {
     "name": "reference_scenario_codes",
     "type": "list",
     "req": "required",
     "label": "תרחישי הייחוס שכל מופע חייב לענות עליהם",
     "help": "תרחישי הייחוס שכל מופע חייב לענות עליהם. 🆕",
     "values": "קודי SCR",
     "badge": "new",
     "refPrefix": "SCR"
    },
    {
     "name": "review_cycle_months",
     "type": "integer",
     "req": "required",
     "label": "מחזור עדכון חובה",
     "help": "מחזור עדכון חובה. 🆕 החלטה 4877 לא עודכנה 11 שנים",
     "values": "≥ 1",
     "badge": "new",
     "min": 1
    }
   ],
   "createRequired": [
    "template_id",
    "domain",
    "scope_level",
    "mandatory_task_codes",
    "review_cycle_months"
   ],
   "locked": [
    "template_id"
   ],
   "relPickers": [],
   "editors": "רח\"ל",
   "ai": "NONE",
   "key": "template_id"
  },
  "Mission": {
   "label": "Mission",
   "he": "מופע משימה (תוכנית פינוי)",
   "status": "pilot",
   "layer": 1,
   "idPattern": "MIS-EVAC-<NAT/REG/LOC>-<nn>",
   "idRegex": "^MIS\\-EVAC\\-(NAT|REG|LOC)\\-\\d{2}$",
   "desc": "",
   "notes": [
    "השדות status ו-population_capacity של הפיילוט מוחלפים. שאר שדות הפיילוט (name_he, name_en, owner_notes, planned_duration_days, version, valid_from) נשמרים, ו-planned_duration_days הופך ל-max_duration_days."
   ],
   "fields": [
    {
     "name": "normative_source",
     "type": "string",
     "req": "required",
     "label": "המקור המחייב",
     "help": "המקור המחייב. בגרסה האידיאלית גם קשר BASED_ON אל LegalBasis",
     "values": "מסמך + תאריך"
    },
    {
     "name": "mission_type",
     "type": "enum",
     "req": "required",
     "label": "סוג המשימה",
     "help": "סוג המשימה. 🔷 (RESPITE ו-RETURN_AND_RECOVERY 🆕)",
     "values": "EVACUATION_AND_RECEPTION / RESPITE / RETURN_AND_RECOVERY",
     "badge": "new",
     "options": [
      "EVACUATION_AND_RECEPTION",
      "RESPITE",
      "RETURN_AND_RECOVERY"
     ]
    },
    {
     "name": "scope_level",
     "type": "enum",
     "req": "required",
     "label": "רמת המופע",
     "help": "רמת המופע. 🆕",
     "values": "NATIONAL / REGIONAL / LOCAL",
     "badge": "new",
     "options": [
      "NATIONAL",
      "REGIONAL",
      "LOCAL"
     ]
    },
    {
     "name": "evacuation_class",
     "type": "enum",
     "req": "required",
     "label": "סוג הפינוי שהמופע מתכנן",
     "help": "סוג הפינוי שהמופע מתכנן. 🆕",
     "values": "ORGANIZED / SELF / RESPITE / MIXED",
     "badge": "new",
     "options": [
      "ORGANIZED",
      "SELF",
      "RESPITE",
      "MIXED"
     ]
    },
    {
     "name": "owner",
     "type": "string",
     "req": "required",
     "label": "בעל המשימה",
     "help": "בעל המשימה. בגרסה האידיאלית קשר OWNED_BY אל Role",
     "values": "תפקיד יחיד, או UNASSIGNED"
    },
    {
     "name": "criticality",
     "type": "enum",
     "req": "required",
     "label": "חומרת ההשלכות של כישלון",
     "help": "חומרת ההשלכות של כישלון",
     "values": "CRITICAL / HIGH / MEDIUM / LOW",
     "options": [
      "CRITICAL",
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "criticality_rationale",
     "type": "string",
     "req": "required",
     "label": "נימוק הקריטיות",
     "help": "נימוק הקריטיות. 🆕",
     "values": "טקסט",
     "badge": "new"
    },
    {
     "name": "geographic_scope",
     "type": "string",
     "req": "required",
     "label": "תיאור הגזרה",
     "help": "תיאור הגזרה. הכיסוי עצמו נקבע בקשר COVERS_ZONE",
     "values": "טקסט"
    },
    {
     "name": "planned_population",
     "type": "integer",
     "req": "required",
     "label": "מספר המפונים שהתוכנית בנויה לו",
     "help": "מספר המפונים שהתוכנית בנויה לו. מחליף את population_capacity",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "max_duration_days",
     "type": "integer",
     "req": "required",
     "label": "אופק התכנון בימים",
     "help": "אופק התכנון בימים. 🆕 בדוח המבקר: 21 יום ב\"מרחק בטוח\"",
     "values": "≥ 1",
     "badge": "new",
     "min": 1
    },
    {
     "name": "plan_status",
     "type": "enum",
     "req": "required",
     "label": "מצב התוכנית במציאות",
     "help": "מצב התוכנית במציאות. 🆕 פיצול של status",
     "values": "NONE / DRAFT / APPROVED_PARTIAL / APPROVED / OUTDATED",
     "badge": "new",
     "options": [
      "NONE",
      "DRAFT",
      "APPROVED_PARTIAL",
      "APPROVED",
      "OUTDATED"
     ]
    },
    {
     "name": "record_status",
     "type": "enum",
     "req": "required",
     "label": "מצב הרשומה במערכת",
     "help": "מצב הרשומה במערכת. 🆕",
     "values": "DRAFT / AI_ANALYZED / HUMAN_REVIEW_REQUIRED / APPROVED / ACTIVE",
     "badge": "new",
     "options": [
      "DRAFT",
      "AI_ANALYZED",
      "HUMAN_REVIEW_REQUIRED",
      "APPROVED",
      "ACTIVE"
     ]
    },
    {
     "name": "quality_gate_status",
     "type": "enum",
     "req": "required",
     "label": "תוצאת שער האיכות",
     "help": "תוצאת שער האיכות",
     "values": "פרק מילוני ערכים",
     "options": [
      "READY_FOR_MODELING",
      "READY_WITH_WARNINGS",
      "REQUIRES_CLARIFICATION",
      "NOT_YET_AUTHORIZED",
      "FAILED_QUALITY_GATE",
      "NOT_CHECKED"
     ]
    },
    {
     "name": "budget_source_status",
     "type": "enum",
     "req": "required",
     "label": "האם יש מקור תקציבי מאושר",
     "help": "האם יש מקור תקציבי מאושר. 🆕 \"מלון אורחים\" לא הוגשה בגלל היעדרו",
     "values": "SECURED / PENDING / NONE",
     "badge": "new",
     "options": [
      "SECURED",
      "PENDING",
      "NONE"
     ]
    },
    {
     "name": "last_reviewed_at",
     "type": "datetime",
     "req": "required",
     "label": "עדכון אחרון",
     "help": "עדכון אחרון. 🆕",
     "values": "ISO 8601",
     "badge": "new"
    },
    {
     "name": "last_exercised_at",
     "type": "datetime",
     "req": "optional",
     "label": "תרגיל אחרון",
     "help": "תרגיל אחרון. 🆕 ריק = לא תורגל",
     "values": "ISO 8601",
     "badge": "new"
    }
   ],
   "createRequired": [
    "node_id",
    "name_he",
    "mission_type",
    "scope_level",
    "owner",
    "criticality",
    "planned_population",
    "max_duration_days",
    "plan_status"
   ],
   "locked": [
    "node_id",
    "mission_type"
   ],
   "relPickers": [
    "INSTANTIATED_FROM",
    "IS_REALIZED_BY",
    "SUB_MISSION_OF",
    "OWNED_BY",
    "COVERS_ZONE",
    "RESPONDS_TO",
    "BASED_ON"
   ],
   "editors": "בעל המשימה / רח\"ל",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "MissionObjective": {
   "label": "MissionObjective",
   "he": "יעד משימה",
   "status": "pilot",
   "layer": 1,
   "idPattern": "OBJ-nn",
   "idRegex": "^OBJ\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "ניסוח היעד",
     "help": "ניסוח היעד. מחליף את name",
     "values": "משפט קצר",
     "long": true
    },
    {
     "name": "success_definition",
     "type": "string",
     "req": "required",
     "label": "מה נחשב השגת היעד",
     "help": "מה נחשב השגת היעד. 🆕",
     "values": "טקסט",
     "badge": "new",
     "long": true
    }
   ],
   "createRequired": [
    "statement",
    "success_definition"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "HAS_OBJECTIVE"
   ],
   "editors": "בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "EvacuationPhase": {
   "label": "EvacuationPhase",
   "he": "שלב בפינוי",
   "status": "new",
   "layer": 1,
   "idPattern": "PHS-n",
   "idRegex": "^PHS\\-\\d{1}$",
   "desc": "שבעה שלבים קבועים: PHS-0 היערכות, PHS-1 התרעה והחלטה, PHS-2 יציאה ושינוע, PHS-3 קליטה ושיבוץ, PHS-4 שהייה ממושכת, PHS-5 חזרה הביתה, PHS-6 שיקום. בפיילוט לא היו שלבים, ולכן לא היה אפשר לראות שהחזרה הביתה לא תוכננה.",
   "notes": [],
   "fields": [
    {
     "name": "phase_order",
     "type": "integer",
     "req": "required",
     "label": "סדר השלב",
     "help": "סדר השלב",
     "values": "0–6",
     "min": 0,
     "max": 6
    },
    {
     "name": "entry_condition",
     "type": "string",
     "req": "required",
     "label": "מה פותח את השלב",
     "help": "מה פותח את השלב",
     "values": "טקסט או קוד DR"
    },
    {
     "name": "exit_condition",
     "type": "string",
     "req": "required",
     "label": "מה סוגר אותו",
     "help": "מה סוגר אותו",
     "values": "טקסט או קוד DR"
    },
    {
     "name": "typical_duration_days",
     "type": "integer",
     "req": "optional",
     "label": "משך צפוי",
     "help": "משך צפוי. ריק כשלא ידוע",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "phase_order",
    "entry_condition",
    "exit_condition"
   ],
   "locked": [
    "phase_order"
   ],
   "relPickers": [],
   "editors": "מנהל האונטולוגיה",
   "ai": "NONE",
   "key": "node_id",
   "phaseLabels": {
    "PHS-0": "היערכות",
    "PHS-1": "התרעה והחלטה",
    "PHS-2": "יציאה ושינוע",
    "PHS-3": "קליטה ושיבוץ",
    "PHS-4": "שהייה ממושכת",
    "PHS-5": "חזרה הביתה",
    "PHS-6": "שיקום"
   }
  },
  "CriticalTask": {
   "label": "CriticalTask",
   "he": "משימה קריטית",
   "status": "pilot",
   "layer": 1,
   "idPattern": "TSK-nn",
   "idRegex": "^TSK\\-\\d{2}$",
   "desc": "",
   "notes": [
    "הבעלות עוברת לקשר OWNED_BY אל Role (במקום owner_role 🔷), והשלב לקשר IN_PHASE."
   ],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "ניסוח המשימה",
     "help": "ניסוח המשימה. מחליף את name",
     "values": "משפט קצר",
     "long": true
    },
    {
     "name": "criticality",
     "type": "enum",
     "req": "required",
     "label": "חשיבות",
     "help": "חשיבות",
     "values": "CRITICAL / HIGH / MEDIUM / LOW",
     "options": [
      "CRITICAL",
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "definition_status",
     "type": "enum",
     "req": "required",
     "label": "עד כמה המשימה מוגדרת בתוכניות",
     "help": "עד כמה המשימה מוגדרת בתוכניות. 🔷",
     "values": "DEFINED_IN_PLANS / PARTIAL / MISSING",
     "badge": "model",
     "options": [
      "DEFINED_IN_PLANS",
      "PARTIAL",
      "MISSING"
     ]
    },
    {
     "name": "max_start_hours",
     "type": "number",
     "req": "optional",
     "label": "תוך כמה שעות מההחלטה המשימה צריכה להתחיל",
     "help": "תוך כמה שעות מההחלטה המשימה צריכה להתחיל. 🆕 ריק = THRESHOLD_MISSING",
     "values": "≥ 0",
     "badge": "new",
     "min": 0
    }
   ],
   "createRequired": [
    "statement",
    "criticality",
    "definition_status"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "HAS_CRITICAL_TASK",
    "BELONGS_TO_OBJECTIVE",
    "OWNED_BY",
    "IN_PHASE",
    "REQUIRES_CAPABILITY"
   ],
   "editors": "בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "RequiredOutcome": {
   "label": "RequiredOutcome",
   "he": "תוצאה נדרשת",
   "status": "model",
   "layer": 1,
   "idPattern": "OUT-nn",
   "idRegex": "^OUT\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "התוצאה שהמשימה מייצרת, למשל \"כל תושבי האזור יצאו\"",
     "help": "התוצאה שהמשימה מייצרת, למשל \"כל תושבי האזור יצאו\"",
     "values": "משפט",
     "long": true
    },
    {
     "name": "target_value",
     "type": "number",
     "req": "optional",
     "label": "הסף",
     "help": "הסף. ריק כשאין",
     "values": "מספר"
    },
    {
     "name": "unit",
     "type": "enum",
     "req": "conditional",
     "label": "יחידה",
     "help": "יחידה",
     "values": "פרק מילוני ערכים",
     "cond": "אם יש סף",
     "options": [
      "PERSONS",
      "HOURS",
      "DAYS",
      "KM",
      "PERCENT",
      "NIS",
      "SEATS",
      "BEDS",
      "COUNT"
     ]
    },
    {
     "name": "threshold_status",
     "type": "enum",
     "req": "required",
     "label": "מעמד הסף",
     "help": "מעמד הסף",
     "values": "THRESHOLD_MISSING / DECLARED_UNVERIFIED / DECLARED_VERIFIED",
     "options": [
      "THRESHOLD_MISSING",
      "DECLARED_UNVERIFIED",
      "DECLARED_VERIFIED"
     ]
    }
   ],
   "createRequired": [
    "statement",
    "threshold_status"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "ממשימה"
   ],
   "editors": "בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "MissionCondition": {
   "label": "MissionCondition",
   "he": "תנאי הפעלה",
   "status": "pilot",
   "layer": 1,
   "idPattern": "CON-<נושא>",
   "idRegex": "^CON\\-[A-Za-z0-9_-]+$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "category",
     "type": "enum",
     "req": "required",
     "label": "סוג התנאי",
     "help": "סוג התנאי. 🆕 שני הערכים האחרונים",
     "values": "WARNING_AND_FIRE / GEOGRAPHIC_RANGE / EXIT_PATTERN / DURATION / INFRASTRUCTURE_DISRUPTION / MULTI_FRONT / POPULATION_SCALE",
     "badge": "new",
     "options": [
      "WARNING_AND_FIRE",
      "GEOGRAPHIC_RANGE",
      "EXIT_PATTERN",
      "DURATION",
      "INFRASTRUCTURE_DISRUPTION",
      "MULTI_FRONT",
      "POPULATION_SCALE"
     ]
    },
    {
     "name": "baseline_value",
     "type": "string",
     "req": "required",
     "label": "התנאי שלפיו תוכננה המשימה",
     "help": "התנאי שלפיו תוכננה המשימה",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "stress_value",
     "type": "string",
     "req": "required",
     "label": "התנאי החריג",
     "help": "התנאי החריג",
     "values": "טקסט, שונה מ-baseline_value",
     "long": true
    },
    {
     "name": "baseline_number",
     "type": "number",
     "req": "optional",
     "label": "הערך המספרי, כשיש",
     "help": "הערך המספרי, כשיש. 🆕 למשל 14 ו-540 ימים",
     "values": "מספר",
     "badge": "new"
    },
    {
     "name": "stress_number",
     "type": "number",
     "req": "optional",
     "label": "הערך המספרי, כשיש",
     "help": "הערך המספרי, כשיש. 🆕 למשל 14 ו-540 ימים",
     "values": "מספר",
     "badge": "new"
    },
    {
     "name": "unit",
     "type": "enum",
     "req": "conditional",
     "label": "יחידה",
     "help": "יחידה. 🆕",
     "values": "פרק מילוני ערכים",
     "cond": "אם יש מספר",
     "badge": "new",
     "options": [
      "PERSONS",
      "HOURS",
      "DAYS",
      "KM",
      "PERCENT",
      "NIS",
      "SEATS",
      "BEDS",
      "COUNT"
     ]
    }
   ],
   "createRequired": [
    "category",
    "baseline_value",
    "stress_value"
   ],
   "locked": [
    "node_id",
    "category"
   ],
   "relPickers": [
    "OPERATES_UNDER"
   ],
   "editors": "רח\"ל / פיקוד העורף",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "MissionConstraint": {
   "label": "MissionConstraint",
   "he": "אילוץ",
   "status": "pilot",
   "layer": 1,
   "idPattern": "CTR-<נושא>",
   "idRegex": "^CTR\\-[A-Za-z0-9_-]+$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "ניסוח האילוץ",
     "help": "ניסוח האילוץ. מחליף את description",
     "values": "משפט",
     "long": true
    },
    {
     "name": "constraint_type",
     "type": "enum",
     "req": "required",
     "label": "סוג האילוץ",
     "help": "סוג האילוץ. 🔷 (BUDGET, PRIVACY, AUTHORITY 🆕)",
     "values": "LEGAL / OPERATIONAL / RESOURCE / BUDGET / PRIVACY / AUTHORITY",
     "badge": "new",
     "options": [
      "LEGAL",
      "OPERATIONAL",
      "RESOURCE",
      "BUDGET",
      "PRIVACY",
      "AUTHORITY"
     ]
    },
    {
     "name": "mitigation",
     "type": "string",
     "req": "optional",
     "label": "איך מתכננים לעבוד בתוך האילוץ",
     "help": "איך מתכננים לעבוד בתוך האילוץ. 🆕",
     "values": "טקסט",
     "badge": "new",
     "long": true
    }
   ],
   "createRequired": [
    "statement",
    "constraint_type"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "CONSTRAINED_BY"
   ],
   "editors": "בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "PerformanceCriterion": {
   "label": "PerformanceCriterion",
   "he": "קריטריון ביצוע",
   "status": "pilot",
   "layer": 1,
   "idPattern": "PCR-<נושא>",
   "idRegex": "^PCR\\-[A-Za-z0-9_-]+$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "מה נמדד",
     "help": "מה נמדד. מחליף את name",
     "values": "משפט קצר",
     "long": true
    },
    {
     "name": "target_value",
     "type": "number",
     "req": "optional",
     "label": "הסף",
     "help": "הסף. ריק = THRESHOLD_MISSING",
     "values": "מספר"
    },
    {
     "name": "unit",
     "type": "enum",
     "req": "conditional",
     "label": "יחידה",
     "help": "יחידה",
     "values": "פרק מילוני ערכים",
     "cond": "אם יש סף",
     "options": [
      "PERSONS",
      "HOURS",
      "DAYS",
      "KM",
      "PERCENT",
      "NIS",
      "SEATS",
      "BEDS",
      "COUNT"
     ]
    },
    {
     "name": "comparator",
     "type": "enum",
     "req": "conditional",
     "label": "כיוון הסף (לכל היותר / לפחות / בדיוק)",
     "help": "כיוון הסף (לכל היותר / לפחות / בדיוק). 🆕",
     "values": "LE / GE / EQ",
     "cond": "אם יש סף",
     "badge": "new",
     "options": [
      "LE",
      "GE",
      "EQ"
     ]
    },
    {
     "name": "threshold_status",
     "type": "enum",
     "req": "required",
     "label": "מעמד הסף",
     "help": "מעמד הסף",
     "values": "THRESHOLD_MISSING / DECLARED_UNVERIFIED / DECLARED_VERIFIED",
     "options": [
      "THRESHOLD_MISSING",
      "DECLARED_UNVERIFIED",
      "DECLARED_VERIFIED"
     ]
    },
    {
     "name": "threshold_source",
     "type": "string",
     "req": "conditional",
     "label": "מאיזה מקור נלקח הסף",
     "help": "מאיזה מקור נלקח הסף. 🆕",
     "values": "קוד SRC",
     "cond": "אם יש סף",
     "badge": "new"
    },
    {
     "name": "is_specific",
     "type": "boolean",
     "req": "required",
     "label": "חמש בדיקות האיכות",
     "help": "חמש בדיקות האיכות. 🔷 שלוש מהן חסרות בפיילוט",
     "values": "true / false",
     "badge": "model"
    },
    {
     "name": "is_measurable",
     "type": "boolean",
     "req": "required",
     "label": "חמש בדיקות האיכות",
     "help": "חמש בדיקות האיכות. 🔷 שלוש מהן חסרות בפיילוט",
     "values": "true / false",
     "badge": "model"
    },
    {
     "name": "is_condition_aware",
     "type": "boolean",
     "req": "required",
     "label": "חמש בדיקות האיכות",
     "help": "חמש בדיקות האיכות. 🔷 שלוש מהן חסרות בפיילוט",
     "values": "true / false",
     "badge": "model"
    },
    {
     "name": "is_time_bounded",
     "type": "boolean",
     "req": "required",
     "label": "חמש בדיקות האיכות",
     "help": "חמש בדיקות האיכות. 🔷 שלוש מהן חסרות בפיילוט",
     "values": "true / false",
     "badge": "model"
    },
    {
     "name": "is_verifiable",
     "type": "boolean",
     "req": "required",
     "label": "חמש בדיקות האיכות",
     "help": "חמש בדיקות האיכות. 🔷 שלוש מהן חסרות בפיילוט",
     "values": "true / false",
     "badge": "model"
    },
    {
     "name": "measurement_method",
     "type": "string",
     "req": "conditional",
     "label": "איך מודדים",
     "help": "איך מודדים. 🆕",
     "values": "טקסט",
     "cond": "אם is_measurable",
     "badge": "new",
     "long": true
    }
   ],
   "createRequired": [
    "statement",
    "threshold_status",
    "is_specific",
    "is_measurable",
    "is_condition_aware",
    "is_time_bounded",
    "is_verifiable"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "EVALUATED_BY",
    "MEASURED_BY",
    "DERIVED_FROM"
   ],
   "editors": "בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Finding": {
   "label": "Finding",
   "he": "ממצא",
   "status": "pilot",
   "layer": 1,
   "idPattern": "FND-<מופע>-<nn>",
   "idRegex": "^FND\\-[A-Za-z0-9_-]+\\-\\d{2}$",
   "desc": "בפיילוט Finding תיאר רק ממצאי שער איכות. באונטולוגיה האידיאלית הוא ממצא של כל מנוע ובכל שכבה, ופער בין נדרש למצוי נרשם בנפרד כ-Gap (שכבה 5).",
   "notes": [],
   "fields": [
    {
     "name": "finding_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הליקוי",
     "help": "סוג הליקוי",
     "values": "רשימה פתוחה באישור (פרק מילוני ערכים)",
     "options": [
      "MISSING_SINGLE_OWNER",
      "NOT_EXECUTABLE_PAPER_PLAN",
      "MISSING_CRITICAL_TASKS",
      "SCOPE_BLIND_SPOT",
      "INTERMINISTERIAL_DRAFT_ONLY",
      "MISSING_NORTHERN_INSTANCE",
      "MISSING_POPULATION_REGISTRY",
      "EXTRATERRITORIAL_AUTHORITY_GAP",
      "AMBIGUITY",
      "UNMEASURABLE_CRITERION",
      "MISSING_CAPABILITY_OR_REQUIREMENT",
      "GAP_SCENARIO_NOT_COVERED",
      "GAP_RECEPTION_CAPACITY",
      "GAP_COMMUNITY_UNASSIGNED",
      "GAP_TRANSPORT_UNCONTRACTED",
      "GAP_REGISTRY_FRAGMENTED",
      "GAP_BUDGET_SOURCE_MISSING",
      "GAP_LEGAL_BASIS_WEAK",
      "GAP_SERVICE_CONTINUITY",
      "GAP_NOT_EXERCISED",
      "GAP_RETURN_CRITERIA_MISSING",
      "GAP_DECISION_LATENCY",
      "GAP_REPEAT_FINDING",
      "KNOWLEDGE_CONCENTRATION",
      "PROCESS_DEVIATION",
      "ORG_METRIC_ANOMALY",
      "DATA_QUALITY",
      "REQUIREMENT_CONFLICT"
     ]
    },
    {
     "name": "severity",
     "type": "enum",
     "req": "required",
     "label": "חומרה",
     "help": "חומרה",
     "values": "CRITICAL / HIGH / MEDIUM / LOW",
     "options": [
      "CRITICAL",
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "gate_rule",
     "type": "enum",
     "req": "optional",
     "label": "הכלל שהופר, כשהממצא נובע מכלל",
     "help": "הכלל שהופר, כשהממצא נובע מכלל",
     "values": "R1–R8 ותתי-כללים",
     "options": [
      "R1_SINGLE_ACCOUNTABLE_OWNER",
      "R1_AUTHORITY_BUDGET_ALIGNMENT",
      "R2",
      "R3",
      "R4_TEMPLATE_COMPLETENESS",
      "R4_DATA_INFRASTRUCTURE",
      "R5",
      "R5_VERIFIABILITY_AND_BUDGET",
      "R6_CONDITION_STRESS_COVERAGE",
      "R6_GEOGRAPHIC_PARITY",
      "R7_AUTHORIZATION_STATUS",
      "R8"
     ]
    },
    {
     "name": "layer",
     "type": "integer",
     "req": "required",
     "label": "השכבה שבה התגלה",
     "help": "השכבה שבה התגלה. 🆕",
     "values": "1–9",
     "badge": "new",
     "min": 1,
     "max": 9
    },
    {
     "name": "detected_by",
     "type": "enum",
     "req": "required",
     "label": "מי גילה: אדם, אחד מרכיבי המודל, או ביקורת חיצונית",
     "help": "מי גילה: אדם, אחד מרכיבי המודל, או ביקורת חיצונית. 🆕",
     "values": "HUMAN / C1–C11 / AUDIT",
     "badge": "new",
     "options": [
      "HUMAN",
      "C1",
      "C2",
      "C3",
      "C4",
      "C5",
      "C6",
      "C7",
      "C8",
      "C9",
      "C10",
      "C11",
      "AUDIT"
     ]
    },
    {
     "name": "finding_standing",
     "type": "enum",
     "req": "required",
     "label": "אינדיקציה לבירור או ליקוי מאומת",
     "help": "אינדיקציה לבירור או ליקוי מאומת. ממצא של רכיב 8 נשאר INDICATION עד בירור. 🆕",
     "values": "INDICATION / CONFIRMED",
     "badge": "new",
     "options": [
      "INDICATION",
      "CONFIRMED"
     ]
    },
    {
     "name": "subject_level",
     "type": "enum",
     "req": "conditional",
     "label": "רמת הנושא של הממצא",
     "help": "רמת הנושא של הממצא. אין רמת עובד. 🆕",
     "values": "UNIT / PROCESS / ORGANIZATION",
     "cond": "אם detected_by = C8",
     "badge": "new",
     "options": [
      "UNIT",
      "PROCESS",
      "ORGANIZATION"
     ]
    },
    {
     "name": "detected_at",
     "type": "datetime",
     "req": "system",
     "label": "מועד הגילוי",
     "help": "מועד הגילוי",
     "values": "ISO 8601"
    }
   ],
   "createRequired": [
    "finding_type",
    "severity",
    "layer",
    "detected_by",
    "finding_standing"
   ],
   "locked": [
    "node_id",
    "detected_at"
   ],
   "relPickers": [
    "HAS_FINDING",
    "REPEATS",
    "INVOLVES"
   ],
   "editors": "מערכת / מבקר",
   "ai": "PROPOSE",
   "key": "finding_id"
  },
  "EvacuationZone": {
   "label": "EvacuationZone",
   "he": "אזור פינוי",
   "status": "new",
   "layer": 1,
   "idPattern": "ZON-<גזרה>-<טווח>",
   "idRegex": "^ZON\\-[A-Za-z0-9_-]+\\-[A-Za-z0-9_-]+$",
   "desc": "מחליף את התנאי היחיד CON-GEO-2KM ברצועות מרחק מפורשות. דוח המבקר מראה שהפינוי בפועל הגיע ל-0–7 ק\"מ בדרום ולערים בצפון, בעוד שהתוכניות כיסו 0–4 ו-0–5 ק\"מ בלי ערים.",
   "notes": [],
   "fields": [
    {
     "name": "sector",
     "type": "enum",
     "req": "required",
     "label": "גזרה",
     "help": "גזרה",
     "values": "NORTH / SOUTH / EAST / CENTER",
     "options": [
      "NORTH",
      "SOUTH",
      "EAST",
      "CENTER"
     ]
    },
    {
     "name": "band_min_km",
     "type": "number",
     "req": "required",
     "label": "טווח המרחק מהגבול",
     "help": "טווח המרחק מהגבול",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "band_max_km",
     "type": "number",
     "req": "required",
     "label": "טווח המרחק מהגבול",
     "help": "טווח המרחק מהגבול",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "includes_cities",
     "type": "boolean",
     "req": "required",
     "label": "האם הרצועה כוללת ערים",
     "help": "האם הרצועה כוללת ערים",
     "values": "true / false"
    },
    {
     "name": "population_estimate",
     "type": "integer",
     "req": "required",
     "label": "אוכלוסייה משוערת",
     "help": "אוכלוסייה משוערת. התאריך נשמר ב-valid_from",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "unprotected_share_pct",
     "type": "number",
     "req": "optional",
     "label": "שיעור התושבים בלי מרחב מוגן",
     "help": "שיעור התושבים בלי מרחב מוגן. 🆕",
     "values": "0–100",
     "badge": "new",
     "min": 0,
     "max": 100
    }
   ],
   "createRequired": [
    "sector",
    "band_min_km",
    "band_max_km",
    "includes_cities",
    "population_estimate"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [],
   "editors": "פיקוד העורף / רח\"ל",
   "ai": "NONE",
   "key": "node_id"
  },
  "Community": {
   "label": "Community",
   "he": "יישוב",
   "status": "new",
   "layer": 1,
   "idPattern": "COM-<סמל יישוב>",
   "idRegex": "^COM\\-[A-Za-z0-9_-]+$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "cbs_code",
     "type": "string",
     "req": "required",
     "label": "מזהה חיצוני",
     "help": "מזהה חיצוני",
     "values": "סמל יישוב של הלמ\"ס"
    },
    {
     "name": "community_type",
     "type": "enum",
     "req": "required",
     "label": "סוג היישוב",
     "help": "סוג היישוב",
     "values": "CITY / LOCAL_COUNCIL / KIBBUTZ / MOSHAV / COMMUNITY_SETTLEMENT / UNRECOGNIZED",
     "options": [
      "CITY",
      "LOCAL_COUNCIL",
      "KIBBUTZ",
      "MOSHAV",
      "COMMUNITY_SETTLEMENT",
      "UNRECOGNIZED"
     ]
    },
    {
     "name": "distance_km",
     "type": "number",
     "req": "required",
     "label": "מרחק מהגבול",
     "help": "מרחק מהגבול",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "population",
     "type": "integer",
     "req": "required",
     "label": "מספר תושבים",
     "help": "מספר תושבים",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "unprotected_population",
     "type": "integer",
     "req": "optional",
     "label": "תושבים בלי מרחב מוגן",
     "help": "תושבים בלי מרחב מוגן",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "has_emergency_team",
     "type": "boolean",
     "req": "required",
     "label": "האם יש צוות חירום יישובי (צח\"י)",
     "help": "האם יש צוות חירום יישובי (צח\"י)",
     "values": "true / false"
    },
    {
     "name": "keep_together",
     "type": "boolean",
     "req": "required",
     "label": "האם לקלוט את היישוב כיחידה אחת",
     "help": "האם לקלוט את היישוב כיחידה אחת. 🆕 המלצת המבקר",
     "values": "ברירת מחדל true",
     "badge": "new"
    }
   ],
   "createRequired": [
    "cbs_code",
    "community_type",
    "distance_km",
    "population",
    "has_emergency_team"
   ],
   "locked": [
    "cbs_code"
   ],
   "relPickers": [
    "IN_ZONE",
    "HOSTED_BY",
    "HAS_GROUP"
   ],
   "editors": "הרשות המקומית",
   "ai": "NONE",
   "key": "node_id"
  },
  "PopulationGroup": {
   "label": "PopulationGroup",
   "he": "קבוצת אוכלוסייה",
   "status": "new",
   "layer": 1,
   "idPattern": "POP-<סוג>-<nn>",
   "idRegex": "^POP\\-[A-Za-z0-9_-]+\\-\\d{2}$",
   "desc": "האונטולוגיה שומרת קבוצות וספירות, ולא רשומות של אנשים. רשימות שמיות נשארות במערכת הרישום (InformationSystem), שמוגנת בחוק הגנת הפרטיות.",
   "notes": [],
   "fields": [
    {
     "name": "group_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הקבוצה",
     "help": "סוג הקבוצה",
     "values": "פרק מילוני ערכים (12 ערכים)",
     "options": [
      "GENERAL",
      "ELDERLY",
      "DISABILITY",
      "MEDICAL_DEPENDENT",
      "CHILDREN",
      "YOUTH_AT_RISK",
      "WELFARE_KNOWN",
      "UNPROTECTED_HOUSING",
      "SELF_EVACUEES",
      "STAYERS",
      "FARMERS_AND_LIVESTOCK",
      "FOREIGN_WORKERS"
     ]
    },
    {
     "name": "estimated_size",
     "type": "integer",
     "req": "required",
     "label": "גודל משוער",
     "help": "גודל משוער",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "size_basis",
     "type": "enum",
     "req": "required",
     "label": "על מה מבוסס הגודל",
     "help": "על מה מבוסס הגודל",
     "values": "REGISTRY / SURVEY / ESTIMATE / UNKNOWN",
     "options": [
      "REGISTRY",
      "SURVEY",
      "ESTIMATE",
      "UNKNOWN"
     ]
    },
    {
     "name": "evacuation_priority",
     "type": "integer",
     "req": "required",
     "label": "סדר פינוי",
     "help": "סדר פינוי",
     "values": "1 (ראשונה) – 3",
     "min": 1,
     "max": 3
    },
    {
     "name": "transport_need",
     "type": "enum",
     "req": "required",
     "label": "צורך בהסעה",
     "help": "צורך בהסעה",
     "values": "NONE / STANDARD / ACCESSIBLE / MEDICAL",
     "options": [
      "NONE",
      "STANDARD",
      "ACCESSIBLE",
      "MEDICAL"
     ]
    },
    {
     "name": "vetting_required",
     "type": "boolean",
     "req": "required",
     "label": "האם מי שעובד עם הקבוצה צריך אישור משטרה",
     "help": "האם מי שעובד עם הקבוצה צריך אישור משטרה. 🆕 קטינים ואנשים עם מוגבלות",
     "values": "true / false",
     "badge": "new"
    }
   ],
   "createRequired": [
    "group_type",
    "estimated_size",
    "size_basis",
    "evacuation_priority",
    "transport_need"
   ],
   "locked": [
    "node_id",
    "group_type"
   ],
   "relPickers": [
    "HAS_GROUP"
   ],
   "editors": "רווחה ברשות",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Organization": {
   "label": "Organization",
   "he": "גוף",
   "status": "new",
   "layer": 1,
   "idPattern": "ORG-<קיצור>",
   "idRegex": "^ORG\\-[A-Za-z0-9_-]+$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "org_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הגוף",
     "help": "סוג הגוף",
     "values": "GOVERNMENT / MINISTRY / NATIONAL_AGENCY / MILITARY / LOCAL_AUTHORITY / COMMUNITY_TEAM / NGO / CONTRACTOR",
     "options": [
      "GOVERNMENT",
      "MINISTRY",
      "NATIONAL_AGENCY",
      "MILITARY",
      "LOCAL_AUTHORITY",
      "COMMUNITY_TEAM",
      "NGO",
      "CONTRACTOR"
     ]
    },
    {
     "name": "has_binding_powers",
     "type": "boolean",
     "req": "required",
     "label": "האם יכול לחייב גופים אחרים",
     "help": "האם יכול לחייב גופים אחרים. 🆕 לרח\"ל אין סמכות כזאת",
     "values": "true / false",
     "badge": "new"
    },
    {
     "name": "emergency_contact_role",
     "type": "string",
     "req": "required",
     "label": "איש הקשר לחירום",
     "help": "איש הקשר לחירום. 🆕",
     "values": "קוד ROL",
     "badge": "new"
    }
   ],
   "createRequired": [
    "name_he",
    "org_type",
    "has_binding_powers"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "PARTY_TO"
   ],
   "editors": "מנהל האונטולוגיה",
   "ai": "NONE",
   "key": "node_id"
  },
  "Role": {
   "label": "Role",
   "he": "תפקיד",
   "status": "new",
   "layer": 1,
   "idPattern": "ROL-<גוף>-<nn>",
   "idRegex": "^ROL\\-[A-Za-z0-9_-]+\\-\\d{2}$",
   "desc": "בעלות נקבעת לפי תפקיד ולא לפי אדם, כי אנשים מתחלפים.",
   "notes": [],
   "fields": [
    {
     "name": "title",
     "type": "string",
     "req": "required",
     "label": "שם התפקיד, למשל \"מפקד פיקוד העורף\"",
     "help": "שם התפקיד, למשל \"מפקד פיקוד העורף\"",
     "values": "טקסט"
    },
    {
     "name": "decision_authority",
     "type": "boolean",
     "req": "required",
     "label": "האם מוסמך להחליט על פינוי או על חזרה",
     "help": "האם מוסמך להחליט על פינוי או על חזרה",
     "values": "true / false"
    },
    {
     "name": "min_rank",
     "type": "string",
     "req": "optional",
     "label": "דרגה מינימלית, למשל סא\"ל לפי החלטה 4877",
     "help": "דרגה מינימלית, למשל סא\"ל לפי החלטה 4877",
     "values": "טקסט"
    },
    {
     "name": "deputy_role",
     "type": "string",
     "req": "required",
     "label": "ממלא מקום",
     "help": "ממלא מקום. 🆕 אין תפקיד בלי גיבוי",
     "values": "קוד ROL",
     "badge": "new"
    }
   ],
   "createRequired": [
    "title",
    "decision_authority",
    "deputy_role"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "HOLDS_ROLE"
   ],
   "editors": "הגוף עצמו",
   "ai": "NONE",
   "key": "node_id"
  },
  "LegalBasis": {
   "label": "LegalBasis",
   "he": "בסיס נורמטיבי",
   "status": "new",
   "layer": 1,
   "idPattern": "LAW-<סוג>-<מספר>",
   "idRegex": "^LAW\\-[A-Za-z0-9_-]+\\-[A-Za-z0-9_-]+$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "basis_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הבסיס",
     "help": "סוג הבסיס",
     "values": "PRIMARY_LAW / REGULATION / GOV_DECISION / TEMPORARY_ORDER / PROCEDURE / DIRECTIVE",
     "options": [
      "PRIMARY_LAW",
      "REGULATION",
      "GOV_DECISION",
      "TEMPORARY_ORDER",
      "PROCEDURE",
      "DIRECTIVE"
     ]
    },
    {
     "name": "reference_number",
     "type": "string",
     "req": "required",
     "label": "למשל \"החלטה 4877\"",
     "help": "למשל \"החלטה 4877\"",
     "values": "טקסט"
    },
    {
     "name": "issued_at",
     "type": "date",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "last_updated_at",
     "type": "date",
     "req": "required",
     "label": "עדכון אחרון",
     "help": "עדכון אחרון. 🆕 החלטת פס\"ח 515 היא משנת 1960",
     "values": "ISO 8601",
     "badge": "new"
    },
    {
     "name": "is_binding",
     "type": "boolean",
     "req": "required",
     "label": "האם מחייב משרדים",
     "help": "האם מחייב משרדים",
     "values": "true / false"
    }
   ],
   "createRequired": [
    "basis_type",
    "reference_number",
    "issued_at",
    "is_binding"
   ],
   "locked": [
    "reference_number"
   ],
   "relPickers": [],
   "editors": "יועץ משפטי",
   "ai": "NONE",
   "key": "node_id"
  },
  "PlanApproval": {
   "label": "PlanApproval",
   "he": "אישור תוכנית",
   "status": "new",
   "layer": 1,
   "idPattern": "APR-<מופע>-<nn>",
   "idRegex": "^APR\\-[A-Za-z0-9_-]+\\-\\d{2}$",
   "desc": "בפיילוט היה שדה מצב אחד. בפועל כל תוכנית צריכה כמה חתימות, ו\"מרחק בטוח\" אושרה רק בידי סגן שר הביטחון.",
   "notes": [],
   "fields": [
    {
     "name": "approval_status",
     "type": "enum",
     "req": "required",
     "label": "מצב החתימה",
     "help": "מצב החתימה",
     "values": "PENDING / APPROVED / REJECTED / EXPIRED",
     "options": [
      "PENDING",
      "APPROVED",
      "REJECTED",
      "EXPIRED"
     ]
    },
    {
     "name": "approved_at",
     "type": "date",
     "req": "conditional",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601",
     "cond": "אם APPROVED"
    },
    {
     "name": "expires_at",
     "type": "date",
     "req": "required",
     "label": "תפוגה",
     "help": "תפוגה. אחריה הסטטוס עובר ל-EXPIRED",
     "values": "ISO 8601"
    },
    {
     "name": "conditions",
     "type": "string",
     "req": "optional",
     "label": "תנאים לאישור",
     "help": "תנאים לאישור",
     "values": "טקסט",
     "long": true
    }
   ],
   "createRequired": [
    "approval_status",
    "expires_at"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "APPROVED_THROUGH",
    "SIGNED_BY"
   ],
   "editors": "החותם",
   "ai": "NONE",
   "key": "node_id"
  },
  "ReferenceScenario": {
   "label": "ReferenceScenario",
   "he": "תרחיש ייחוס",
   "status": "model",
   "layer": 2,
   "idPattern": "SCR-<A–E>",
   "idRegex": "^SCR\\-[A-E]$",
   "desc": "חמישה תרחישי חובה: A מתוכנן, B תחת אש, C רחב-היקף (כולל ערים), D ממושך, E כשל משולב. לפי דוח המבקר, 4 מתוך 5 התרחישים שהתממשו לא הוגדרו בתוכניות.",
   "notes": [
    "הגוף שקובע את התרחיש נרשם בקשר SET_BY אל Organization: פיקוד העורף לתרחיש הרשותי, רח\"ל לתרחיש הלאומי."
   ],
   "fields": [
    {
     "name": "scenario_code",
     "type": "enum",
     "req": "required",
     "label": "קוד התרחיש",
     "help": "קוד התרחיש",
     "values": "A / B / C / D / E",
     "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
     ]
    },
    {
     "name": "threat_type",
     "type": "enum",
     "req": "required",
     "label": "סוג האיום",
     "help": "סוג האיום",
     "values": "HOSTILE_ACTION / NATURAL_DISASTER / ECOLOGICAL / LOSS_OF_SHELTER",
     "options": [
      "HOSTILE_ACTION",
      "NATURAL_DISASTER",
      "ECOLOGICAL",
      "LOSS_OF_SHELTER"
     ]
    },
    {
     "name": "fronts",
     "type": "integer",
     "req": "required",
     "label": "מספר החזיתות בו-זמנית",
     "help": "מספר החזיתות בו-זמנית",
     "values": "≥ 1",
     "min": 1
    },
    {
     "name": "warning_time_class",
     "type": "enum",
     "req": "required",
     "label": "זמן ההתרעה הצפוי",
     "help": "זמן ההתרעה הצפוי",
     "values": "NONE / HOURS / DAYS",
     "options": [
      "NONE",
      "HOURS",
      "DAYS"
     ]
    },
    {
     "name": "includes_cities",
     "type": "boolean",
     "req": "required",
     "label": "האם נדרש פינוי ערים",
     "help": "האם נדרש פינוי ערים",
     "values": "true / false"
    },
    {
     "name": "population_to_evacuate",
     "type": "integer",
     "req": "required",
     "label": "היקף אוכלוסייה בתרחיש",
     "help": "היקף אוכלוסייה בתרחיש",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "duration_days",
     "type": "integer",
     "req": "required",
     "label": "משך הפינוי בתרחיש",
     "help": "משך הפינוי בתרחיש",
     "values": "≥ 1",
     "min": 1
    },
    {
     "name": "self_evacuation_share_pct",
     "type": "number",
     "req": "optional",
     "label": "שיעור המתפנים עצמאית",
     "help": "שיעור המתפנים עצמאית. 🆕 בצפון רוב המפונים התפנו בעצמם",
     "values": "0–100",
     "badge": "new",
     "min": 0,
     "max": 100
    }
   ],
   "createRequired": [
    "scenario_code",
    "threat_type",
    "fronts",
    "warning_time_class",
    "population_to_evacuate",
    "duration_days"
   ],
   "locked": [
    "scenario_code"
   ],
   "relPickers": [
    "SET_BY"
   ],
   "editors": "פיקוד העורף / רח\"ל",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Capability": {
   "label": "Capability",
   "he": "יכולת",
   "status": "model",
   "layer": 2,
   "idPattern": "CAP-nn",
   "idRegex": "^CAP\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "מה הארגון צריך להיות מסוגל לעשות, למשל \"לשנע 35,000 תושבים תוך X שעות\"",
     "help": "מה הארגון צריך להיות מסוגל לעשות, למשל \"לשנע 35,000 תושבים תוך X שעות\"",
     "values": "משפט",
     "long": true
    },
    {
     "name": "capability_area",
     "type": "enum",
     "req": "required",
     "label": "תחום היכולת",
     "help": "תחום היכולת. 🆕",
     "values": "DECISION / ALERT / TRANSPORT / RECEPTION / REGISTRY / SERVICES / GOVERNANCE / RETURN",
     "badge": "new",
     "options": [
      "DECISION",
      "ALERT",
      "TRANSPORT",
      "RECEPTION",
      "REGISTRY",
      "SERVICES",
      "GOVERNANCE",
      "RETURN"
     ]
    }
   ],
   "createRequired": [
    "statement",
    "capability_area"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "REQUIRES_CAPABILITY",
    "HAS_REQUIREMENT"
   ],
   "editors": "בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "ReadinessRequirement": {
   "label": "ReadinessRequirement",
   "he": "דרישת מוכנות",
   "status": "model",
   "layer": 2,
   "idPattern": "RR-nn",
   "idRegex": "^RR\\-\\d{2}$",
   "desc": "שבעת השדות של כרטיס המשימה, ועוד סוג הדרישה.",
   "notes": [
    "תנאי ההפעלה של הדרישה נקבע בקשר ACTIVE_UNDER אל MissionCondition או ReferenceScenario. האחראי נקבע ב-OWNED_BY."
   ],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "הדרישה",
     "help": "הדרישה",
     "values": "משפט",
     "long": true
    },
    {
     "name": "req_type",
     "type": "enum",
     "req": "required",
     "label": "מבנית, ביצוע, חוסן או גורמים רכים",
     "help": "מבנית, ביצוע, חוסן או גורמים רכים",
     "values": "STRUCTURAL / PERFORMANCE / RESILIENCE / SOFT",
     "options": [
      "STRUCTURAL",
      "PERFORMANCE",
      "RESILIENCE",
      "SOFT"
     ]
    },
    {
     "name": "acceptance_threshold",
     "type": "number",
     "req": "optional",
     "label": "סף הקבלה",
     "help": "סף הקבלה. רק מתוך מקור, לא מומצא",
     "values": "מספר"
    },
    {
     "name": "unit",
     "type": "enum",
     "req": "conditional",
     "label": "יחידה",
     "help": "יחידה",
     "values": "פרק מילוני ערכים",
     "cond": "אם יש סף",
     "options": [
      "PERSONS",
      "HOURS",
      "DAYS",
      "KM",
      "PERCENT",
      "NIS",
      "SEATS",
      "BEDS",
      "COUNT"
     ]
    },
    {
     "name": "threshold_status",
     "type": "enum",
     "req": "required",
     "label": "מעמד הסף",
     "help": "מעמד הסף",
     "values": "THRESHOLD_MISSING / BINARY / DECLARED_UNVERIFIED / DECLARED_VERIFIED",
     "options": [
      "THRESHOLD_MISSING",
      "BINARY",
      "DECLARED_UNVERIFIED",
      "DECLARED_VERIFIED"
     ]
    },
    {
     "name": "criticality",
     "type": "enum",
     "req": "required",
     "label": "חשיבות",
     "help": "חשיבות",
     "values": "CRITICAL / HIGH / MEDIUM / LOW",
     "options": [
      "CRITICAL",
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "required_evidence",
     "type": "string",
     "req": "required",
     "label": "איזו ראיה תוכיח שהדרישה מתקיימת",
     "help": "איזו ראיה תוכיח שהדרישה מתקיימת",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "approval_status",
     "type": "enum",
     "req": "required",
     "label": "מעמד הדרישה",
     "help": "מעמד הדרישה",
     "values": "PROPOSED_BY_AI / APPROVED / REPLACED",
     "options": [
      "PROPOSED_BY_AI",
      "APPROVED",
      "REPLACED"
     ]
    },
    {
     "name": "approved_by",
     "type": "string",
     "req": "conditional",
     "label": "מי אישר",
     "help": "מי אישר",
     "values": "קוד ROL",
     "cond": "אם APPROVED"
    }
   ],
   "createRequired": [
    "statement",
    "req_type",
    "threshold_status",
    "criticality",
    "required_evidence",
    "approval_status"
   ],
   "locked": [
    "node_id",
    "req_type"
   ],
   "relPickers": [
    "HAS_REQUIREMENT",
    "ACTIVE_UNDER",
    "OWNED_BY",
    "DERIVED_FROM"
   ],
   "editors": "בעל הדרישה; מאשר אנושי",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "ReadinessComponent": {
   "label": "ReadinessComponent",
   "he": "רכיב מוכנות",
   "status": "model",
   "layer": 2,
   "idPattern": "RCM-nn",
   "idRegex": "^RCM\\-\\d{2}$",
   "desc": "",
   "notes": [
    "הרכיב מצביע על הנכס הממשי שמממש אותו בקשר REALIZED_BY: אתר קליטה, הסכם הסעה, מערכת מידע, מאגר כוח אדם או מקור תקציבי משכבה 3."
   ],
   "fields": [
    {
     "name": "family",
     "type": "enum",
     "req": "required",
     "label": "אחת משמונה משפחות הרכיבים",
     "help": "אחת משמונה משפחות הרכיבים",
     "values": "PEOPLE / KNOWLEDGE / PROCESSES / SYSTEMS / RESOURCES / INFORMATION / REDUNDANCY / DEPENDENCIES",
     "options": [
      "PEOPLE",
      "KNOWLEDGE",
      "PROCESSES",
      "SYSTEMS",
      "RESOURCES",
      "INFORMATION",
      "REDUNDANCY",
      "DEPENDENCIES"
     ]
    },
    {
     "name": "required_quantity",
     "type": "number",
     "req": "optional",
     "label": "הכמות הנדרשת",
     "help": "הכמות הנדרשת",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "unit",
     "type": "enum",
     "req": "conditional",
     "label": "יחידה",
     "help": "יחידה",
     "values": "פרק מילוני ערכים",
     "cond": "אם יש כמות",
     "options": [
      "PERSONS",
      "HOURS",
      "DAYS",
      "KM",
      "PERCENT",
      "NIS",
      "SEATS",
      "BEDS",
      "COUNT"
     ]
    }
   ],
   "createRequired": [
    "family"
   ],
   "locked": [
    "node_id",
    "family"
   ],
   "relPickers": [
    "HAS_COMPONENT",
    "REALIZED_BY"
   ],
   "editors": "בעל הדרישה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "DecisionRule": {
   "label": "DecisionRule",
   "he": "כלל החלטה",
   "status": "model",
   "layer": 2,
   "idPattern": "DR-nn",
   "idRegex": "^DR\\-\\d{2}$",
   "desc": "בפינוי, הכללים החשובים הם מתי מפנים ומתי חוזרים. בפועל החלטה 950 התקבלה 6 ימים אחרי פרוץ המלחמה, והחלטות 950, 975 ו-988 אישרו פינויים בדיעבד.",
   "notes": [
    "מי מוסמך להחליט לפי הכלל נקבע בקשר DECIDED_BY אל Role, והבסיס החוקי בקשר BASED_ON אל LegalBasis."
   ],
   "fields": [
    {
     "name": "rule_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הכלל",
     "help": "סוג הכלל. 🆕",
     "values": "EVACUATION_TRIGGER / RETURN_CRITERION / HOTEL_SWITCH / ESCALATION / READINESS_GATE",
     "badge": "new",
     "options": [
      "EVACUATION_TRIGGER",
      "RETURN_CRITERION",
      "HOTEL_SWITCH",
      "ESCALATION",
      "READINESS_GATE"
     ]
    },
    {
     "name": "condition_expression",
     "type": "string",
     "req": "required",
     "label": "התנאי שמפעיל את הכלל",
     "help": "התנאי שמפעיל את הכלל",
     "values": "טקסט או ביטוי",
     "long": true
    },
    {
     "name": "action",
     "type": "string",
     "req": "required",
     "label": "מה קורה כשהתנאי מתקיים",
     "help": "מה קורה כשהתנאי מתקיים",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "max_decision_hours",
     "type": "number",
     "req": "optional",
     "label": "זמן מרבי להחלטה",
     "help": "זמן מרבי להחלטה. ריק = THRESHOLD_MISSING. 🆕",
     "values": "≥ 0",
     "badge": "new",
     "min": 0
    },
    {
     "name": "dmn_ref",
     "type": "string",
     "req": "optional",
     "label": "קישור למימוש במנוע כללים",
     "help": "קישור למימוש במנוע כללים",
     "values": "מזהה טבלת DMN"
    }
   ],
   "createRequired": [
    "rule_type",
    "condition_expression",
    "action"
   ],
   "locked": [
    "node_id",
    "rule_type"
   ],
   "relPickers": [
    "DECIDED_BY",
    "BASED_ON"
   ],
   "editors": "רח\"ל / המל\"ל",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "StateRecord": {
   "label": "StateRecord",
   "he": "רשומת מצב",
   "status": "model",
   "layer": 3,
   "idPattern": "STR-<נכס>-<nnn>",
   "idRegex": "^STR\\-[A-Za-z0-9_-]+\\-\\d{3}$",
   "desc": "",
   "notes": [
    "שינוי לא דורס רשומה: הרשומה הקודמת נסגרת ב-valid_to, ונפתחת חדשה. הרשומה מקושרת לנכס ב-DESCRIBES ולדרישה ב-ANCHORED_TO."
   ],
   "fields": [
    {
     "name": "attribute",
     "type": "string",
     "req": "required",
     "label": "איזה מאפיין של הנכס נמדד, למשל capacity_persons",
     "help": "איזה מאפיין של הנכס נמדד, למשל capacity_persons",
     "values": "שם המאפיין"
    },
    {
     "name": "value",
     "type": "string",
     "req": "required",
     "label": "הערך שנצפה",
     "help": "הערך שנצפה",
     "values": "ערך"
    },
    {
     "name": "existence",
     "type": "enum",
     "req": "required",
     "label": "האם הנכס קיים",
     "help": "האם הנכס קיים",
     "values": "EXISTS / PARTIAL / ABSENT / UNKNOWN",
     "options": [
      "EXISTS",
      "PARTIAL",
      "ABSENT",
      "UNKNOWN"
     ]
    },
    {
     "name": "verification_standing",
     "type": "enum",
     "req": "required",
     "label": "מאומת, מדווח, מוסק או משוער",
     "help": "מאומת, מדווח, מוסק או משוער",
     "values": "VERIFIED / REPORTED / INFERRED / ESTIMATED",
     "options": [
      "VERIFIED",
      "REPORTED",
      "INFERRED",
      "ESTIMATED"
     ]
    },
    {
     "name": "observed_at",
     "type": "datetime",
     "req": "required",
     "label": "מתי המצב נצפה (זמן תקף)",
     "help": "מתי המצב נצפה (זמן תקף)",
     "values": "ISO 8601"
    },
    {
     "name": "ingested_at",
     "type": "datetime",
     "req": "system",
     "label": "מתי נרשם (זמן רישום)",
     "help": "מתי נרשם (זמן רישום)",
     "values": "ISO 8601"
    }
   ],
   "createRequired": [
    "attribute",
    "value",
    "existence",
    "verification_standing",
    "observed_at"
   ],
   "locked": [
    "observed_at",
    "ingested_at"
   ],
   "relPickers": [
    "DESCRIBES",
    "ANCHORED_TO",
    "DERIVED_FROM"
   ],
   "editors": "בעל הנכס",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "ReceptionSite": {
   "label": "ReceptionSite",
   "he": "אתר קליטה",
   "status": "new",
   "layer": 3,
   "idPattern": "SIT-nnn",
   "idRegex": "^SIT\\-\\d{3}$",
   "desc": "בפועל כ-130,000 מפונים נקלטו בכ-700 בתי מלון, אף שהתוכנית התבססה על בתי ספר ומבני ציבור.",
   "notes": [
    "האתר נמצא ברשות קולטת (LOCATED_IN אל Organization), ומוקצה ליישוב (ASSIGNED_TO אל Community). בשנת 2020, ל-17 יישובי קו עימות (כ-8,000 תושבים) לא הוקצה אתר."
   ],
   "fields": [
    {
     "name": "site_type",
     "type": "enum",
     "req": "required",
     "label": "סוג האתר",
     "help": "סוג האתר",
     "values": "SCHOOL / PUBLIC_BUILDING / BOARDING_SCHOOL / HOSTEL / HOTEL / TEMPORARY_HOUSING / PRIVATE_HOSTING",
     "options": [
      "SCHOOL",
      "PUBLIC_BUILDING",
      "BOARDING_SCHOOL",
      "HOSTEL",
      "HOTEL",
      "TEMPORARY_HOUSING",
      "PRIVATE_HOSTING"
     ]
    },
    {
     "name": "capacity_persons",
     "type": "integer",
     "req": "required",
     "label": "קיבולת",
     "help": "קיבולת",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "protection_compliant",
     "type": "boolean",
     "req": "required",
     "label": "עומד בהנחיות המיגון של פיקוד העורף",
     "help": "עומד בהנחיות המיגון של פיקוד העורף",
     "values": "true / false"
    },
    {
     "name": "accessible",
     "type": "boolean",
     "req": "required",
     "label": "נגיש לאנשים עם מוגבלות",
     "help": "נגיש לאנשים עם מוגבלות",
     "values": "true / false"
    },
    {
     "name": "contract_status",
     "type": "enum",
     "req": "required",
     "label": "מצב ההתקשרות",
     "help": "מצב ההתקשרות",
     "values": "NONE / DORMANT_CONTRACT / ACTIVE / REQUISITION_READY",
     "options": [
      "NONE",
      "DORMANT_CONTRACT",
      "ACTIVE",
      "REQUISITION_READY"
     ]
    },
    {
     "name": "priority_rank",
     "type": "integer",
     "req": "optional",
     "label": "סדר העדיפות לפי \"מלון אורחים\": בתי ספר, פנימיות, מלונות",
     "help": "סדר העדיפות לפי \"מלון אורחים\": בתי ספר, פנימיות, מלונות",
     "values": "1–3",
     "min": 1,
     "max": 3
    }
   ],
   "createRequired": [
    "site_type",
    "capacity_persons",
    "protection_compliant",
    "accessible",
    "contract_status"
   ],
   "locked": [
    "node_id",
    "site_type"
   ],
   "relPickers": [
    "LOCATED_IN",
    "ASSIGNED_TO",
    "UNDER_AGREEMENT"
   ],
   "editors": "הרשות הקולטת",
   "ai": "NONE",
   "key": "node_id"
  },
  "TransportResource": {
   "label": "TransportResource",
   "he": "משאב הסעה",
   "status": "new",
   "layer": 3,
   "idPattern": "TRN-nnn",
   "idRegex": "^TRN\\-\\d{3}$",
   "desc": "",
   "notes": [
    "המפעיל וההסכם נקבעים בקשרים OPERATED_BY ו-UNDER_AGREEMENT. לשדרות לא היה הסכם הסעות."
   ],
   "fields": [
    {
     "name": "resource_type",
     "type": "enum",
     "req": "required",
     "label": "סוג",
     "help": "סוג",
     "values": "BUS / ACCESSIBLE_VEHICLE / AMBULANCE / MILITARY / PRIVATE_CARS",
     "options": [
      "BUS",
      "ACCESSIBLE_VEHICLE",
      "AMBULANCE",
      "MILITARY",
      "PRIVATE_CARS"
     ]
    },
    {
     "name": "seats",
     "type": "integer",
     "req": "required",
     "label": "מקומות ישיבה",
     "help": "מקומות ישיבה",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "accessible_seats",
     "type": "integer",
     "req": "required",
     "label": "מקומות נגישים",
     "help": "מקומות נגישים",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "activation_hours",
     "type": "number",
     "req": "optional",
     "label": "זמן מהקריאה ועד הגעה",
     "help": "זמן מהקריאה ועד הגעה. ריק = THRESHOLD_MISSING",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "resource_type",
    "seats",
    "accessible_seats"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "OPERATED_BY",
    "UNDER_AGREEMENT"
   ],
   "editors": "משרד התחבורה",
   "ai": "NONE",
   "key": "node_id"
  },
  "Route": {
   "label": "Route",
   "he": "ציר פינוי",
   "status": "new",
   "layer": 3,
   "idPattern": "RTE-nnn",
   "idRegex": "^RTE\\-\\d{3}$",
   "desc": "",
   "notes": [
    "נקודות המוצא והיעד נקבעות בקשרים FROM ו-TO."
   ],
   "fields": [
    {
     "name": "route_role",
     "type": "enum",
     "req": "required",
     "label": "ציר ראשי או חלופי",
     "help": "ציר ראשי או חלופי",
     "values": "PRIMARY / ALTERNATE",
     "options": [
      "PRIMARY",
      "ALTERNATE"
     ]
    },
    {
     "name": "security_status",
     "type": "enum",
     "req": "required",
     "label": "מצב האבטחה",
     "help": "מצב האבטחה",
     "values": "SECURED / CONDITIONAL / UNSAFE / UNKNOWN",
     "options": [
      "SECURED",
      "CONDITIONAL",
      "UNSAFE",
      "UNKNOWN"
     ]
    },
    {
     "name": "coordinated_with_military",
     "type": "boolean",
     "req": "required",
     "label": "האם תואם מראש עם צה\"ל",
     "help": "האם תואם מראש עם צה\"ל. 🆕 ב-7.10 אף יישוב בשער הנגב לא תיאם",
     "values": "true / false",
     "badge": "new"
    },
    {
     "name": "travel_minutes",
     "type": "number",
     "req": "optional",
     "label": "זמן נסיעה",
     "help": "זמן נסיעה",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "route_role",
    "security_status",
    "coordinated_with_military"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "FROM",
    "TO"
   ],
   "editors": "פיקוד העורף + המשטרה",
   "ai": "NONE",
   "key": "node_id"
  },
  "Agreement": {
   "label": "Agreement",
   "he": "הסכם",
   "status": "new",
   "layer": 3,
   "idPattern": "AGR-nnn",
   "idRegex": "^AGR\\-\\d{3}$",
   "desc": "",
   "notes": [
    "הצדדים נקבעים בקשר PARTY_TO אל Organization."
   ],
   "fields": [
    {
     "name": "agreement_type",
     "type": "enum",
     "req": "required",
     "label": "סוג ההסכם",
     "help": "סוג ההסכם",
     "values": "TRANSPORT / HOTEL / DORMANT_SERVICE / HOST_AUTHORITY / DATA_SHARING",
     "options": [
      "TRANSPORT",
      "HOTEL",
      "DORMANT_SERVICE",
      "HOST_AUTHORITY",
      "DATA_SHARING"
     ]
    },
    {
     "name": "signed_at",
     "type": "date",
     "req": "required",
     "label": "תוקף",
     "help": "תוקף",
     "values": "ISO 8601"
    },
    {
     "name": "expires_at",
     "type": "date",
     "req": "required",
     "label": "תוקף",
     "help": "תוקף",
     "values": "ISO 8601"
    },
    {
     "name": "activation_trigger",
     "type": "string",
     "req": "required",
     "label": "מה מפעיל את ההסכם הרדום",
     "help": "מה מפעיל את ההסכם הרדום",
     "values": "טקסט או קוד DR"
    },
    {
     "name": "quantity",
     "type": "number",
     "req": "optional",
     "label": "היקף מובטח (מקומות, מיטות, אנשי מקצוע)",
     "help": "היקף מובטח (מקומות, מיטות, אנשי מקצוע)",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "agreement_type",
    "signed_at",
    "expires_at",
    "activation_trigger"
   ],
   "locked": [
    "node_id",
    "signed_at"
   ],
   "relPickers": [
    "PARTY_TO"
   ],
   "editors": "הגוף המתקשר",
   "ai": "NONE",
   "key": "node_id"
  },
  "InformationSystem": {
   "label": "InformationSystem",
   "he": "מערכת מידע",
   "status": "new",
   "layer": 3,
   "idPattern": "SYS-<שם>",
   "idRegex": "^SYS\\-[A-Za-z0-9_-]+$",
   "desc": "בתחילת נובמבר 2023 מערכות שונות הראו כ-246,000 מפונים, כ-93,800 במלונות וכ-116,590 מתפנים עצמאיים, בלי מקור אחד שמאחד אותם.",
   "notes": [
    "המפעיל נקבע ב-OPERATED_BY, הבסיס החוקי לשימוש במידע ב-BASED_ON (חוק הגנת הפרטיות), והחיבור למערכות אחרות ב-FEEDS."
   ],
   "fields": [
    {
     "name": "system_type",
     "type": "enum",
     "req": "required",
     "label": "סוג",
     "help": "סוג",
     "values": "POPULATION_REGISTRY / COMMAND_CONTROL / RESIDENT_COMMUNICATION / SERVICE_MANAGEMENT",
     "options": [
      "POPULATION_REGISTRY",
      "COMMAND_CONTROL",
      "RESIDENT_COMMUNICATION",
      "SERVICE_MANAGEMENT"
     ]
    },
    {
     "name": "identified_records",
     "type": "boolean",
     "req": "required",
     "label": "האם מחזיקה רשומות מזוהות, ולא רק סקרים",
     "help": "האם מחזיקה רשומות מזוהות, ולא רק סקרים",
     "values": "true / false"
    },
    {
     "name": "covers_self_evacuees",
     "type": "boolean",
     "req": "required",
     "label": "האם כוללת מתפנים עצמאיים",
     "help": "האם כוללת מתפנים עצמאיים",
     "values": "true / false"
    },
    {
     "name": "update_latency_hours",
     "type": "number",
     "req": "optional",
     "label": "עיכוב העדכון",
     "help": "עיכוב העדכון",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "system_type",
    "identified_records",
    "covers_self_evacuees"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "OPERATED_BY",
    "BASED_ON",
    "FEEDS"
   ],
   "editors": "מפעיל המערכת",
   "ai": "NONE",
   "key": "node_id"
  },
  "PopulationSnapshot": {
   "label": "PopulationSnapshot",
   "he": "תמונת אוכלוסייה",
   "status": "new",
   "layer": 3,
   "idPattern": "PSN-<יישוב>-<תאריך>",
   "idRegex": "^PSN\\-[A-Za-z0-9_-]+\\-[0-9-]+$",
   "desc": "ספירות מצרפיות בנקודת זמן, בלי מידע אישי.",
   "notes": [
    "התמונה מקושרת ליישוב (OF_COMMUNITY) ולמערכת שממנה נלקחה (FROM_SYSTEM)."
   ],
   "fields": [
    {
     "name": "as_of",
     "type": "datetime",
     "req": "required",
     "label": "מועד הספירה",
     "help": "מועד הספירה",
     "values": "ISO 8601"
    },
    {
     "name": "evacuated_organized",
     "type": "integer",
     "req": "required",
     "label": "פונו בפינוי מאורגן",
     "help": "פונו בפינוי מאורגן",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "evacuated_self",
     "type": "integer",
     "req": "required",
     "label": "התפנו עצמאית",
     "help": "התפנו עצמאית",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "stayed",
     "type": "integer",
     "req": "required",
     "label": "נשארו ביישוב",
     "help": "נשארו ביישוב",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "location_unknown",
     "type": "integer",
     "req": "required",
     "label": "מיקום לא ידוע",
     "help": "מיקום לא ידוע. 🆕 קריית שמונה הייתה כחודש בלי מידע על מקום תושביה",
     "values": "≥ 0",
     "badge": "new",
     "min": 0
    },
    {
     "name": "returned",
     "type": "integer",
     "req": "required",
     "label": "חזרו הביתה",
     "help": "חזרו הביתה",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "as_of",
    "evacuated_organized",
    "evacuated_self",
    "stayed",
    "location_unknown",
    "returned"
   ],
   "lockAllAfterSave": true,
   "locked": [],
   "relPickers": [
    "OF_COMMUNITY",
    "FROM_SYSTEM"
   ],
   "editors": "מערכת / הרשות המקומית",
   "ai": "NONE",
   "key": "node_id"
  },
  "ServiceArrangement": {
   "label": "ServiceArrangement",
   "he": "הסדר רציפות שירות",
   "status": "new",
   "layer": 3,
   "idPattern": "SRV-<שירות>-<nn>",
   "idRegex": "^SRV\\-[A-Za-z0-9_-]+\\-\\d{2}$",
   "desc": "",
   "notes": [
    "הגוף המוביל נקבע ב-LED_BY. בפברואר 2024 רק 68 מתוך 182 העובדים הסוציאליים שהוקצו (37%) היו בתפקיד."
   ],
   "fields": [
    {
     "name": "service_type",
     "type": "enum",
     "req": "required",
     "label": "השירות",
     "help": "השירות",
     "values": "EDUCATION / SPECIAL_EDUCATION / WELFARE / HEALTH / MENTAL_HEALTH / EMPLOYMENT / PROPERTY_SECURITY / AGRICULTURE / COMMUNITY_LIFE",
     "options": [
      "EDUCATION",
      "SPECIAL_EDUCATION",
      "WELFARE",
      "HEALTH",
      "MENTAL_HEALTH",
      "EMPLOYMENT",
      "PROPERTY_SECURITY",
      "AGRICULTURE",
      "COMMUNITY_LIFE"
     ]
    },
    {
     "name": "standard_per_capita",
     "type": "string",
     "req": "optional",
     "label": "התקן, למשל עובדים סוציאליים ל-1,000 מפונים",
     "help": "התקן, למשל עובדים סוציאליים ל-1,000 מפונים",
     "values": "טקסט"
    },
    {
     "name": "max_start_days",
     "type": "integer",
     "req": "optional",
     "label": "תוך כמה ימים השירות חייב לפעול",
     "help": "תוך כמה ימים השירות חייב לפעול. ריק = THRESHOLD_MISSING",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "staff_required",
     "type": "integer",
     "req": "optional",
     "label": "תקן כוח האדם ועתודה",
     "help": "תקן כוח האדם ועתודה",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "staff_reserve",
     "type": "integer",
     "req": "optional",
     "label": "תקן כוח האדם ועתודה",
     "help": "תקן כוח האדם ועתודה",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "service_type"
   ],
   "locked": [
    "node_id",
    "service_type"
   ],
   "relPickers": [
    "SERVES",
    "LED_BY",
    "UNDER_AGREEMENT"
   ],
   "editors": "המשרד האחראי",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "WorkforcePool": {
   "label": "WorkforcePool",
   "he": "מאגר כוח אדם",
   "status": "new",
   "layer": 3,
   "idPattern": "WFP-nnn",
   "idRegex": "^WFP\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "pool_type",
     "type": "enum",
     "req": "required",
     "label": "סוג המאגר",
     "help": "סוג המאגר",
     "values": "MUNICIPAL_STAFF / PROFESSIONAL_RESERVE / VOLUNTEERS / COMMUNITY_EMERGENCY_TEAM",
     "options": [
      "MUNICIPAL_STAFF",
      "PROFESSIONAL_RESERVE",
      "VOLUNTEERS",
      "COMMUNITY_EMERGENCY_TEAM"
     ]
    },
    {
     "name": "size",
     "type": "integer",
     "req": "required",
     "label": "מספר אנשים",
     "help": "מספר אנשים",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "trained_count",
     "type": "integer",
     "req": "required",
     "label": "עברו הכשרה",
     "help": "עברו הכשרה",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "vetted_count",
     "type": "integer",
     "req": "required",
     "label": "עברו בדיקת רישום פלילי",
     "help": "עברו בדיקת רישום פלילי. 10 מ-14 הרשויות הקולטות לא בדקו",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "last_training_at",
     "type": "date",
     "req": "optional",
     "label": "הכשרה אחרונה",
     "help": "הכשרה אחרונה",
     "values": "ISO 8601"
    }
   ],
   "createRequired": [
    "pool_type",
    "size",
    "trained_count",
    "vetted_count"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [],
   "editors": "הרשות / הארגון",
   "ai": "NONE",
   "key": "node_id"
  },
  "BudgetSource": {
   "label": "BudgetSource",
   "he": "מקור תקציבי",
   "status": "new",
   "layer": 3,
   "idPattern": "BUD-nnn",
   "idRegex": "^BUD\\-\\d{3}$",
   "desc": "",
   "notes": [
    "הגוף המאשר נקבע ב-APPROVED_BY אל Organization."
   ],
   "fields": [
    {
     "name": "budget_type",
     "type": "enum",
     "req": "required",
     "label": "ייעוד",
     "help": "ייעוד",
     "values": "PREPAREDNESS / ACTIVATION / ADVANCE_PAYMENT / COMPENSATION / REHABILITATION",
     "options": [
      "PREPAREDNESS",
      "ACTIVATION",
      "ADVANCE_PAYMENT",
      "COMPENSATION",
      "REHABILITATION"
     ]
    },
    {
     "name": "amount_nis",
     "type": "number",
     "req": "optional",
     "label": "סכום בשקלים",
     "help": "סכום בשקלים",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "per_person_day_nis",
     "type": "number",
     "req": "optional",
     "label": "עלות לנפש ליום",
     "help": "עלות לנפש ליום",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "approval_status",
     "type": "enum",
     "req": "required",
     "label": "מעמד",
     "help": "מעמד. בלי מקור מאושר, חוק יסודות התקציב חוסם את הגשת התוכנית",
     "values": "NONE / PENDING / APPROVED",
     "options": [
      "NONE",
      "PENDING",
      "APPROVED"
     ]
    }
   ],
   "createRequired": [
    "budget_type",
    "approval_status"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "APPROVED_BY"
   ],
   "editors": "האוצר / רח\"ל",
   "ai": "NONE",
   "key": "node_id"
  },
  "CommunicationChannel": {
   "label": "CommunicationChannel",
   "he": "ערוץ תקשורת לתושבים",
   "status": "new",
   "layer": 3,
   "idPattern": "CHN-nnn",
   "idRegex": "^CHN\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "channel_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הערוץ",
     "help": "סוג הערוץ",
     "values": "APP / SMS / HOTLINE / RADIO / MESSAGING_GROUP / COMMUNITY_TEAM",
     "options": [
      "APP",
      "SMS",
      "HOTLINE",
      "RADIO",
      "MESSAGING_GROUP",
      "COMMUNITY_TEAM"
     ]
    },
    {
     "name": "two_way",
     "type": "boolean",
     "req": "required",
     "label": "האם התושב יכול לענות ולשאול",
     "help": "האם התושב יכול לענות ולשאול",
     "values": "true / false"
    },
    {
     "name": "languages",
     "type": "list",
     "req": "required",
     "label": "שפות",
     "help": "שפות",
     "values": "he / ar / en / ru / am",
     "options": [
      "he",
      "ar",
      "en",
      "ru",
      "am"
     ]
    },
    {
     "name": "includes_operational_instructions",
     "type": "boolean",
     "req": "required",
     "label": "ההודעות בצפון (16.10.23) לא כללו הנחיות מעשיות",
     "help": "🆕 ההודעות בצפון (16.10.23) לא כללו הנחיות מעשיות",
     "values": "true / false",
     "badge": "new"
    }
   ],
   "createRequired": [
    "channel_type",
    "two_way",
    "languages",
    "includes_operational_instructions"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "SERVES"
   ],
   "editors": "דוברות רח\"ל / הרשות",
   "ai": "NONE",
   "key": "node_id"
  },
  "ControlCenter": {
   "label": "ControlCenter",
   "he": "מטה שליטה",
   "status": "new",
   "layer": 3,
   "idPattern": "HQ-nnn",
   "idRegex": "^HQ\\-\\d{3}$",
   "desc": "בין 7.10 ל-30.10.23 נפתחו חמישה מוקדים, ולמפונים לא הייתה כתובת אחת.",
   "notes": [
    "הגוף המוביל נקבע ב-LED_BY, והנוהל ב-GOVERNED_BY אל Procedure."
   ],
   "fields": [
    {
     "name": "hq_level",
     "type": "enum",
     "req": "required",
     "label": "רמה",
     "help": "רמה",
     "values": "NATIONAL / REGIONAL / LOCAL",
     "options": [
      "NATIONAL",
      "REGIONAL",
      "LOCAL"
     ]
    },
    {
     "name": "single_point_of_contact",
     "type": "boolean",
     "req": "required",
     "label": "האם זו הכתובת האחת של המפונים",
     "help": "האם זו הכתובת האחת של המפונים",
     "values": "true / false"
    },
    {
     "name": "activation_hours",
     "type": "number",
     "req": "optional",
     "label": "זמן הפעלה מההחלטה",
     "help": "זמן הפעלה מההחלטה",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "hq_level",
    "single_point_of_contact"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "LED_BY",
    "GOVERNED_BY"
   ],
   "editors": "רח\"ל",
   "ai": "NONE",
   "key": "node_id"
  },
  "Source": {
   "label": "Source",
   "he": "מקור",
   "status": "model",
   "layer": 4,
   "idPattern": "SRC-nnn",
   "idRegex": "^SRC\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "source_type",
     "type": "enum",
     "req": "required",
     "label": "סוג המקור",
     "help": "סוג המקור",
     "values": "LAW / GOV_DECISION / PLAN / AUDIT_REPORT / RESEARCH / EXERCISE_REPORT / SYSTEM_LOG / TESTIMONY / MEDIA",
     "options": [
      "LAW",
      "GOV_DECISION",
      "PLAN",
      "AUDIT_REPORT",
      "RESEARCH",
      "EXERCISE_REPORT",
      "SYSTEM_LOG",
      "TESTIMONY",
      "MEDIA"
     ]
    },
    {
     "name": "issuer",
     "type": "string",
     "req": "required",
     "label": "מי פרסם",
     "help": "מי פרסם",
     "values": "קוד ORG או טקסט"
    },
    {
     "name": "published_at",
     "type": "date",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "locator",
     "type": "string",
     "req": "required",
     "label": "איפה למצוא",
     "help": "איפה למצוא",
     "values": "קישור, מזהה קובץ ועמוד"
    },
    {
     "name": "source_rank",
     "type": "integer",
     "req": "required",
     "label": "דרגת המקור בהיררכיה",
     "help": "דרגת המקור בהיררכיה",
     "values": "1 נתון מדוד · 2 בדיקה או תרגיל מתועד · 3 דוח או עדות · 4 הנחה או הצהרה"
    },
    {
     "name": "content_hash",
     "type": "string",
     "req": "system",
     "label": "טביעת התוכן",
     "help": "טביעת התוכן. מזהה שינוי או כפילות, ומוכיחה שהמקור לא שונה. 🆕",
     "values": "SHA-256",
     "badge": "new"
    }
   ],
   "createRequired": [
    "source_type",
    "issuer",
    "published_at",
    "locator",
    "source_rank"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [],
   "editors": "כל עורך",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Evidence": {
   "label": "Evidence",
   "he": "ראיה",
   "status": "model",
   "layer": 4,
   "idPattern": "EV-nnn",
   "idRegex": "^EV\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "evidence_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הראיה",
     "help": "סוג הראיה",
     "values": "MEASUREMENT / EXERCISE_RESULT / INSPECTION / DOCUMENT / TESTIMONY / DECLARATION",
     "options": [
      "MEASUREMENT",
      "EXERCISE_RESULT",
      "INSPECTION",
      "DOCUMENT",
      "TESTIMONY",
      "DECLARATION"
     ]
    },
    {
     "name": "observed_at",
     "type": "datetime",
     "req": "required",
     "label": "מתי נצפתה",
     "help": "מתי נצפתה",
     "values": "ISO 8601"
    },
    {
     "name": "method",
     "type": "string",
     "req": "required",
     "label": "איך נאספה",
     "help": "איך נאספה",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "test_conditions",
     "type": "string",
     "req": "optional",
     "label": "באילו תנאים נבדקה",
     "help": "באילו תנאים נבדקה. בסיס לבדיקת התאמת התנאים",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "reliability",
     "type": "enum",
     "req": "required",
     "label": "פרופיל האיכות",
     "help": "פרופיל האיכות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "freshness",
     "type": "enum",
     "req": "required",
     "label": "פרופיל האיכות",
     "help": "פרופיל האיכות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "condition_match",
     "type": "enum",
     "req": "required",
     "label": "פרופיל האיכות",
     "help": "פרופיל האיכות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "relevance",
     "type": "enum",
     "req": "required",
     "label": "פרופיל האיכות",
     "help": "פרופיל האיכות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "consistency",
     "type": "enum",
     "req": "required",
     "label": "פרופיל האיכות",
     "help": "פרופיל האיכות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "independence",
     "type": "enum",
     "req": "required",
     "label": "פרופיל האיכות",
     "help": "פרופיל האיכות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "traceability",
     "type": "enum",
     "req": "required",
     "label": "פרופיל האיכות",
     "help": "פרופיל האיכות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "coverage",
     "type": "enum",
     "req": "required",
     "label": "כמה מהטענה הראיה מכסה",
     "help": "כמה מהטענה הראיה מכסה",
     "values": "FULL / PARTIAL / NONE",
     "options": [
      "FULL",
      "PARTIAL",
      "NONE"
     ]
    },
    {
     "name": "overall_confidence",
     "type": "enum",
     "req": "computed",
     "label": "כלל החוליה החלשה: לא גבוה מהמימד החלש ביותר",
     "help": "כלל החוליה החלשה: לא גבוה מהמימד החלש ביותר",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "verification_status",
     "type": "enum",
     "req": "required",
     "label": "מעמד",
     "help": "מעמד",
     "values": "VERIFIED / UNVERIFIED / EXPIRED / REQUIRES_REVERIFICATION",
     "options": [
      "VERIFIED",
      "UNVERIFIED",
      "EXPIRED",
      "REQUIRES_REVERIFICATION"
     ]
    },
    {
     "name": "content_hash",
     "type": "string",
     "req": "system",
     "label": "טביעת התוכן של הראיה",
     "help": "טביעת התוכן של הראיה. מוכיחה שהראיה לא שונתה אחרי שנרשמה. 🆕",
     "values": "SHA-256",
     "badge": "new"
    },
    {
     "name": "reverify_by",
     "type": "date",
     "req": "optional",
     "label": "מועד אימות חוזר",
     "help": "מועד אימות חוזר",
     "values": "ISO 8601"
    }
   ],
   "createRequired": [
    "evidence_type",
    "observed_at",
    "method",
    "reliability",
    "freshness",
    "condition_match",
    "relevance",
    "consistency",
    "independence",
    "traceability",
    "coverage",
    "verification_status"
   ],
   "locked": [
    "observed_at",
    "overall_confidence"
   ],
   "relPickers": [
    "SUPPORTS",
    "CONTRADICTS",
    "DERIVED_FROM"
   ],
   "editors": "מאמת הראיות",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Claim": {
   "label": "Claim",
   "he": "טענה",
   "status": "model",
   "layer": 4,
   "idPattern": "CL-nnn",
   "idRegex": "^CL\\-\\d{3}$",
   "desc": "",
   "notes": [
    "מי שהצהיר נקבע ב-DECLARED_BY אל Organization. טענה בלי ראיה תומכת נשארת UNKNOWN."
   ],
   "fields": [
    {
     "name": "claim_type",
     "type": "enum",
     "req": "required",
     "label": "טענת מוכנות או טענת מצב",
     "help": "טענת מוכנות או טענת מצב",
     "values": "READINESS / STATE",
     "options": [
      "READINESS",
      "STATE"
     ]
    },
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "הטענה, למשל \"כל רשות מוכנה לקלוט 4% מתושביה\"",
     "help": "הטענה, למשל \"כל רשות מוכנה לקלוט 4% מתושביה\"",
     "values": "משפט",
     "long": true
    },
    {
     "name": "claim_state",
     "type": "enum",
     "req": "required",
     "label": "מעמד הטענה לפי הראיות",
     "help": "מעמד הטענה לפי הראיות",
     "values": "SUPPORTED / UNCERTAIN / UNKNOWN / CONFLICTING / REFUTED",
     "options": [
      "SUPPORTED",
      "UNCERTAIN",
      "UNKNOWN",
      "CONFLICTING",
      "REFUTED"
     ]
    },
    {
     "name": "period",
     "type": "string",
     "req": "required",
     "label": "לאיזו תקופה הטענה מתייחסת",
     "help": "לאיזו תקופה הטענה מתייחסת",
     "values": "טווח תאריכים"
    }
   ],
   "createRequired": [
    "claim_type",
    "statement",
    "claim_state",
    "period"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "ABOUT",
    "DECLARED_BY"
   ],
   "editors": "כל עורך",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Exercise": {
   "label": "Exercise",
   "he": "תרגיל",
   "status": "new",
   "layer": 4,
   "idPattern": "EXR-<שנה>-<nn>",
   "idRegex": "^EXR\\-\\d{4}\\-\\d{2}$",
   "desc": "התרגיל הוא המקור העיקרי של ראיות מדרגה 2. לפי דוח המבקר, 4 מ-5 רשויות הדרום לא תרגלו פינוי מחוץ לתחומן.",
   "notes": [],
   "fields": [
    {
     "name": "exercise_type",
     "type": "enum",
     "req": "required",
     "label": "סוג",
     "help": "סוג",
     "values": "TABLETOP / FIELD / FULL_SCALE / SYSTEM_TEST",
     "options": [
      "TABLETOP",
      "FIELD",
      "FULL_SCALE",
      "SYSTEM_TEST"
     ]
    },
    {
     "name": "held_at",
     "type": "date",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "outside_authority",
     "type": "boolean",
     "req": "required",
     "label": "האם תורגל פינוי מחוץ לרשות",
     "help": "האם תורגל פינוי מחוץ לרשות",
     "values": "true / false"
    },
    {
     "name": "decision_makers_participated",
     "type": "boolean",
     "req": "required",
     "label": "האם השתתפו מקבלי ההחלטות (שרים, ראשי רשויות)",
     "help": "האם השתתפו מקבלי ההחלטות (שרים, ראשי רשויות)",
     "values": "true / false"
    },
    {
     "name": "findings_count",
     "type": "integer",
     "req": "required",
     "label": "מספר הממצאים",
     "help": "מספר הממצאים",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "follow_up_tracked",
     "type": "boolean",
     "req": "required",
     "label": "האם יש מעקב תיקונים",
     "help": "האם יש מעקב תיקונים. רח\"ל מפיקה סיכומים בלי מעקב",
     "values": "true / false"
    }
   ],
   "createRequired": [
    "exercise_type",
    "held_at",
    "outside_authority",
    "decision_makers_participated",
    "follow_up_tracked"
   ],
   "locked": [
    "held_at"
   ],
   "relPickers": [
    "EXERCISED",
    "PRODUCED_EVIDENCE",
    "REVIEWED_BY"
   ],
   "editors": "מוביל התרגיל",
   "ai": "NONE",
   "key": "node_id"
  },
  "ReadinessAssessment": {
   "label": "ReadinessAssessment",
   "he": "הערכת מוכנות",
   "status": "model",
   "layer": 5,
   "idPattern": "RA-nnn",
   "idRegex": "^RA\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "assessed_at",
     "type": "datetime",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "comparison_result",
     "type": "enum",
     "req": "required",
     "label": "תוצאת ההשוואה",
     "help": "תוצאת ההשוואה",
     "values": "MATCH / GAP / UNKNOWN / CONFLICT / NOT_COMPARABLE",
     "options": [
      "MATCH",
      "GAP",
      "UNKNOWN",
      "CONFLICT",
      "NOT_COMPARABLE"
     ]
    },
    {
     "name": "readiness_level",
     "type": "enum",
     "req": "required",
     "label": "רמת המוכנות שהוכחה",
     "help": "רמת המוכנות שהוכחה",
     "values": "DECLARED / MEASURED / DEMONSTRATED / VERIFIED",
     "options": [
      "DECLARED",
      "MEASURED",
      "DEMONSTRATED",
      "VERIFIED"
     ]
    },
    {
     "name": "dimensions",
     "type": "json",
     "req": "required",
     "label": "ששת ממדי המוכנות",
     "help": "ששת ממדי המוכנות",
     "values": "זמינות, יכולת, ידע והסמכה, ביצוע מוכח, אמינות, עמידות בתנאי קיצון: HIGH / MEDIUM / LOW / UNKNOWN לכל ממד"
    },
    {
     "name": "readiness_margin",
     "type": "string",
     "req": "optional",
     "label": "כמה מרווח יש עד נקודת השבירה",
     "help": "כמה מרווח יש עד נקודת השבירה",
     "values": "טקסט או מספר עם יחידה"
    },
    {
     "name": "requirement_version",
     "type": "string",
     "req": "system",
     "label": "גרסת הדרישה שהייתה בתוקף",
     "help": "גרסת הדרישה שהייתה בתוקף",
     "values": "major.minor"
    }
   ],
   "createRequired": [
    "assessed_at",
    "comparison_result",
    "readiness_level",
    "dimensions"
   ],
   "locked": [
    "assessed_at",
    "requirement_version"
   ],
   "relPickers": [
    "ASSESSES",
    "USED_EVIDENCE",
    "REVEALS"
   ],
   "editors": "מעריך (רכיב 4 מציע)",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Gap": {
   "label": "Gap",
   "he": "פער",
   "status": "model",
   "layer": 5,
   "idPattern": "GAP-nnn",
   "idRegex": "^GAP\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "gap_kind",
     "type": "enum",
     "req": "required",
     "label": "פער מוכנות או פער ראיות",
     "help": "פער מוכנות או פער ראיות",
     "values": "READINESS / EVIDENCE",
     "options": [
      "READINESS",
      "EVIDENCE"
     ]
    },
    {
     "name": "gap_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הפער",
     "help": "סוג הפער",
     "values": "MISSING / STALE / CONDITION_MISMATCH / PARTIAL / CONTRADICTORY / SPOF / CAPACITY_SHORTFALL",
     "options": [
      "MISSING",
      "STALE",
      "CONDITION_MISMATCH",
      "PARTIAL",
      "CONTRADICTORY",
      "SPOF",
      "CAPACITY_SHORTFALL"
     ]
    },
    {
     "name": "magnitude",
     "type": "string",
     "req": "optional",
     "label": "גודל הפער, למשל \"300,000 נדרש מול 45,000 מתוכנן\"",
     "help": "גודל הפער, למשל \"300,000 נדרש מול 45,000 מתוכנן\"",
     "values": "מספר עם יחידה או טקסט"
    },
    {
     "name": "severity",
     "type": "enum",
     "req": "required",
     "label": "חומרה",
     "help": "חומרה",
     "values": "CRITICAL / HIGH / MEDIUM / LOW",
     "options": [
      "CRITICAL",
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "gap_status",
     "type": "enum",
     "req": "required",
     "label": "מחזור החיים",
     "help": "מחזור החיים. נסגר רק אחרי אימות",
     "values": "IDENTIFIED / DECIDED / ASSIGNED / FIXED_PENDING_VERIFICATION / VERIFIED / CLOSED / REOPENED",
     "options": [
      "IDENTIFIED",
      "DECIDED",
      "ASSIGNED",
      "FIXED_PENDING_VERIFICATION",
      "VERIFIED",
      "CLOSED",
      "REOPENED"
     ]
    }
   ],
   "createRequired": [
    "gap_kind",
    "gap_type",
    "severity",
    "gap_status"
   ],
   "locked": [
    "node_id",
    "gap_kind"
   ],
   "relPickers": [
    "AFFECTS",
    "PART_OF_CHAIN",
    "OWNED_BY"
   ],
   "editors": "מעריך / בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "WeakSignal": {
   "label": "WeakSignal",
   "he": "אות חלש",
   "status": "model",
   "layer": 6,
   "idPattern": "SIG-nnn",
   "idRegex": "^SIG\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "indicator",
     "type": "string",
     "req": "required",
     "label": "מה נמדד, למשל \"חודשים מאז עדכון התוכנית\"",
     "help": "מה נמדד, למשל \"חודשים מאז עדכון התוכנית\"",
     "values": "קוד מקטלוג המדדים"
    },
    {
     "name": "baseline",
     "type": "string",
     "req": "required",
     "label": "קו הבסיס",
     "help": "קו הבסיס",
     "values": "ערך"
    },
    {
     "name": "current_value",
     "type": "string",
     "req": "required",
     "label": "הערך הנוכחי",
     "help": "הערך הנוכחי",
     "values": "ערך"
    },
    {
     "name": "window_days",
     "type": "integer",
     "req": "required",
     "label": "חלון הזמן לבדיקה",
     "help": "חלון הזמן לבדיקה",
     "values": "≥ 1",
     "min": 1
    }
   ],
   "createRequired": [
    "indicator",
    "baseline",
    "current_value",
    "window_days"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "SIGNALS",
    "OBSERVED_ON"
   ],
   "editors": "רכיב 6 / אנליסט",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "EarlyWarning": {
   "label": "EarlyWarning",
   "he": "התרעה מוקדמת",
   "status": "model",
   "layer": 6,
   "idPattern": "EW-nn",
   "idRegex": "^EW\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "level",
     "type": "enum",
     "req": "required",
     "label": "רמת ההתרעה",
     "help": "רמת ההתרעה",
     "values": "OBSERVE / WATCH / WARNING / CRITICAL_WARNING",
     "options": [
      "OBSERVE",
      "WATCH",
      "WARNING",
      "CRITICAL_WARNING"
     ]
    },
    {
     "name": "raised_at",
     "type": "datetime",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "acknowledged_at",
     "type": "datetime",
     "req": "optional",
     "label": "מתי נמען אישר קבלה",
     "help": "מתי נמען אישר קבלה",
     "values": "ISO 8601"
    },
    {
     "name": "decision_recorded",
     "type": "boolean",
     "req": "required",
     "label": "האם נרשמה החלטה בעקבות ההתרעה",
     "help": "האם נרשמה החלטה בעקבות ההתרעה. המלצת המבקר מ-2020 על פינוי ערים לא קיבלה החלטה",
     "values": "true / false"
    }
   ],
   "createRequired": [
    "level",
    "raised_at",
    "decision_recorded"
   ],
   "locked": [
    "raised_at"
   ],
   "relPickers": [
    "ESCALATES_TO"
   ],
   "editors": "רכיב 6; מקבל: נמען",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Risk": {
   "label": "Risk",
   "he": "סיכון",
   "status": "model",
   "layer": 6,
   "idPattern": "RSK-nn",
   "idRegex": "^RSK\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "הסיכון",
     "help": "הסיכון",
     "values": "משפט",
     "long": true
    },
    {
     "name": "mission_exposure",
     "type": "string",
     "req": "required",
     "label": "איזו משימה קריטית תיפגע ובאיזה אופן",
     "help": "איזו משימה קריטית תיפגע ובאיזה אופן",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "impact",
     "type": "enum",
     "req": "required",
     "label": "השפעה, ועל מה מבוססת הסבירות",
     "help": "השפעה, ועל מה מבוססת הסבירות",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "likelihood_basis",
     "type": "enum",
     "req": "required",
     "label": "השפעה, ועל מה מבוססת הסבירות",
     "help": "השפעה, ועל מה מבוססת הסבירות",
     "values": "RULE / HISTORICAL_DATA / EXPERT",
     "options": [
      "RULE",
      "HISTORICAL_DATA",
      "EXPERT"
     ]
    },
    {
     "name": "trend",
     "type": "enum",
     "req": "required",
     "label": "מגמה",
     "help": "מגמה",
     "values": "RISING / STABLE / FALLING",
     "options": [
      "RISING",
      "STABLE",
      "FALLING"
     ]
    },
    {
     "name": "risk_status",
     "type": "enum",
     "req": "required",
     "label": "מצב",
     "help": "מצב",
     "values": "OPEN / MITIGATING / ACCEPTED / CLOSED",
     "options": [
      "OPEN",
      "MITIGATING",
      "ACCEPTED",
      "CLOSED"
     ]
    }
   ],
   "createRequired": [
    "statement",
    "mission_exposure",
    "impact",
    "likelihood_basis",
    "trend",
    "risk_status"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "AFFECTS",
    "OWNED_BY",
    "PART_OF_CHAIN"
   ],
   "editors": "בעל הסיכון",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "FailureChain": {
   "label": "FailureChain",
   "he": "שרשרת כשל",
   "status": "model",
   "layer": 6,
   "idPattern": "FC-nn",
   "idRegex": "^FC\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "links",
     "type": "json",
     "req": "required",
     "label": "שרשרת הכשל ומעמד כל חוליה",
     "help": "שרשרת הכשל ומעמד כל חוליה",
     "values": "חוליות מסודרות: link_type (חולשה, גורם מפעיל, כשל, טעות או החלטה, הסלמה, כשל מחסום, תוצאה), text, basis (EVIDENCE / HYPOTHESIS)"
    },
    {
     "name": "breakable_at",
     "type": "integer",
     "req": "optional",
     "label": "נקודת המינוף לשבירת השרשרת",
     "help": "נקודת המינוף לשבירת השרשרת",
     "values": "מספר חוליה"
    }
   ],
   "createRequired": [
    "links"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "PART_OF_CHAIN"
   ],
   "editors": "אנליסט",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Assumption": {
   "label": "Assumption",
   "he": "הנחה",
   "status": "model",
   "layer": 7,
   "idPattern": "ASM-nn",
   "idRegex": "^ASM\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "ההנחה, למשל \"הפינוי יימשך עד 14 יום\"",
     "help": "ההנחה, למשל \"הפינוי יימשך עד 14 יום\"",
     "values": "משפט",
     "long": true
    },
    {
     "name": "basis",
     "type": "string",
     "req": "required",
     "label": "על מה היא מבוססת",
     "help": "על מה היא מבוססת",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "assumption_status",
     "type": "enum",
     "req": "required",
     "label": "מעמד",
     "help": "מעמד",
     "values": "OPEN / CONFIRMED / REFUTED",
     "options": [
      "OPEN",
      "CONFIRMED",
      "REFUTED"
     ]
    },
    {
     "name": "criticality",
     "type": "enum",
     "req": "required",
     "label": "מה קורה אם היא שגויה",
     "help": "מה קורה אם היא שגויה",
     "values": "CRITICAL / HIGH / MEDIUM / LOW",
     "options": [
      "CRITICAL",
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    }
   ],
   "createRequired": [
    "statement",
    "basis",
    "assumption_status",
    "criticality"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "RESTS_ON"
   ],
   "editors": "בעל המשימה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "SimulationScenario": {
   "label": "SimulationScenario",
   "he": "תרחיש סימולציה",
   "status": "model",
   "layer": 7,
   "idPattern": "SCN-nn",
   "idRegex": "^SCN\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "delta",
     "type": "string",
     "req": "required",
     "label": "מה משתנה לעומת תרחיש הבסיס (ΔS)",
     "help": "מה משתנה לעומת תרחיש הבסיס (ΔS)",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "parameters",
     "type": "json",
     "req": "optional",
     "label": "פרמטרים מספריים",
     "help": "פרמטרים מספריים",
     "values": "מפתח-ערך"
    },
    {
     "name": "outcome",
     "type": "enum",
     "req": "required",
     "label": "תוצאה",
     "help": "תוצאה",
     "values": "HOLDS / DEGRADED / COLLAPSE",
     "options": [
      "HOLDS",
      "DEGRADED",
      "COLLAPSE"
     ]
    },
    {
     "name": "result_basis",
     "type": "enum",
     "req": "required",
     "label": "על מה מבוססת התוצאה",
     "help": "על מה מבוססת התוצאה",
     "values": "ESTIMATED / SIMULATED / DEMONSTRATED / VERIFIED",
     "options": [
      "ESTIMATED",
      "SIMULATED",
      "DEMONSTRATED",
      "VERIFIED"
     ]
    }
   ],
   "createRequired": [
    "delta",
    "outcome",
    "result_basis"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "TESTS",
    "FINDS"
   ],
   "editors": "צוות סימולציה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "BreakingPoint": {
   "label": "BreakingPoint",
   "he": "נקודת שבירה",
   "status": "model",
   "layer": 7,
   "idPattern": "BP-nn",
   "idRegex": "^BP\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "parameter",
     "type": "string",
     "req": "required",
     "label": "מה נשבר, למשל מספר המפונים שהרשות קולטת",
     "help": "מה נשבר, למשל מספר המפונים שהרשות קולטת",
     "values": "טקסט"
    },
    {
     "name": "value",
     "type": "number",
     "req": "optional",
     "label": "הערך שבו היכולת נשברת",
     "help": "הערך שבו היכולת נשברת",
     "values": "מספר ויחידה"
    },
    {
     "name": "unit",
     "type": "string",
     "req": "optional",
     "label": "הערך שבו היכולת נשברת",
     "help": "הערך שבו היכולת נשברת",
     "values": "מספר ויחידה"
    },
    {
     "name": "basis",
     "type": "enum",
     "req": "required",
     "label": "מעמד הערך",
     "help": "מעמד הערך",
     "values": "ESTIMATED / SIMULATED / DEMONSTRATED / VERIFIED",
     "options": [
      "ESTIMATED",
      "SIMULATED",
      "DEMONSTRATED",
      "VERIFIED"
     ]
    }
   ],
   "createRequired": [
    "parameter",
    "basis"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "FINDS"
   ],
   "editors": "צוות סימולציה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "ChallengeRecord": {
   "label": "ChallengeRecord",
   "he": "רשומת אתגור",
   "status": "model",
   "layer": 7,
   "idPattern": "CHL-nn",
   "idRegex": "^CHL\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "dissent",
     "type": "string",
     "req": "required",
     "label": "ההסתייגות של העמית הביקורתי (רכיב 5) או של מומחה",
     "help": "ההסתייגות של העמית הביקורתי (רכיב 5) או של מומחה",
     "values": "טקסט עם מקור",
     "long": true
    },
    {
     "name": "response",
     "type": "string",
     "req": "optional",
     "label": "תשובת הבעלים",
     "help": "תשובת הבעלים",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "challenge_status",
     "type": "enum",
     "req": "required",
     "label": "מצב",
     "help": "מצב",
     "values": "OPEN / ACCEPTED / REJECTED_WITH_REASON",
     "options": [
      "OPEN",
      "ACCEPTED",
      "REJECTED_WITH_REASON"
     ]
    }
   ],
   "createRequired": [
    "dissent",
    "challenge_status"
   ],
   "locked": [
    "node_id",
    "dissent"
   ],
   "relPickers": [
    "CHALLENGES"
   ],
   "editors": "רכיב 5 / מומחה; תשובה: הבעלים",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Recommendation": {
   "label": "Recommendation",
   "he": "המלצה",
   "status": "model",
   "layer": 8,
   "idPattern": "REC-nnn",
   "idRegex": "^REC\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "intervention_type",
     "type": "list",
     "req": "required",
     "label": "סוג ההתערבות",
     "help": "סוג ההתערבות",
     "values": "PREVENT / DETECT / MITIGATE / BLOCK / SUBSTITUTE / BACKUP / ESCALATE / RECOVER",
     "options": [
      "PREVENT",
      "DETECT",
      "MITIGATE",
      "BLOCK",
      "SUBSTITUTE",
      "BACKUP",
      "ESCALATE",
      "RECOVER"
     ]
    },
    {
     "name": "recommended_action",
     "type": "string",
     "req": "required",
     "label": "מה לעשות",
     "help": "מה לעשות",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "alternatives",
     "type": "string",
     "req": "optional",
     "label": "חלופות ושיקולים",
     "help": "חלופות ושיקולים",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "expected_effect",
     "type": "string",
     "req": "required",
     "label": "ההשפעה הצפויה",
     "help": "ההשפעה הצפויה",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "urgency",
     "type": "enum",
     "req": "required",
     "label": "פרופיל התעדוף",
     "help": "פרופיל התעדוף",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "feasibility",
     "type": "enum",
     "req": "required",
     "label": "פרופיל התעדוף",
     "help": "פרופיל התעדוף",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "reversibility",
     "type": "enum",
     "req": "required",
     "label": "פרופיל התעדוף",
     "help": "פרופיל התעדוף",
     "values": "HIGH / MEDIUM / LOW",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    },
    {
     "name": "estimated_cost_nis",
     "type": "number",
     "req": "optional",
     "label": "עלות",
     "help": "עלות",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "residual_risk",
     "type": "string",
     "req": "required",
     "label": "מה נשאר אחרי הביצוע",
     "help": "מה נשאר אחרי הביצוע",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "verification_method",
     "type": "string",
     "req": "required",
     "label": "איך יוכח שהפער נסגר",
     "help": "איך יוכח שהפער נסגר. בלעדיו ההמלצה נחסמת",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "recommendation_status",
     "type": "enum",
     "req": "required",
     "label": "מצב",
     "help": "מצב",
     "values": "CANDIDATE / RECOMMENDED / REJECTED / SUPERSEDED",
     "options": [
      "CANDIDATE",
      "RECOMMENDED",
      "REJECTED",
      "SUPERSEDED"
     ]
    }
   ],
   "createRequired": [
    "intervention_type",
    "recommended_action",
    "expected_effect",
    "residual_risk",
    "verification_method",
    "recommendation_status"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "ADDRESSES"
   ],
   "editors": "רכיב 9 / יועץ",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Decision": {
   "label": "Decision",
   "he": "החלטה",
   "status": "model",
   "layer": 8,
   "idPattern": "DEC-nnn",
   "idRegex": "^DEC\\-\\d{3}$",
   "desc": "",
   "notes": [
    "מי החליט נקבע ב-DECIDED_BY אל Role, ואזורי הפינוי ב-APPLIES_TO אל EvacuationZone או Community. אין החלטה היא לא \"אין פעולה\": היא נרשמת כ-DEFER עם מועד."
   ],
   "fields": [
    {
     "name": "decision_type",
     "type": "enum",
     "req": "required",
     "label": "סוג",
     "help": "סוג. 🆕 שני הערכים הראשונים",
     "values": "EVACUATION_ORDER / RETURN_ORDER / PLAN_APPROVAL / RECOMMENDATION_RESPONSE / RISK_ACCEPTANCE",
     "badge": "new",
     "options": [
      "EVACUATION_ORDER",
      "RETURN_ORDER",
      "PLAN_APPROVAL",
      "RECOMMENDATION_RESPONSE",
      "RISK_ACCEPTANCE"
     ]
    },
    {
     "name": "decision_option",
     "type": "enum",
     "req": "required",
     "label": "האפשרות שנבחרה",
     "help": "האפשרות שנבחרה",
     "values": "APPROVE / REJECT / MODIFY / DEFER / REQUEST_EVIDENCE / SELECT_ALTERNATIVE / ACCEPT_RISK / ESCALATE",
     "options": [
      "APPROVE",
      "REJECT",
      "MODIFY",
      "DEFER",
      "REQUEST_EVIDENCE",
      "SELECT_ALTERNATIVE",
      "ACCEPT_RISK",
      "ESCALATE"
     ]
    },
    {
     "name": "decided_at",
     "type": "datetime",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "timing",
     "type": "enum",
     "req": "required",
     "label": "מראש או בדיעבד",
     "help": "מראש או בדיעבד. 🆕",
     "values": "IN_ADVANCE / RETROACTIVE",
     "badge": "new",
     "options": [
      "IN_ADVANCE",
      "RETROACTIVE"
     ]
    },
    {
     "name": "rationale",
     "type": "string",
     "req": "required",
     "label": "נימוק",
     "help": "נימוק. חובת תיעוד",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "area_and_destination",
     "type": "string",
     "req": "conditional",
     "label": "הגוף המפנה, האזור, האופן והיעדים, כנדרש בהחלטה 4877",
     "help": "הגוף המפנה, האזור, האופן והיעדים, כנדרש בהחלטה 4877. 🆕",
     "values": "טקסט",
     "cond": "אם EVACUATION_ORDER",
     "badge": "new",
     "long": true
    }
   ],
   "createRequired": [
    "decision_type",
    "decision_option",
    "decided_at",
    "timing",
    "rationale"
   ],
   "lockAllAfterSave": true,
   "locked": [],
   "relPickers": [
    "DECIDED_BY",
    "RESPONDS_WITH",
    "APPLIES_TO",
    "AUTHORIZED_BY"
   ],
   "editors": "מקבל ההחלטה בלבד",
   "ai": "NONE",
   "key": "node_id"
  },
  "Authorization": {
   "label": "Authorization",
   "he": "הסמכה",
   "status": "model",
   "layer": 8,
   "idPattern": "AUT-nnn",
   "idRegex": "^AUT\\-\\d{3}$",
   "desc": "",
   "notes": [
    "הבסיס הסמכותי נקבע ב-BASED_ON אל LegalBasis."
   ],
   "fields": [
    {
     "name": "granted_at",
     "type": "datetime",
     "req": "required",
     "label": "מועד ההסמכה",
     "help": "מועד ההסמכה",
     "values": "ISO 8601"
    },
    {
     "name": "ratification_required",
     "type": "boolean",
     "req": "required",
     "label": "האם נדרש אשרור, למשל פינוי בסכנה מיידית שהורה מפקד בשטח",
     "help": "האם נדרש אשרור, למשל פינוי בסכנה מיידית שהורה מפקד בשטח",
     "values": "true / false"
    },
    {
     "name": "ratified_at",
     "type": "datetime",
     "req": "optional",
     "label": "מועד האשרור",
     "help": "מועד האשרור",
     "values": "ISO 8601"
    }
   ],
   "createRequired": [
    "granted_at",
    "ratification_required"
   ],
   "locked": [
    "granted_at"
   ],
   "relPickers": [
    "BASED_ON"
   ],
   "editors": "בעל הסמכות",
   "ai": "NONE",
   "key": "node_id"
  },
  "CorrectiveAction": {
   "label": "CorrectiveAction",
   "he": "פעולה מתקנת",
   "status": "model",
   "layer": 8,
   "idPattern": "CA-nnn",
   "idRegex": "^CA\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "action",
     "type": "string",
     "req": "required",
     "label": "הפעולה",
     "help": "הפעולה",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "due_date",
     "type": "date",
     "req": "required",
     "label": "מועד יעד",
     "help": "מועד יעד",
     "values": "ISO 8601"
    },
    {
     "name": "resources",
     "type": "string",
     "req": "optional",
     "label": "משאבים",
     "help": "משאבים",
     "values": "טקסט"
    },
    {
     "name": "closure_test",
     "type": "string",
     "req": "required",
     "label": "מבחן הסגירה, נקבע מראש",
     "help": "מבחן הסגירה, נקבע מראש",
     "values": "טקסט",
     "long": true
    },
    {
     "name": "action_status",
     "type": "enum",
     "req": "required",
     "label": "מחזור החיים",
     "help": "מחזור החיים",
     "values": "PROPOSED / DECIDED / AUTHORIZED / ASSIGNED / IN_PROGRESS / IMPLEMENTED / IN_VERIFICATION / VERIFIED / REOPENED",
     "options": [
      "PROPOSED",
      "DECIDED",
      "AUTHORIZED",
      "ASSIGNED",
      "IN_PROGRESS",
      "IMPLEMENTED",
      "IN_VERIFICATION",
      "VERIFIED",
      "REOPENED"
     ]
    }
   ],
   "createRequired": [
    "action",
    "due_date",
    "closure_test",
    "action_status"
   ],
   "locked": [
    "node_id",
    "closure_test"
   ],
   "relPickers": [
    "IMPLEMENTS",
    "ADDRESSES",
    "OWNED_BY"
   ],
   "editors": "בעל הפעולה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "EvidenceRequest": {
   "label": "EvidenceRequest",
   "he": "בקשת ראיות",
   "status": "model",
   "layer": 8,
   "idPattern": "ER-nn",
   "idRegex": "^ER\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "question",
     "type": "string",
     "req": "required",
     "label": "איזו ראיה חסרה",
     "help": "איזו ראיה חסרה",
     "values": "משפט"
    },
    {
     "name": "due_date",
     "type": "date",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "request_status",
     "type": "enum",
     "req": "required",
     "label": "מצב",
     "help": "מצב",
     "values": "OPEN / FULFILLED / UNAVAILABLE",
     "options": [
      "OPEN",
      "FULFILLED",
      "UNAVAILABLE"
     ]
    },
    {
     "name": "trigger",
     "type": "string",
     "req": "required",
     "label": "מה עורר את הבקשה",
     "help": "מה עורר את הבקשה. 🆕",
     "values": "קוד פער, הנחה או אות",
     "badge": "new"
    },
    {
     "name": "consequence_if_unanswered",
     "type": "string",
     "req": "required",
     "label": "מה נפגע במשימה אם אין תשובה",
     "help": "מה נפגע במשימה אם אין תשובה. 🆕",
     "values": "טקסט",
     "badge": "new"
    },
    {
     "name": "decisive_test",
     "type": "string",
     "req": "optional",
     "label": "הבדיקה שתכריע את השאלה",
     "help": "הבדיקה שתכריע את השאלה. 🆕",
     "values": "טקסט",
     "badge": "new"
    },
    {
     "name": "origin",
     "type": "enum",
     "req": "required",
     "label": "מי יצר את הבקשה, למשל כרטיס שאלה של רכיב 11",
     "help": "מי יצר את הבקשה, למשל כרטיס שאלה של רכיב 11. 🆕",
     "values": "HUMAN / C1–C11",
     "badge": "new",
     "options": [
      "HUMAN",
      "C1",
      "C2",
      "C3",
      "C4",
      "C5",
      "C6",
      "C7",
      "C8",
      "C9",
      "C10",
      "C11"
     ]
    }
   ],
   "createRequired": [
    "question",
    "due_date",
    "request_status",
    "trigger",
    "consequence_if_unanswered",
    "origin"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "REQUESTS",
    "ADDRESSED_TO",
    "OWNED_BY"
   ],
   "editors": "כל עורך",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Verification": {
   "label": "Verification",
   "he": "אימות",
   "status": "model",
   "layer": 9,
   "idPattern": "VER-nnn",
   "idRegex": "^VER\\-\\d{3}$",
   "desc": "",
   "notes": [
    "המאמת נקבע ב-VERIFIED_BY אל Role, וחייב להיות שונה מבעל הפעולה."
   ],
   "fields": [
    {
     "name": "verification_type",
     "type": "enum",
     "req": "required",
     "label": "מה נבדק",
     "help": "מה נבדק",
     "values": "IMPLEMENTATION / PERFORMANCE / CONDITION / SUSTAINMENT",
     "options": [
      "IMPLEMENTATION",
      "PERFORMANCE",
      "CONDITION",
      "SUSTAINMENT"
     ]
    },
    {
     "name": "outcome",
     "type": "enum",
     "req": "required",
     "label": "תוצאה",
     "help": "תוצאה. NOT_EFFECTIVE פותח מחדש את הפער",
     "values": "EFFECTIVE / PARTIALLY_EFFECTIVE / NOT_EFFECTIVE",
     "options": [
      "EFFECTIVE",
      "PARTIALLY_EFFECTIVE",
      "NOT_EFFECTIVE"
     ]
    },
    {
     "name": "verified_at",
     "type": "datetime",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    }
   ],
   "createRequired": [
    "verification_type",
    "outcome",
    "verified_at"
   ],
   "lockAllAfterSave": true,
   "locked": [],
   "relPickers": [
    "VERIFIES",
    "VERIFIED_BY"
   ],
   "editors": "מאמת שאינו בעל הפעולה",
   "ai": "NONE",
   "key": "node_id"
  },
  "Incident": {
   "label": "Incident",
   "he": "אירוע",
   "status": "model",
   "layer": 9,
   "idPattern": "INC-<שנה>-<nn>",
   "idRegex": "^INC\\-\\d{4}\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "started_at",
     "type": "datetime",
     "req": "required",
     "label": "משך האירוע, למשל פינוי 2023–2025",
     "help": "משך האירוע, למשל פינוי 2023–2025",
     "values": "ISO 8601"
    },
    {
     "name": "ended_at",
     "type": "datetime",
     "req": "optional",
     "label": "משך האירוע, למשל פינוי 2023–2025",
     "help": "משך האירוע, למשל פינוי 2023–2025",
     "values": "ISO 8601"
    },
    {
     "name": "peak_evacuees",
     "type": "integer",
     "req": "optional",
     "label": "שיא המפונים",
     "help": "שיא המפונים",
     "values": "≥ 0",
     "min": 0
    },
    {
     "name": "scenario_matched",
     "type": "string",
     "req": "optional",
     "label": "לאיזה תרחיש ייחוס האירוע דמה",
     "help": "לאיזה תרחיש ייחוס האירוע דמה. ריק = תרחיש שלא הוגדר",
     "values": "קוד SCR"
    }
   ],
   "createRequired": [
    "started_at"
   ],
   "locked": [
    "node_id",
    "started_at"
   ],
   "relPickers": [
    "REVIEWED_BY"
   ],
   "editors": "רח\"ל",
   "ai": "NONE",
   "key": "node_id"
  },
  "AfterActionReview": {
   "label": "AfterActionReview",
   "he": "תחקיר או ביקורת בדיעבד",
   "status": "model",
   "layer": 9,
   "idPattern": "AAR-nn",
   "idRegex": "^AAR\\-\\d{2}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "review_type",
     "type": "enum",
     "req": "required",
     "label": "סוג הביקורת",
     "help": "סוג הביקורת",
     "values": "INTERNAL_DEBRIEF / STATE_COMPTROLLER / COMMISSION / RESEARCH",
     "options": [
      "INTERNAL_DEBRIEF",
      "STATE_COMPTROLLER",
      "COMMISSION",
      "RESEARCH"
     ]
    },
    {
     "name": "published_at",
     "type": "date",
     "req": "required",
     "label": "מועד",
     "help": "מועד",
     "values": "ISO 8601"
    },
    {
     "name": "repeat_findings_count",
     "type": "integer",
     "req": "optional",
     "label": "ממצאים שחוזרים מביקורות קודמות, למשל מ-2007 ומ-2020",
     "help": "ממצאים שחוזרים מביקורות קודמות, למשל מ-2007 ומ-2020",
     "values": "≥ 0",
     "min": 0
    }
   ],
   "createRequired": [
    "review_type",
    "published_at"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "REVIEWED_BY",
    "PRODUCES",
    "DERIVED_FROM"
   ],
   "editors": "מנהל הלמידה",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Lesson": {
   "label": "Lesson",
   "he": "לקח",
   "status": "model",
   "layer": 9,
   "idPattern": "LSN-nnn",
   "idRegex": "^LSN\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "statement",
     "type": "string",
     "req": "required",
     "label": "הלקח",
     "help": "הלקח",
     "values": "משפט",
     "long": true
    },
    {
     "name": "learning_level",
     "type": "integer",
     "req": "required",
     "label": "רמת הלמידה",
     "help": "רמת הלמידה",
     "values": "1 זוהה · 2 שינוי בוצע · 3 שינוי אומת · 4 שיפור הודגם"
    },
    {
     "name": "approved_by",
     "type": "string",
     "req": "required",
     "label": "מי אישר",
     "help": "מי אישר. ה-AI מחלץ, אדם מאשר",
     "values": "קוד ROL"
    }
   ],
   "createRequired": [
    "statement",
    "learning_level",
    "approved_by"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "PRODUCES",
    "UPDATES"
   ],
   "editors": "מנהל הלמידה; אישור אנושי",
   "ai": "PROPOSE",
   "key": "node_id"
  },
  "Procedure": {
   "label": "Procedure",
   "he": "נוהל",
   "status": "model",
   "layer": 9,
   "idPattern": "PRC-nnn",
   "idRegex": "^PRC\\-\\d{3}$",
   "desc": "",
   "notes": [],
   "fields": [
    {
     "name": "procedure_type",
     "type": "enum",
     "req": "required",
     "label": "סוג",
     "help": "סוג. EMERGENCY_FILE = תיק חירום רשותי",
     "values": "SOP / CHECKLIST / PLAYBOOK / EMERGENCY_FILE",
     "options": [
      "SOP",
      "CHECKLIST",
      "PLAYBOOK",
      "EMERGENCY_FILE"
     ]
    },
    {
     "name": "issued_at",
     "type": "date",
     "req": "required",
     "label": "מועד הפצה",
     "help": "מועד הפצה. נוהל מטה \"ינאי\" יצא רק ב-4.11.23",
     "values": "ISO 8601"
    },
    {
     "name": "review_due",
     "type": "date",
     "req": "required",
     "label": "מועד עדכון הבא",
     "help": "מועד עדכון הבא",
     "values": "ISO 8601"
    }
   ],
   "createRequired": [
    "procedure_type",
    "issued_at",
    "review_due"
   ],
   "locked": [
    "node_id"
   ],
   "relPickers": [
    "GOVERNED_BY",
    "OWNED_BY"
   ],
   "editors": "בעל הנוהל",
   "ai": "PROPOSE",
   "key": "node_id"
  }
 },
 "relations": [
  {
   "type": "IS_REALIZED_BY",
   "from": [
    "OrganizationalPurpose"
   ],
   "to": [
    "Mission"
   ],
   "props": [],
   "meaning": "ללא שינוי"
  },
  {
   "type": "INSTANTIATED_FROM",
   "from": [
    "Mission"
   ],
   "to": [
    "MissionTemplate"
   ],
   "props": [
    {
     "name": "version"
    }
   ],
   "meaning": "ללא שינוי"
  },
  {
   "type": "SUB_MISSION_OF",
   "from": [
    "Mission"
   ],
   "to": [
    "Mission"
   ],
   "props": [
    {
     "name": "relation_type",
     "options": [
      "LOCAL_EXECUTION_LAYER"
     ]
    }
   ],
   "meaning": "🆕 נוסף REGIONAL_LAYER"
  },
  {
   "type": "HAS_OBJECTIVE",
   "from": [
    "Mission"
   ],
   "to": [
    "MissionObjective"
   ],
   "props": [
    {
     "name": "priority",
     "type": "number"
    }
   ],
   "meaning": "🆕 priority (1–n)"
  },
  {
   "type": "BELONGS_TO_OBJECTIVE",
   "from": [
    "CriticalTask"
   ],
   "to": [
    "MissionObjective"
   ],
   "props": [],
   "meaning": "ללא שינוי"
  },
  {
   "type": "HAS_CRITICAL_TASK",
   "from": [
    "Mission"
   ],
   "to": [
    "CriticalTask"
   ],
   "props": [
    {
     "name": "sequence",
     "type": "number"
    }
   ],
   "meaning": "🆕 sequence: סדר הביצוע"
  },
  {
   "type": "OPERATES_UNDER",
   "from": [
    "Mission"
   ],
   "to": [
    "MissionCondition"
   ],
   "props": [],
   "meaning": "ללא שינוי"
  },
  {
   "type": "CONSTRAINED_BY",
   "from": [
    "Mission"
   ],
   "to": [
    "MissionConstraint"
   ],
   "props": [],
   "meaning": "ללא שינוי"
  },
  {
   "type": "EVALUATED_BY",
   "from": [
    "Mission"
   ],
   "to": [
    "PerformanceCriterion"
   ],
   "props": [],
   "meaning": "קריטריון הביצוע שהמשימה נמדדת בו"
  },
  {
   "type": "HAS_FINDING",
   "from": [
    "*"
   ],
   "to": [
    "Finding"
   ],
   "props": [],
   "meaning": "ממצא על הצומת (מכל צומת אל Finding)"
  },
  {
   "type": "OWNED_BY",
   "from": [
    "*"
   ],
   "to": [
    "Role"
   ],
   "props": [
    {
     "name": "since",
     "type": "datetime"
    }
   ],
   "meaning": "הבעלים היחיד. מחליף את owner כמחרוזת"
  },
  {
   "type": "HOLDS_ROLE",
   "from": [
    "Role"
   ],
   "to": [
    "Organization"
   ],
   "props": [],
   "meaning": "לאיזה גוף שייך התפקיד"
  },
  {
   "type": "IN_PHASE",
   "from": [
    "CriticalTask"
   ],
   "to": [
    "EvacuationPhase"
   ],
   "props": [],
   "meaning": "באיזה שלב המשימה מתבצעת"
  },
  {
   "type": "COVERS_ZONE",
   "from": [
    "Mission"
   ],
   "to": [
    "EvacuationZone"
   ],
   "props": [],
   "meaning": "אזורי הפינוי שהתוכנית מכסה"
  },
  {
   "type": "IN_ZONE",
   "from": [
    "Community"
   ],
   "to": [
    "EvacuationZone"
   ],
   "props": [],
   "meaning": "שיוך יישוב לרצועה"
  },
  {
   "type": "HAS_GROUP",
   "from": [
    "Community"
   ],
   "to": [
    "PopulationGroup"
   ],
   "props": [],
   "meaning": "קבוצות האוכלוסייה ביישוב"
  },
  {
   "type": "BASED_ON",
   "from": [
    "Mission",
    "DecisionRule",
    "Authorization",
    "InformationSystem"
   ],
   "to": [
    "LegalBasis"
   ],
   "props": [
    {
     "name": "clause"
    }
   ],
   "meaning": "הבסיס הנורמטיבי, עד רמת הסעיף"
  },
  {
   "type": "APPROVED_THROUGH",
   "from": [
    "Mission"
   ],
   "to": [
    "PlanApproval"
   ],
   "props": [],
   "meaning": "חתימות התוכנית"
  },
  {
   "type": "SIGNED_BY",
   "from": [
    "PlanApproval"
   ],
   "to": [
    "Role"
   ],
   "props": [],
   "meaning": "מי חתם"
  },
  {
   "type": "RESPONDS_TO",
   "from": [
    "Mission"
   ],
   "to": [
    "ReferenceScenario"
   ],
   "props": [
    {
     "name": "coverage",
     "options": [
      "FULL",
      "PARTIAL",
      "NONE"
     ]
    }
   ],
   "meaning": "לאילו תרחישי ייחוס התוכנית עונה"
  },
  {
   "type": "SET_BY",
   "from": [
    "ReferenceScenario"
   ],
   "to": [
    "Organization"
   ],
   "props": [],
   "meaning": "מי קבע את התרחיש"
  },
  {
   "type": "REQUIRES_CAPABILITY",
   "from": [
    "CriticalTask"
   ],
   "to": [
    "Capability"
   ],
   "props": [],
   "meaning": "המשימה דורשת את היכולת"
  },
  {
   "type": "HAS_REQUIREMENT",
   "from": [
    "Capability"
   ],
   "to": [
    "ReadinessRequirement"
   ],
   "props": [],
   "meaning": "היכולת מתפרקת לדרישות"
  },
  {
   "type": "ACTIVE_UNDER",
   "from": [
    "ReadinessRequirement"
   ],
   "to": [
    "MissionCondition",
    "ReferenceScenario"
   ],
   "props": [],
   "meaning": "תנאי ההפעלה של הדרישה"
  },
  {
   "type": "HAS_COMPONENT",
   "from": [
    "ReadinessRequirement"
   ],
   "to": [
    "ReadinessComponent"
   ],
   "props": [],
   "meaning": "רכיבי המוכנות שהדרישה צריכה"
  },
  {
   "type": "GOVERNED_BY_RULE",
   "from": [
    "CriticalTask",
    "Mission"
   ],
   "to": [
    "DecisionRule"
   ],
   "props": [],
   "meaning": "כלל ההחלטה שחל"
  },
  {
   "type": "DECIDED_BY",
   "from": [
    "DecisionRule",
    "Decision"
   ],
   "to": [
    "Role"
   ],
   "props": [],
   "meaning": "מי מוסמך להחליט, ומי החליט בפועל"
  },
  {
   "type": "REALIZED_BY",
   "from": [
    "ReadinessComponent"
   ],
   "to": [
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement"
   ],
   "props": [
    {
     "name": "share",
     "type": "number"
    }
   ],
   "meaning": "הנכס שמממש את הרכיב, ואיזה חלק ממנו"
  },
  {
   "type": "DESCRIBES",
   "from": [
    "StateRecord"
   ],
   "to": [
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement",
    "PopulationSnapshot"
   ],
   "props": [],
   "meaning": "רשומת המצב מתארת את הנכס"
  },
  {
   "type": "ANCHORED_TO",
   "from": [
    "StateRecord"
   ],
   "to": [
    "ReadinessRequirement"
   ],
   "props": [],
   "meaning": "לאיזו דרישה המצב רלוונטי"
  },
  {
   "type": "ASSIGNED_TO",
   "from": [
    "ReceptionSite"
   ],
   "to": [
    "Community"
   ],
   "props": [
    {
     "name": "capacity_reserved",
     "type": "number"
    }
   ],
   "meaning": "שיבוץ מראש של יישוב לאתר"
  },
  {
   "type": "HOSTED_BY",
   "from": [
    "Community"
   ],
   "to": [
    "Organization"
   ],
   "props": [
    {
     "name": "planned_persons",
     "type": "number"
    }
   ],
   "meaning": "רשות קולטת. 🆕 מאפשר לבדוק את כלל 4%"
  },
  {
   "type": "LOCATED_IN",
   "from": [
    "ReceptionSite"
   ],
   "to": [
    "Organization"
   ],
   "props": [],
   "meaning": "הרשות שבה נמצא האתר"
  },
  {
   "type": "OPERATED_BY",
   "from": [
    "TransportResource",
    "InformationSystem"
   ],
   "to": [
    "Organization"
   ],
   "props": [],
   "meaning": "המפעיל"
  },
  {
   "type": "UNDER_AGREEMENT",
   "from": [
    "TransportResource",
    "ReceptionSite",
    "ServiceArrangement"
   ],
   "to": [
    "Agreement"
   ],
   "props": [],
   "meaning": "ההסכם שמבטיח את הנכס"
  },
  {
   "type": "PARTY_TO",
   "from": [
    "Organization"
   ],
   "to": [
    "Agreement"
   ],
   "props": [
    {
     "name": "role_in_agreement"
    }
   ],
   "meaning": "צד להסכם"
  },
  {
   "type": "FROM",
   "from": [
    "Route"
   ],
   "to": [
    "Community"
   ],
   "props": [],
   "meaning": "מוצא ויעד"
  },
  {
   "type": "TO",
   "from": [
    "Route"
   ],
   "to": [
    "ReceptionSite"
   ],
   "props": [],
   "meaning": "מוצא ויעד"
  },
  {
   "type": "SERVES",
   "from": [
    "ServiceArrangement",
    "CommunicationChannel"
   ],
   "to": [
    "PopulationGroup",
    "Community"
   ],
   "props": [],
   "meaning": "למי השירות או הערוץ מיועד"
  },
  {
   "type": "LED_BY",
   "from": [
    "ServiceArrangement",
    "ControlCenter"
   ],
   "to": [
    "Organization"
   ],
   "props": [],
   "meaning": "הגוף המוביל"
  },
  {
   "type": "APPROVED_BY",
   "from": [
    "BudgetSource"
   ],
   "to": [
    "Organization"
   ],
   "props": [],
   "meaning": "הגוף המאשר"
  },
  {
   "type": "FEEDS",
   "from": [
    "InformationSystem"
   ],
   "to": [
    "InformationSystem"
   ],
   "props": [
    {
     "name": "frequency"
    }
   ],
   "meaning": "זרימת מידע בין מערכות"
  },
  {
   "type": "OF_COMMUNITY",
   "from": [
    "PopulationSnapshot"
   ],
   "to": [
    "Community"
   ],
   "props": [],
   "meaning": "למי התמונה שייכת ומאיפה נלקחה"
  },
  {
   "type": "FROM_SYSTEM",
   "from": [
    "PopulationSnapshot"
   ],
   "to": [
    "InformationSystem"
   ],
   "props": [],
   "meaning": "למי התמונה שייכת ומאיפה נלקחה"
  },
  {
   "type": "GOVERNED_BY",
   "from": [
    "ControlCenter",
    "CriticalTask"
   ],
   "to": [
    "Procedure"
   ],
   "props": [],
   "meaning": "הנוהל שמנחה"
  },
  {
   "type": "DERIVED_FROM",
   "from": [
    "*"
   ],
   "to": [
    "Source"
   ],
   "props": [
    {
     "name": "locator"
    }
   ],
   "meaning": "ממה נגזר הכרטיס"
  },
  {
   "type": "SUPPORTS",
   "from": [
    "Evidence"
   ],
   "to": [
    "Claim"
   ],
   "props": [
    {
     "name": "weight",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    }
   ],
   "meaning": "הראיה תומכת בטענה או סותרת אותה"
  },
  {
   "type": "CONTRADICTS",
   "from": [
    "Evidence"
   ],
   "to": [
    "Claim"
   ],
   "props": [
    {
     "name": "weight",
     "options": [
      "HIGH",
      "MEDIUM",
      "LOW"
     ]
    }
   ],
   "meaning": "הראיה תומכת בטענה או סותרת אותה"
  },
  {
   "type": "EVIDENCED_BY",
   "from": [
    "ReadinessRequirement"
   ],
   "to": [
    "Evidence"
   ],
   "props": [],
   "meaning": "קשר נגזר, לא נשמר בגרף. מחושב מ-Evidence –SUPPORTS/CONTRADICTS→ Claim –ABOUT→ ReadinessRequirement. השם שבו D2 ו-D3 מתארים את הקישור. 🆕",
   "derived": true
  },
  {
   "type": "ABOUT",
   "from": [
    "Claim"
   ],
   "to": [
    "ReadinessRequirement",
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement"
   ],
   "props": [],
   "meaning": "על מה הטענה"
  },
  {
   "type": "DECLARED_BY",
   "from": [
    "Claim"
   ],
   "to": [
    "Organization"
   ],
   "props": [],
   "meaning": "מי הצהיר"
  },
  {
   "type": "PRODUCED_EVIDENCE",
   "from": [
    "Exercise"
   ],
   "to": [
    "Evidence"
   ],
   "props": [],
   "meaning": "תרגיל שהפיק ראיה"
  },
  {
   "type": "EXERCISED",
   "from": [
    "Exercise"
   ],
   "to": [
    "Mission",
    "CriticalTask",
    "ReferenceScenario"
   ],
   "props": [],
   "meaning": "מה תורגל"
  },
  {
   "type": "ASSESSES",
   "from": [
    "ReadinessAssessment"
   ],
   "to": [
    "ReadinessRequirement"
   ],
   "props": [],
   "meaning": "מה הוערך"
  },
  {
   "type": "USED_EVIDENCE",
   "from": [
    "ReadinessAssessment"
   ],
   "to": [
    "Evidence"
   ],
   "props": [],
   "meaning": "על אילו ראיות ההערכה נשענת"
  },
  {
   "type": "REVEALS",
   "from": [
    "ReadinessAssessment"
   ],
   "to": [
    "Gap"
   ],
   "props": [],
   "meaning": "הפער שנמצא"
  },
  {
   "type": "AFFECTS",
   "from": [
    "Gap",
    "Risk"
   ],
   "to": [
    "CriticalTask",
    "Mission"
   ],
   "props": [],
   "meaning": "המשימה שנפגעת"
  },
  {
   "type": "DEPENDS_ON",
   "from": [
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement",
    "ReadinessComponent"
   ],
   "to": [
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement",
    "ReadinessComponent"
   ],
   "props": [
    {
     "name": "dependency_type",
     "options": [
      "PHYSICAL",
      "INFORMATIONAL",
      "ORGANIZATIONAL",
      "CONTRACTUAL",
      "BUDGETARY",
      "LEGAL",
      "HUMAN"
     ]
    },
    {
     "name": "activation_condition"
    },
    {
     "name": "time_to_impact_hours",
     "type": "number"
    },
    {
     "name": "backup_exists",
     "type": "boolean"
    }
   ],
   "meaning": "תלות בין נכסים. כאן מזוהה נקודת כשל יחידה"
  },
  {
   "type": "BACKED_UP_BY",
   "from": [
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement",
    "ReadinessComponent"
   ],
   "to": [
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement",
    "ReadinessComponent"
   ],
   "props": [
    {
     "name": "activation_condition"
    },
    {
     "name": "time_to_activate_hours",
     "type": "number"
    },
    {
     "name": "verified",
     "type": "boolean"
    }
   ],
   "meaning": "הנכס או הרכיב החלופי שמגבה אותו. גיבוי שתלוי באותו ספק, הסכם או ציר כמו הנכס עצמו הוא גיבוי מדומה. 🆕"
  },
  {
   "type": "SIGNALS",
   "from": [
    "WeakSignal"
   ],
   "to": [
    "Risk",
    "EarlyWarning"
   ],
   "props": [],
   "meaning": "האות מצביע על סיכון"
  },
  {
   "type": "OBSERVED_ON",
   "from": [
    "WeakSignal"
   ],
   "to": [
    "ReceptionSite",
    "TransportResource",
    "Route",
    "Agreement",
    "InformationSystem",
    "WorkforcePool",
    "BudgetSource",
    "CommunicationChannel",
    "ControlCenter",
    "ServiceArrangement",
    "ReadinessRequirement",
    "Organization"
   ],
   "props": [],
   "meaning": "על מה האות נמדד. 🆕"
  },
  {
   "type": "INVOLVES",
   "from": [
    "Gap",
    "Finding"
   ],
   "to": [
    "Evidence",
    "Claim"
   ],
   "props": [
    {
     "name": "role",
     "options": [
      "SIDE_A",
      "SIDE_B",
      "CONTEXT"
     ]
    }
   ],
   "meaning": "הראיות והטענות שבסתירה או בממצא. סתירה נרשמת כ-Gap מסוג CONTRADICTORY וכטענה במעמד CONFLICTING. 🆕"
  },
  {
   "type": "ESCALATES_TO",
   "from": [
    "EarlyWarning"
   ],
   "to": [
    "Role"
   ],
   "props": [],
   "meaning": "למי ההתרעה עולה"
  },
  {
   "type": "PART_OF_CHAIN",
   "from": [
    "Gap",
    "Risk",
    "Assumption"
   ],
   "to": [
    "FailureChain"
   ],
   "props": [
    {
     "name": "position",
     "type": "number"
    }
   ],
   "meaning": "מיקום החוליה בשרשרת"
  },
  {
   "type": "RESTS_ON",
   "from": [
    "Mission",
    "ReadinessRequirement"
   ],
   "to": [
    "Assumption"
   ],
   "props": [],
   "meaning": "הנחה שהתוכנית נשענת עליה"
  },
  {
   "type": "TESTS",
   "from": [
    "SimulationScenario"
   ],
   "to": [
    "Assumption",
    "Mission"
   ],
   "props": [],
   "meaning": "מה הסימולציה בודקת"
  },
  {
   "type": "FINDS",
   "from": [
    "SimulationScenario"
   ],
   "to": [
    "BreakingPoint"
   ],
   "props": [],
   "meaning": "נקודת השבירה שנמצאה"
  },
  {
   "type": "CHALLENGES",
   "from": [
    "ChallengeRecord"
   ],
   "to": [
    "*"
   ],
   "props": [],
   "meaning": "האתגור מופנה לכרטיס"
  },
  {
   "type": "ADDRESSES",
   "from": [
    "Recommendation",
    "CorrectiveAction"
   ],
   "to": [
    "Gap",
    "Risk"
   ],
   "props": [],
   "meaning": "הפער או הסיכון שהפעולה מטפלת בו"
  },
  {
   "type": "RESPONDS_WITH",
   "from": [
    "Decision"
   ],
   "to": [
    "Recommendation"
   ],
   "props": [],
   "meaning": "ההחלטה על ההמלצה"
  },
  {
   "type": "APPLIES_TO",
   "from": [
    "Decision"
   ],
   "to": [
    "EvacuationZone",
    "Community",
    "Mission"
   ],
   "props": [],
   "meaning": "על מה ההחלטה חלה"
  },
  {
   "type": "AUTHORIZED_BY",
   "from": [
    "Decision"
   ],
   "to": [
    "Authorization"
   ],
   "props": [],
   "meaning": "ההסמכה"
  },
  {
   "type": "IMPLEMENTS",
   "from": [
    "CorrectiveAction"
   ],
   "to": [
    "Decision"
   ],
   "props": [],
   "meaning": "הפעולה מבצעת החלטה"
  },
  {
   "type": "VERIFIES",
   "from": [
    "Verification"
   ],
   "to": [
    "CorrectiveAction",
    "Gap"
   ],
   "props": [],
   "meaning": "מה אומת"
  },
  {
   "type": "VERIFIED_BY",
   "from": [
    "Verification"
   ],
   "to": [
    "Role"
   ],
   "props": [],
   "meaning": "מי אימת. שונה מבעל הפעולה"
  },
  {
   "type": "REQUESTS",
   "from": [
    "EvidenceRequest"
   ],
   "to": [
    "ReadinessRequirement",
    "Claim",
    "Assumption",
    "Gap"
   ],
   "props": [],
   "meaning": "לאיזו ראיה הבקשה. 🆕 נוספו Assumption ו-Gap"
  },
  {
   "type": "ADDRESSED_TO",
   "from": [
    "EvidenceRequest"
   ],
   "to": [
    "Role"
   ],
   "props": [],
   "meaning": "למי הבקשה מופנית. 🆕"
  },
  {
   "type": "REVIEWED_BY",
   "from": [
    "Incident",
    "Exercise"
   ],
   "to": [
    "AfterActionReview"
   ],
   "props": [],
   "meaning": "הבדיקה בדיעבד"
  },
  {
   "type": "PRODUCES",
   "from": [
    "AfterActionReview"
   ],
   "to": [
    "Lesson",
    "Finding"
   ],
   "props": [],
   "meaning": "לקחים וממצאים"
  },
  {
   "type": "UPDATES",
   "from": [
    "Lesson"
   ],
   "to": [
    "ReadinessRequirement",
    "Procedure",
    "MissionTemplate",
    "DecisionRule"
   ],
   "props": [
    {
     "name": "change_summary"
    }
   ],
   "meaning": "מה הלקח שינה. כאן נסגרת הלולאה"
  },
  {
   "type": "REPEATS",
   "from": [
    "Finding"
   ],
   "to": [
    "Finding"
   ],
   "props": [],
   "meaning": "ממצא שחוזר מבדיקה קודמת. 🆕"
  },
  {
   "type": "MEASURED_BY",
   "from": [
    "CriticalTask"
   ],
   "to": [
    "PerformanceCriterion"
   ],
   "props": [],
   "meaning": "קריטריון הביצוע של המשימה הקריטית (R2)"
  },
  {
   "type": "REPLACED_BY",
   "from": [
    "*"
   ],
   "to": [
    "*"
   ],
   "props": [
    {
     "name": "changed_at",
     "type": "datetime"
    },
    {
     "name": "reason"
    },
    {
     "name": "match_score",
     "type": "number"
    },
    {
     "name": "match_method",
     "options": [
      "RULE",
      "ML",
      "HUMAN"
     ]
    },
    {
     "name": "decided_by"
    }
   ],
   "meaning": "הגרסה הבאה של הכרטיס. שום דבר לא נמחק. במיזוג כפילויות: reason = MERGED_DUPLICATE, עם match_score, match_method ו-decided_by"
  }
 ],
 "dicts": {
  "criticality": {
   "CRITICAL": "קריטי",
   "HIGH": "גבוה",
   "MEDIUM": "בינוני",
   "LOW": "נמוך"
  },
  "confidence": {
   "HIGH": "גבוה",
   "MEDIUM": "בינוני",
   "LOW": "נמוך",
   "UNKNOWN": "לא ידוע"
  },
  "epistemic_class": {
   "E": "ראיה",
   "I": "הסקה",
   "U": "לא ידוע"
  },
  "threshold_status": {
   "THRESHOLD_MISSING": "אין סף",
   "BINARY": "כן/לא",
   "DECLARED_UNVERIFIED": "מוצהר, לא מאומת",
   "DECLARED_VERIFIED": "מוצהר ומאומת"
  },
  "record_status": {
   "DRAFT": "טיוטה",
   "AI_ANALYZED": "נותח ב-AI",
   "HUMAN_REVIEW_REQUIRED": "ממתין לבדיקת אדם",
   "APPROVED": "מאושר",
   "ACTIVE": "פעיל"
  },
  "plan_status": {
   "NONE": "אין תוכנית",
   "DRAFT": "טיוטה",
   "APPROVED_PARTIAL": "אושרה חלקית",
   "APPROVED": "מאושרת",
   "OUTDATED": "לא עודכנה"
  },
  "scope_level": {
   "NATIONAL": "ארצי",
   "REGIONAL": "אזורי",
   "LOCAL": "מקומי"
  },
  "unit": {
   "PERSONS": "אנשים",
   "HOURS": "שעות",
   "DAYS": "ימים",
   "KM": "ק\"מ",
   "PERCENT": "אחוז",
   "NIS": "ש\"ח",
   "SEATS": "מקומות",
   "BEDS": "מיטות",
   "COUNT": "מספר"
  },
  "quality_gate_status": {
   "READY_FOR_MODELING": "מוכן",
   "READY_WITH_WARNINGS": "מוכן עם אזהרות",
   "REQUIRES_CLARIFICATION": "נדרשת הבהרה",
   "NOT_YET_AUTHORIZED": "טרם אושר",
   "FAILED_QUALITY_GATE": "נכשל",
   "NOT_CHECKED": "לא נבדק"
  },
  "finding_type": {
   "MISSING_SINGLE_OWNER": "אין בעלים יחיד",
   "NOT_EXECUTABLE_PAPER_PLAN": "תוכנית על הנייר",
   "MISSING_CRITICAL_TASKS": "חסרות משימות קריטיות",
   "SCOPE_BLIND_SPOT": "שטח מת בהיקף",
   "INTERMINISTERIAL_DRAFT_ONLY": "טיוטה בין-משרדית בלבד",
   "MISSING_NORTHERN_INSTANCE": "אין מופע בצפון",
   "MISSING_POPULATION_REGISTRY": "אין מרשם אוכלוסייה",
   "EXTRATERRITORIAL_AUTHORITY_GAP": "אין סמכות מחוץ לתחום",
   "AMBIGUITY": "עמימות",
   "UNMEASURABLE_CRITERION": "קריטריון לא מדיד",
   "MISSING_CAPABILITY_OR_REQUIREMENT": "חסרה יכולת או דרישה",
   "GAP_SCENARIO_NOT_COVERED": "תרחיש ייחוס לא נענה",
   "GAP_RECEPTION_CAPACITY": "אין מספיק מקומות קליטה",
   "GAP_COMMUNITY_UNASSIGNED": "יישוב בלי אתר קליטה",
   "GAP_TRANSPORT_UNCONTRACTED": "אין הסכם הסעה",
   "GAP_REGISTRY_FRAGMENTED": "אין מקור אחד למפונים",
   "GAP_BUDGET_SOURCE_MISSING": "אין מקור תקציבי",
   "GAP_LEGAL_BASIS_WEAK": "בסיס חוקי חסר או ישן",
   "GAP_SERVICE_CONTINUITY": "שירות בלי הסדר רציפות",
   "GAP_NOT_EXERCISED": "לא תורגל",
   "GAP_RETURN_CRITERIA_MISSING": "אין אמות מידה לחזרה",
   "GAP_DECISION_LATENCY": "החלטה מאוחרת",
   "GAP_REPEAT_FINDING": "ממצא חוזר",
   "KNOWLEDGE_CONCENTRATION": "ריכוז ידע",
   "PROCESS_DEVIATION": "סטייה מהנוהל",
   "ORG_METRIC_ANOMALY": "חריגה במדד ארגוני",
   "DATA_QUALITY": "בעיית איכות נתונים",
   "REQUIREMENT_CONFLICT": "סתירה בין דרישות"
  },
  "group_type": {
   "GENERAL": "כלל התושבים",
   "ELDERLY": "קשישים",
   "DISABILITY": "אנשים עם מוגבלות",
   "MEDICAL_DEPENDENT": "תלויי ציוד רפואי",
   "CHILDREN": "ילדים",
   "YOUTH_AT_RISK": "נוער בסיכון",
   "WELFARE_KNOWN": "מוכרים לרווחה",
   "UNPROTECTED_HOUSING": "גרים בלי מרחב מוגן",
   "SELF_EVACUEES": "מתפנים עצמאיים",
   "STAYERS": "נשארים ביישוב",
   "FARMERS_AND_LIVESTOCK": "חקלאים ומשקים",
   "FOREIGN_WORKERS": "עובדים זרים"
  },
  "dependency_type": {
   "PHYSICAL": "פיזית",
   "INFORMATIONAL": "מידע",
   "ORGANIZATIONAL": "ארגונית",
   "CONTRACTUAL": "חוזית",
   "BUDGETARY": "תקציבית",
   "LEGAL": "חוקית",
   "HUMAN": "כוח אדם"
  },
  "gap_type": {
   "MISSING": "חסר",
   "STALE": "לא עדכני",
   "CONDITION_MISMATCH": "לא נבדק בתנאי הלחץ",
   "PARTIAL": "חלקי",
   "CONTRADICTORY": "סותר",
   "SPOF": "נקודת כשל יחידה",
   "CAPACITY_SHORTFALL": "חוסר קיבולת"
  },
  "level": {
   "OBSERVE": "מעקב",
   "WATCH": "תשומת לב",
   "WARNING": "אזהרה",
   "CRITICAL_WARNING": "אזהרה קריטית"
  },
  "sector": {
   "NORTH": "צפון",
   "SOUTH": "דרום",
   "EAST": "מזרח",
   "CENTER": "מרכז"
  },
  "scenario_code": {
   "A": "מתוכנן",
   "B": "תחת אש",
   "C": "רחב-היקף",
   "D": "ממושך",
   "E": "כשל משולב"
  },
  "languages": {
   "he": "עברית",
   "ar": "ערבית",
   "en": "אנגלית",
   "ru": "רוסית",
   "am": "אמהרית"
  },
  "severity": {
   "CRITICAL": "קריטי",
   "HIGH": "גבוה",
   "MEDIUM": "בינוני",
   "LOW": "נמוך"
  },
  "hq_level": {
   "NATIONAL": "ארצי",
   "REGIONAL": "אזורי",
   "LOCAL": "מקומי"
  }
 },
 "generic": {
  "CRITICAL": "קריטי",
  "HIGH": "גבוה",
  "MEDIUM": "בינוני",
  "LOW": "נמוך",
  "UNKNOWN": "לא ידוע",
  "DRAFT": "טיוטה",
  "AI_ANALYZED": "נותח ב-AI",
  "HUMAN_REVIEW_REQUIRED": "ממתין לבדיקת אדם",
  "APPROVED": "מאושר",
  "ACTIVE": "פעיל",
  "NATIONAL": "ארצי",
  "REGIONAL": "אזורי",
  "LOCAL": "מקומי",
  "YES": "כן",
  "NO": "לא",
  "NONE": "אין",
  "PENDING": "ממתין",
  "REJECTED": "נדחה",
  "EXPIRED": "פג תוקף",
  "OPEN": "פתוח",
  "CLOSED": "סגור",
  "VERIFIED": "מאומת",
  "FULL": "מלא",
  "PARTIAL": "חלקי"
 }
};
