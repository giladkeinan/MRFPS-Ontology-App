# -*- coding: utf-8 -*-
"""בונה את js/schema.js מתוך הטקסט של האונטולוגיה האידיאלית (tools/ideal-ontology.txt).

הרצה:  python -X utf8 tools/gen_schema.py
כשהאונטולוגיה משתנה: מייצאים שוב את הטקסט שלה לקובץ ideal-ontology.txt ומריצים.
"""
import json, re, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "ideal-ontology.txt")
OUT = os.path.join(HERE, "..", "js", "schema.js")

lines = open(SRC, encoding="utf-8").read().split("\n")

# ---------------------------------------------------------------- מילוני ערכים
# תוויות עבריות למילונים (מתוך פרק "מילוני ערכים")
DICTS = {
    "criticality": {"CRITICAL": "קריטי", "HIGH": "גבוה", "MEDIUM": "בינוני", "LOW": "נמוך"},
    "confidence": {"HIGH": "גבוה", "MEDIUM": "בינוני", "LOW": "נמוך", "UNKNOWN": "לא ידוע"},
    "epistemic_class": {"E": "ראיה", "I": "הסקה", "U": "לא ידוע"},
    "threshold_status": {"THRESHOLD_MISSING": "אין סף", "BINARY": "כן/לא",
                         "DECLARED_UNVERIFIED": "מוצהר, לא מאומת", "DECLARED_VERIFIED": "מוצהר ומאומת"},
    "record_status": {"DRAFT": "טיוטה", "AI_ANALYZED": "נותח ב-AI", "HUMAN_REVIEW_REQUIRED": "ממתין לבדיקת אדם",
                      "APPROVED": "מאושר", "ACTIVE": "פעיל"},
    "plan_status": {"NONE": "אין תוכנית", "DRAFT": "טיוטה", "APPROVED_PARTIAL": "אושרה חלקית",
                    "APPROVED": "מאושרת", "OUTDATED": "לא עודכנה"},
    "scope_level": {"NATIONAL": "ארצי", "REGIONAL": "אזורי", "LOCAL": "מקומי"},
    "unit": {"PERSONS": "אנשים", "HOURS": "שעות", "DAYS": "ימים", "KM": "ק\"מ", "PERCENT": "אחוז",
             "NIS": "ש\"ח", "SEATS": "מקומות", "BEDS": "מיטות", "COUNT": "מספר"},
    "quality_gate_status": {"READY_FOR_MODELING": "מוכן", "READY_WITH_WARNINGS": "מוכן עם אזהרות",
                            "REQUIRES_CLARIFICATION": "נדרשת הבהרה", "NOT_YET_AUTHORIZED": "טרם אושר",
                            "FAILED_QUALITY_GATE": "נכשל", "NOT_CHECKED": "לא נבדק"},
    "finding_type": {
        "MISSING_SINGLE_OWNER": "אין בעלים יחיד", "NOT_EXECUTABLE_PAPER_PLAN": "תוכנית על הנייר",
        "MISSING_CRITICAL_TASKS": "חסרות משימות קריטיות", "SCOPE_BLIND_SPOT": "שטח מת בהיקף",
        "INTERMINISTERIAL_DRAFT_ONLY": "טיוטה בין-משרדית בלבד", "MISSING_NORTHERN_INSTANCE": "אין מופע בצפון",
        "MISSING_POPULATION_REGISTRY": "אין מרשם אוכלוסייה", "EXTRATERRITORIAL_AUTHORITY_GAP": "אין סמכות מחוץ לתחום",
        "AMBIGUITY": "עמימות", "UNMEASURABLE_CRITERION": "קריטריון לא מדיד",
        "MISSING_CAPABILITY_OR_REQUIREMENT": "חסרה יכולת או דרישה",
        "GAP_SCENARIO_NOT_COVERED": "תרחיש ייחוס לא נענה", "GAP_RECEPTION_CAPACITY": "אין מספיק מקומות קליטה",
        "GAP_COMMUNITY_UNASSIGNED": "יישוב בלי אתר קליטה", "GAP_TRANSPORT_UNCONTRACTED": "אין הסכם הסעה",
        "GAP_REGISTRY_FRAGMENTED": "אין מקור אחד למפונים", "GAP_BUDGET_SOURCE_MISSING": "אין מקור תקציבי",
        "GAP_LEGAL_BASIS_WEAK": "בסיס חוקי חסר או ישן", "GAP_SERVICE_CONTINUITY": "שירות בלי הסדר רציפות",
        "GAP_NOT_EXERCISED": "לא תורגל", "GAP_RETURN_CRITERIA_MISSING": "אין אמות מידה לחזרה",
        "GAP_DECISION_LATENCY": "החלטה מאוחרת", "GAP_REPEAT_FINDING": "ממצא חוזר",
        "KNOWLEDGE_CONCENTRATION": "ריכוז ידע", "PROCESS_DEVIATION": "סטייה מהנוהל",
        "ORG_METRIC_ANOMALY": "חריגה במדד ארגוני",
        "DATA_QUALITY": "בעיית איכות נתונים", "REQUIREMENT_CONFLICT": "סתירה בין דרישות"},
    "group_type": {"GENERAL": "כלל התושבים", "ELDERLY": "קשישים", "DISABILITY": "אנשים עם מוגבלות",
                   "MEDICAL_DEPENDENT": "תלויי ציוד רפואי", "CHILDREN": "ילדים", "YOUTH_AT_RISK": "נוער בסיכון",
                   "WELFARE_KNOWN": "מוכרים לרווחה", "UNPROTECTED_HOUSING": "גרים בלי מרחב מוגן",
                   "SELF_EVACUEES": "מתפנים עצמאיים", "STAYERS": "נשארים ביישוב",
                   "FARMERS_AND_LIVESTOCK": "חקלאים ומשקים", "FOREIGN_WORKERS": "עובדים זרים"},
    "dependency_type": {"PHYSICAL": "פיזית", "INFORMATIONAL": "מידע", "ORGANIZATIONAL": "ארגונית",
                        "CONTRACTUAL": "חוזית", "BUDGETARY": "תקציבית", "LEGAL": "חוקית", "HUMAN": "כוח אדם"},
    "gap_type": {"MISSING": "חסר", "STALE": "לא עדכני", "CONDITION_MISMATCH": "לא נבדק בתנאי הלחץ",
                 "PARTIAL": "חלקי", "CONTRADICTORY": "סותר", "SPOF": "נקודת כשל יחידה",
                 "CAPACITY_SHORTFALL": "חוסר קיבולת"},
    "level": {"OBSERVE": "מעקב", "WATCH": "תשומת לב", "WARNING": "אזהרה", "CRITICAL_WARNING": "אזהרה קריטית"},
    "sector": {"NORTH": "צפון", "SOUTH": "דרום", "EAST": "מזרח", "CENTER": "מרכז"},
    "scenario_code": {"A": "מתוכנן", "B": "תחת אש", "C": "רחב-היקף", "D": "ממושך", "E": "כשל משולב"},
    "languages": {"he": "עברית", "ar": "ערבית", "en": "אנגלית", "ru": "רוסית", "am": "אמהרית"},
}
DICTS["severity"] = DICTS["criticality"]
DICTS["hq_level"] = DICTS["scope_level"]
# מילון קודים כללי, לתוויות של שדות שאין להם מילון משלהם
GENERIC = {}
for d in ("criticality", "confidence", "record_status", "scope_level"):
    GENERIC.update(DICTS[d])
