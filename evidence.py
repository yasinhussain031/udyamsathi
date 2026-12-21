"""Dated extracts and optional server-side data.gov.in lookup."""
from pathlib import Path
import os, json, math, time
from datetime import datetime, timezone, timedelta
from urllib.parse import urlencode
from urllib.request import urlopen

DATA = json.loads(Path(__file__).with_name("mh_data.json").read_text(encoding="utf8"))
DISTRICTS = DATA["districts"]
CACHE = {}
ENDPOINT = "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070"
API_NAMES = {"mumbai suburban":"Mumbai Suburban", "ahmednagar":"Ahmednagar",
             "aurangabad":"Aurangabad","osmanabad":"Osmanabad","mumbai":"Mumbai",
             "gondia":"Gondia"}

def evidence(odop):
    if not odop:
        return None
    key = odop["district"].lower()
    row = DISTRICTS[key]
    return dict(row, key=key, total=sum(row[k] for k in ("micro","small","medium")),
                archive=DATA["archive"], product=odop["product"],
                prices_enabled=bool(os.getenv("DATA_GOV_IN_API_KEY","").strip()))

def parse_prices(records, district):
    rows = []
    now = datetime.now(timezone(timedelta(hours=5,minutes=30))).date()
    names = {district, DISTRICTS[district]["name"].lower()}
    for record in records:
        try:
            r = {k.lower():str(v).strip() for k,v in record.items()}
            if r["state"].lower()!="maharashtra" or r["district"].lower() not in names:
                continue
            date = datetime.strptime(r["arrival_date"], "%d/%m/%Y").date()
            price = float(r["modal_price"].replace(",",""))
            if date>now or not math.isfinite(price) or price<=0:
                continue
            rows.append(dict(date=date.isoformat(),market=r["market"],commodity=r["commodity"],
                             variety=r.get("variety",""),price=price))
        except (ValueError, KeyError, AttributeError):
            continue
    return sorted(rows,key=lambda r:r["date"],reverse=True)[:60]

def prices(district):
    token=os.getenv("DATA_GOV_IN_API_KEY","").strip()
    if not token or district not in DISTRICTS:
        return {"message":"District feed unavailable. Use the archive or check the official portal."}
    stamp, result=CACHE.get(district,(0,None))
    if result and time.time()-stamp < 1800:
        return result
    query=urlencode({"api-key":token,"format":"json","limit":500,
        "filters[state]":"Maharashtra","filters[district]":API_NAMES.get(district,DISTRICTS[district]["name"])})
    try:
        with urlopen(ENDPOINT+"?"+query,timeout=6) as f:
            records=json.loads(f.read(2500000))["records"]
        rows=parse_prices(records,district)
        result={"rows":rows} if rows else {"message":"No matching records returned. Check the official portal."}
    except (OSError, ValueError, TypeError, KeyError):
        result={"message":"Price service unavailable. Historical prices remain available."}
    CACHE[district]=(time.time() if result.get("rows") else time.time()-1740, result)
    return result
