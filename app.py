from flask import Flask, jsonify, render_template, request
import json
import os

app = Flask(__name__, static_folder="static", template_folder="templates")

# Load companies once
DATA_FILE = os.path.join(os.path.dirname(__file__), "companies.json")
with open(DATA_FILE, "r", encoding="utf-8") as f:
    COMPANIES = json.load(f)


def score_lead(lead):
    """
    Rule-based scoring (returns int 1-10) and explanation list.
    Adjust weights here to tune behavior.
    """
    score = 3  # base
    reasons = []

    industry = (lead.get("industry") or "").lower()
    desc = (lead.get("description") or "").lower()
    funding = (lead.get("funding_stage") or "").lower()
    size = lead.get("size") or 0

    # AI / machine learning relevance
    if "ai" in industry or "ai" in desc or "machine learning" in desc:
        score += 3
        reasons.append("AI relevance")

    # SaaS model
    if "saas" in industry or "saas" in desc:
        score += 2
        reasons.append("SaaS business model")

    # Small, agile teams often attractive for ETA
    if isinstance(size, int) and size > 0 and size < 50:
        score += 1
        reasons.append("Small team (<50)")

    # Growth signals
    if any(k in desc for k in ["rapid", "growth", "growing", "scale", "expanding"]):
        score += 1
        reasons.append("Growth indicators")

    # Funding signal
    if any(k in funding for k in ["seed", "series", "series a", "series b", "series c"]):
        score += 1
        reasons.append("Active funding stage")

    # Cap to 10
    final = min(score, 10)
    if not reasons:
        reasons.append("Base relevance")
    return final, reasons


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/leads")
def get_leads():
    """
    Query params:
      q: keyword to search (optional)
    Returns: JSON list of leads sorted by score desc
    """
    q = (request.args.get("q") or "").strip().lower()
    results = []
    for c in COMPANIES:
        # If q is provided, filter by name, industry, description or funding stage
        if q:
            hay = " ".join([
                str(c.get("name", "")).lower(),
                str(c.get("industry", "")).lower(),
                str(c.get("description", "")).lower(),
                str(c.get("funding_stage", "")).lower()
            ])
            if q not in hay:
                continue
        score, reasons = score_lead(c)
        item = dict(c)
        item["score"] = score
        item["reason"] = "; ".join(reasons)
        results.append(item)

    # Sort by score desc then size asc
    results.sort(key=lambda x: (-x["score"], x.get("size", 0)))
    return jsonify(results)


if __name__ == "__main__":
    app.run(debug=True)