GENERIC.update({"YES": "כן", "NO": "לא", "NONE": "אין", "PENDING": "ממתין", "APPROVED": "מאושר",
                "REJECTED": "נדחה", "EXPIRED": "פג תוקף", "OPEN": "פתוח", "CLOSED": "סגור",
                "VERIFIED": "מאומת", "UNKNOWN": "לא ידוע", "FULL": "מלא", "PARTIAL": "חלקי"})

PHASES = {"PHS-0": "היערכות", "PHS-1": "התרעה והחלטה", "PHS-2": "יציאה ושינוע", "PHS-3": "קליטה ושיבוץ",
          "PHS-4": "שהייה ממושכת", "PHS-5": "חזרה הביתה", "PHS-6": "שיקום"}

GATE_RULES = ["R1_SINGLE_ACCOUNTABLE_OWNER", "R1_AUTHORITY_BUDGET_ALIGNMENT", "R2", "R3",
              "R4_TEMPLATE_COMPLETENESS", "R4_DATA_INFRASTRUCTURE", "R5", "R5_VERIFIABILITY_AND_BUDGET",
              "R6_CONDITION_STRESS_COVERAGE", "R6_GEOGRAPHIC_PARITY", "R7_AUTHORIZATION_STATUS", "R8"]

# ---------------------------------------------------------------- כלי פירוק
CODE = re.compile(r"^[A-Z][A-Z0-9_]*$|^[a-z]{2}$")


