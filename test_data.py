from app import app, BUSINESSES, LOCATION_PROFILES
from evidence import DISTRICTS, DATA, parse_prices
from unittest.mock import patch
import os
app.testing=True
client=app.test_client()
assert len(DISTRICTS)==36 and len(DATA['archive'])==30
for field,expected in [('micro',9815933),('small',74542),('medium',6893)]:
    assert sum(d[field] for d in DISTRICTS.values())==expected
def analyze(loc,category):
    return client.post('/api/analyze',json=dict(location=loc,category=category,custom_income=300000,custom_margin=50000)).get_json()
for k,r in DISTRICTS.items():
    for category in [*BUSINESSES,'','garage']:
        d=analyze(r['name']+', Maharashtra',category)
        assert d['evidence']['key']==k and d['market_analysis']['reachable_population']>0
        assert d['evidence']['rain']>0 and d['evidence']['departure']>=-100
assert analyze('Aurangabad, Bihar','garage')['evidence'] is None
assert analyze('Village, Pune, Maharashtra','garage')['evidence']['key']=='pune'
sample=dict(state='Maharashtra',district='Nashik',market='Example',commodity='Onion',arrival_date='08/03/2026',modal_price='1000')
assert len(parse_prices([sample,{},dict(sample,modal_price='NaN'),dict(sample,state='Goa')],'nashik'))==1
with patch.dict(os.environ,DATA_GOV_IN_API_KEY=''):
    assert client.get('/api/mandi/nashik').json['message']
with patch.dict(os.environ,DATA_GOV_IN_API_KEY='test'),patch('evidence.urlopen',side_effect=TimeoutError):
    assert client.get('/api/mandi/nashik').json['message']
print('Passed',36*(len(BUSINESSES)+2),'district and category combinations, MSME totals, fallback and parser checks.')
