from app import app, LOCATION_PROFILES
from district_products import PRODUCTS
app.testing = True
client = app.test_client()
def check(location, category='Food Processing'):
    r = client.post('/api/analyze',json=dict(location=location,category=category,custom_income=300000,custom_margin=50000))
    assert r.status_code == 200
    return r.get_json()
assert len(PRODUCTS)==36
for d, product in PRODUCTS.items():
    data=check(d+', Maharashtra')
    assert product in data['feasibility_report']['local_crop']
    assert product in data['action_plan'][0]
for d in list(LOCATION_PROFILES)[:-1]:
    assert check(d)['location_profile']['odop']
assert check('Pune Rural, Maharashtra')['location_profile']['odop']['product']=='Tomatoes'
assert check('Aurangabad, Bihar')['location_profile']['odop'] is None
assert check('Unknown')['location_profile']['odop'] is None
assert check('Nashik','garage')['selected']=='garage'
assert 'Onions' not in check('Pune')['business']['opportunity']
assert b'ONE DISTRICT' in client.get('/').data
print('Passed all 36 district checks, presets and fallback tests')