def cells(row):
    parts = row.split("|")
    c = [p.strip() for p in parts[1:]]
    return c


def label_from_meaning(m):
    m = re.sub(r"\s*🆕|\s*🔷|\s*🟢", "", m).strip()
    first = re.split(r"\.\s|\. |\.$", m)[0].strip()
    return first or m


def split_enum(values):
    vals = [v.strip() for v in values.split(" / ")]
    out = []
    for v in vals:
        v = re.sub(r"\s*\(.*\)$", "", v).strip()
        m = re.match(r"^C1–C11$", v)
        if m:
            out += ["C%d" % i for i in range(1, 12)]
            continue
        if CODE.match(v):
            out.append(v)
    return out


def num_range(values):
    v = values.replace(" ", "")
    m = re.match(r"^≥(\d+)", v)
    if m:
        return {"min": int(m.group(1))}
    m = re.match(r"^(\d+)(?:\([^)]*\))?[–-](\d+)$", v)
    if m:
        return {"min": int(m.group(1)), "max": int(m.group(2))}
    return {}


def id_regex(pat):
    """'TSK-nn' -> ^TSK-\\d{2}$ ; '<...>' -> [A-Za-z0-9_-]+"""
    out = "^"
    for tok in re.findall(r"<[^>]+>|n+|[^<n]+", pat):
        if tok.startswith("<"):
            inner = tok[1:-1]
            if inner in ("nnn", "nn"):
                out += r"\d{%d}" % len(inner)
            elif inner == "שנה":
                out += r"\d{4}"
            elif inner == "A–E":
                out += "[A-E]"
            elif "/" in inner:
                out += "(" + "|".join(inner.split("/")) + ")"
            elif inner == "תאריך":
                out += r"[0-9-]+"
            else:
                out += "[A-Za-z0-9_-]+"
        elif re.fullmatch(r"n+", tok):
            out += r"\d{%d}" % len(tok)
        else:
            out += re.escape(tok)
    return out + "$"


def parse_type(t):
    t = t.strip()
    if t.startswith("String (enum)"):
        return "enum"
    if t.startswith("List<String>"):
        return "list"
    if t.startswith("List<Map>"):
        return "json"
    if t == "Map":
        return "json"
    return {"String": "string", "Integer": "integer", "Number": "number", "Boolean": "boolean",
            "Date": "date", "DateTime": "datetime"}.get(t, "string")


def parse_req(r):
    r = r.strip()
    if r.startswith("מפתח"):
        return "key"
    if r.startswith("מערכת"):
        return "system"
    if r.startswith("מחושב"):
        return "computed"
    if r.startswith("כן"):
        return "required"
    if r.startswith("אם"):
        return "conditional"
    return "optional"


