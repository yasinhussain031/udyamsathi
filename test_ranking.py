from app import app, DISTRICTS, MARGIN_OPTIONS, INCOME_OPTIONS, BUSINESSES, recommendations
from collections import Counter
client=app.test_client()
n=0
for district in DISTRICTS.values():
    loc=district['name']+', Maharashtra'
    for income in INCOME_OPTIONS.values():
        for capital in MARGIN_OPTIONS.values():
            rows=recommendations(capital,loc,income)
            assert len(set(row['name'] for row in rows))==4
            assert rows==sorted(rows,key=lambda r:-r['score'])
            assert rows==recommendations(capital,loc,income)
            assert all(row['gap']==max(row['capital']-capital,0) for row in rows)
            n+=1
def post(location,cat='',**kw):
    return client.post('/api/analyze',json=dict(location=location,category=cat,margin='100000',income='250000_500000',**kw))
winners=Counter()
for d in DISTRICTS.values():
    result=post(d['name']+', Maharashtra').json
    assert result['suggested'] and result['selected']==result['recommendations'][0]['name']
    winners[result['selected']]+=1
assert len(winners)>=4
other='Other / Enter manually'
assert post(other,custom_location='Nashik').json['selected']=='Food Processing'
assert post('Pune Rural, Maharashtra').json['selected']=='Grocery / Kirana'
assert post('Ahmednagar, Maharashtra').json['selected']=='Dairy & Milk Products'
assert post('Nashik',other,custom_category='garage').json['selected']=='garage'
assert post('Nashik',other).status_code==post(other).status_code==400
assert not post('Unknown').json['evidence']
for b in BUSINESSES:
    assert post('Mumbai',b).json['selected']==b
print(n, 'ranking checks passed',winners)