def make_field(name, ftype, req, values, meaning):
    f = {"name": name, "type": parse_type(ftype), "req": parse_req(req),
         "label": label_from_meaning(meaning), "help": meaning.strip(), "values": values.strip()}
    if f["req"] == "conditional":
        f["cond"] = req.strip()
    if "🆕" in meaning:
        f["badge"] = "new"
    elif "🔷" in meaning:
        f["badge"] = "model"
    # ערכי enum
    if f["type"] in ("enum", "list"):
        if "פרק מילוני ערכים" in values or "רשימה פתוחה" in values or "לפי מחזור" in values:
            key = name
            if key in DICTS:
                f["options"] = list(DICTS[key].keys())
        elif name == "gate_rule":
            f["options"] = GATE_RULES
        elif name == "languages":
            f["options"] = list(DICTS["languages"].keys())
        else:
            opts = split_enum(values)
            if opts:
                f["options"] = opts
        if f["type"] == "list":
            m = re.search(r"קודי (TSK|PHS|SCR)", values)
            if m:
                f["refPrefix"] = m.group(1)
                f.pop("options", None)
            elif not f.get("options"):
                f["refPrefix"] = None
    if f["type"] in ("integer", "number"):
        f.update(num_range(values))
    if f["type"] == "string" and ("עד 2000" in values or name in ("description",)):
        f["long"] = True
    if f["type"] == "string" and name in ("statement", "rationale", "dissent", "response", "mission_exposure",
                                         "recommended_action", "expected_effect", "residual_risk", "verification_method",
                                         "closure_test", "alternatives", "condition_expression", "action",
                                         "success_definition", "mitigation", "conditions", "baseline_value",
                                         "stress_value", "measurement_method", "required_evidence", "method",
                                         "test_conditions", "area_and_destination", "basis", "delta"):
        f["long"] = True
    if f["type"] == "string" and "עד 200 תווים" in values:
        f["max"] = 200
    return f


def expand_row(c):
    """שורת טבלת שדות, אולי עם 'a / b' בשם."""
    name, ftype, req, values, meaning = c[:5]
    names = [n.strip() for n in name.split(" / ")]
    if len(names) == 1:
        return [make_field(name.strip(), ftype, req, values, meaning)]
    types = [t.strip() for t in ftype.split(" / ")] if " / " in ftype and not ftype.startswith("String (enum)") else [ftype] * len(names)
    if len(types) != len(names):
        types = [ftype] * len(names)
    reqs = [r.strip() for r in req.split(" / ")] if " / " in req else [req] * len(names)
    if len(reqs) != len(names):
        reqs = [req] * len(names)
    vals = [v.strip() for v in values.split(";")] if ";" in values else [values] * len(names)
    if len(vals) != len(names):
        vals = [values] * len(names)
    return [make_field(n, types[i], reqs[i], vals[i], meaning) for i, n in enumerate(names)]


# ---------------------------------------------------------------- מעבר על הטקסט
STATUS = {"🟢": "pilot", "🔷": "model", "🆕": "new"}
HEAD = re.compile(r"^#### (\w+) – (.+?) (🟢|🔷|🆕) · (.+)$")
LAYER = re.compile(r"^### שכבה (\d)")

types = {}
order = []
skeleton = []
layer = None
cur = None
section = None
rels_rows = []
tpl_rows = []
for i, ln in enumerate(lines):
    s = ln.strip()
    if s.startswith("## "):
        section = s[3:]
        cur = None
    if s.startswith("### "):
        m = LAYER.match(s)
        if m:
            layer = int(m.group(1))
        cur = None if not s.startswith("### שדות השלד") else "__skeleton__"
        sub = s[4:]
        continue
    m = HEAD.match(s)
    if m:
        label, he, st, pat = m.groups()
        cur = label
        types[label] = {"label": label, "he": he.strip(), "status": STATUS[st], "layer": layer,
                        "idPattern": pat.strip(), "idRegex": id_regex(pat.strip()), "desc": [], "notes": [],
                        "fields": []}
        order.append(label)
        continue
    if section and section.startswith("קשרים") and s.startswith("| ") and not s.startswith("| קשר |"):
        rels_rows.append(cells(s))
        continue
    if section and section.startswith("תבניות יצירה") and s.startswith("| ") and not s.startswith("| צומת |"):
        c = cells(s)
        if len(c) >= 6 and re.match(r"^[A-Z]\w+$", c[0]):
            tpl_rows.append(c)
        continue
    if cur == "__skeleton__":
        if s.startswith("| ") and not s.startswith("| שדה |"):
            c = cells(s)
            skeleton += expand_row(c)
        continue
    if cur and cur in types:
        if s.startswith("| שדה |"):
            continue
        if s.startswith("| "):
            c = cells(s)
            if len(c) >= 5:
                types[cur]["fields"] += expand_row(c)
                tail = " ".join(x for x in c[5:] if x).strip()
                if tail:
                    types[cur]["notes"].append(tail)
        elif s and not s.startswith("#") and s != "[[GAP]]":
            types[cur]["desc"].append(s)

# ---------------------------------------------------------------- קשרים
ASSETS3 = ["ReceptionSite", "TransportResource", "Route", "Agreement", "InformationSystem", "WorkforcePool",
           "BudgetSource", "CommunicationChannel", "ControlCenter", "ServiceArrangement"]


def parse_ends(txt):
    txt = re.sub(r"\s*\([^)]*\)", "", txt).strip()
    if txt.startswith("כל צומת"):
        return ["*"]
    if txt == "כל נכס בשכבה 3":
        return ASSETS3 + ["PopulationSnapshot"]
    if txt == "נכס או רכיב":
        return ASSETS3 + ["ReadinessComponent"]
    out = []
    for p in txt.split(","):
        p = p.strip()
        if p == "נכס בשכבה 3":
            out += ASSETS3
        elif re.match(r"^[A-Z]\w+$", p):
            out.append(p)
    return out


def parse_props(txt):
    txt = txt.strip()
    if txt in ("–", "-", ""):
        return []
    props = []
    for m in re.finditer(r"(\w+)(?:\s*\(([^)]*)\))?", txt):
        name, inner = m.group(1), m.group(2)
        p = {"name": name}
        if inner:
            opts = split_enum(inner)
            if opts:
                p["options"] = opts
        if name == "dependency_type":
            p["options"] = list(DICTS["dependency_type"].keys())
        if name in ("time_to_impact_hours", "priority", "sequence", "capacity_reserved", "planned_persons",
                    "position", "share", "match_score", "time_to_activate_hours"):
            p["type"] = "number"
        if name in ("backup_exists", "verified"):
            p["type"] = "boolean"
        if name in ("since", "changed_at"):
            p["type"] = "datetime"
        props.append(p)
    return props


rels = []
for c in rels_rows:
    if len(c) < 5:
        continue
    name, frm, to, props, meaning = c[:5]
    names = [n.strip() for n in name.split(" / ")]
    tos = [t.strip() for t in to.split(" / ")] if len(names) > 1 and " / " in to else [to] * len(names)
    if len(tos) != len(names):
        tos = [to] * len(names)
    for k, n in enumerate(names):
        if not re.match(r"^[A-Z_]+$", n):
            continue
        r = {"type": n, "from": parse_ends(frm), "to": parse_ends(tos[k]), "props": parse_props(props),
             "meaning": meaning.strip()}
        if n == "HAS_FINDING":
            r["from"] = ["*"]
            r["meaning"] = "ממצא על הצומת (מכל צומת אל Finding)"
        if "קשר נגזר, לא נשמר" in meaning:
            r["derived"] = True
        if n == "EVALUATED_BY":
            r["meaning"] = "קריטריון הביצוע שהמשימה נמדדת בו"
        rels.append(r)

# קשרים שמוזכרים בטקסט ולא בשורה משלהם
rels.append({"type": "MEASURED_BY", "from": ["CriticalTask"], "to": ["PerformanceCriterion"], "props": [],
             "meaning": "קריטריון הביצוע של המשימה הקריטית (R2)"})
rels.append({"type": "REPLACED_BY", "from": ["*"], "to": ["*"],
             "props": [{"name": "changed_at", "type": "datetime"}, {"name": "reason"},
                       {"name": "match_score", "type": "number"},
                       {"name": "match_method", "options": ["RULE", "ML", "HUMAN"]},
                       {"name": "decided_by"}],
             "meaning": "הגרסה הבאה של הכרטיס. שום דבר לא נמחק. במיזוג כפילויות: reason = MERGED_DUPLICATE, עם match_score, match_method ו-decided_by"})
# מיזוג כפילויות לפי סוג
merged = {}
for r in rels:
    if r["type"] in merged:
        m = merged[r["type"]]
        for k in ("from", "to"):
            for x in r[k]:
                if x not in m[k]:
                    m[k].append(x)
    else:
        merged[r["type"]] = r
rels = list(merged.values())

# ---------------------------------------------------------------- תבניות טופס
EXTRA_TPL = [
    ["Verification", "verification_type, outcome, verified_at", "הכל, אחרי שמירה", "VERIFIES, VERIFIED_BY", "מאמת שאינו בעל הפעולה", "NONE"],
    ["Incident", "started_at", "node_id, started_at", "REVIEWED_BY", "רח\"ל", "NONE"],
    ["AfterActionReview", "review_type, published_at", "node_id", "REVIEWED_BY, PRODUCES, DERIVED_FROM", "מנהל הלמידה", "PROPOSE"],
    ["Lesson", "statement, learning_level, approved_by", "node_id", "PRODUCES, UPDATES", "מנהל הלמידה; אישור אנושי", "PROPOSE"],
    ["Procedure", "procedure_type, issued_at, review_due", "node_id", "GOVERNED_BY, OWNED_BY", "בעל הנוהל", "PROPOSE"],
]
have = {c[0] for c in tpl_rows}
for c in EXTRA_TPL:
    if c[0] not in have:
        tpl_rows.append(c)

QUALITY5 = ["is_specific", "is_measurable", "is_condition_aware", "is_time_bounded", "is_verifiable"]
EV_DIMS = ["reliability", "freshness", "condition_match", "relevance", "consistency", "independence", "traceability"]

for c in tpl_rows:
    label = c[0]
    if label not in types:
        continue
    t = types[label]

    def lst(x):
        out = []
        for p in x.split(","):
            p = re.sub(r"\s*\([^)]*\)", "", p).strip()
            if p == "חמש בדיקות האיכות":
                out += QUALITY5
            elif p == "שמונה ממדי האיכות":
                out += EV_DIMS + ["coverage"]
            elif p and p not in ("–",):
                out.append(p)
        return out
    t["createRequired"] = lst(c[1])
    locked = c[2].strip()
    if locked.startswith("הכל"):
        t["lockAllAfterSave"] = True
        t["locked"] = []
    else:
        t["locked"] = [re.sub(r"\s*\(.*$", "", x).split(" ")[0] for x in lst(locked)]
    t["relPickers"] = [x.split(" ")[0] for x in lst(c[3].replace(" / ", ", "))]
    t["editors"] = c[4].strip()
    t["ai"] = c[5].strip()

# ---------------------------------------------------------------- מפתחות ושם תצוגה
KEYPROP = {"MissionTemplate": "template_id", "Finding": "finding_id"}
for label, t in types.items():
    t["key"] = KEYPROP.get(label, "node_id")
    t["desc"] = " ".join(t["desc"]).strip()
    # שדה המפתח הייחודי לא יוצג פעמיים
    t["fields"] = [f for f in t["fields"] if f["name"] != t["key"]]
    if label == "EvacuationPhase":
        t["phaseLabels"] = PHASES

LAYERS = {1: "משימה ותכלית", 2: "המוכנות הנדרשת", 3: "מודל המציאות", 4: "ראיות וידע", 5: "זיהוי והערכה",
          6: "סיכון, התרעה מוקדמת וכשל", 7: "תרחישים, סימולציה ואתגור", 8: "התערבות, החלטה ופעולה",
          9: "אימות, למידה ועדכון המוכנות"}

schema = {
    "generatedFrom": "אונטולוגיה אידיאלית לתכנון פינוי יישובים בחירום – MRFPS (rev 22, שינויי מיפוי לוגיקת הפעולה ושינויי אתר הדוגמאות, 12.12.2026)",
    "layers": LAYERS,
    "skeleton": [f for f in skeleton if f["name"] not in ("node_id",)],
    "types": {k: types[k] for k in order},
    "relations": rels,
    "dicts": DICTS,
    "generic": GENERIC,
}

print("types:", len(types), "rels:", len(rels), "skeleton:", [f["name"] for f in skeleton], file=sys.stderr)
missing_tpl = [k for k in order if "createRequired" not in types[k]]
print("no form template row:", missing_tpl, file=sys.stderr)
for k in order:
    t = types[k]
    bad = [f["name"] for f in t["fields"] if f["type"] in ("enum",) and not f.get("options")]
    if bad:
        print("enum without options:", k, bad, file=sys.stderr)
with open(OUT, "w", encoding="utf-8") as fh:
    fh.write("/* נוצר אוטומטית מ-tools/gen_schema.py – לא לערוך ידנית. */\n")
    fh.write("window.SCHEMA = ")
    json.dump(schema, fh, ensure_ascii=False, indent=1)
    fh.write(";\n")
print("wrote", os.path.normpath(OUT), file=sys.stderr)
