const idx=()=>['hi','mr','ta','te','bn'].indexOf(currentLang);
const setText=(id,v)=>{$(id).textContent=v};
const localTerm=s=>translations[s]?.[idx()]||'';
const products=['Dairy','Pulses','Mandarin oranges','Maize','Custard apple','Rice','Guava','Bananas','Minor forest produce','Spices including turmeric','Sweet oranges','Sugarcane and jaggery','Tomatoes','Marine products','Spices including turmeric and chilli','Millets','Onions','Sapota','Mangoes','Grapes','Millets and wheat','Oilseeds','Gram','Tur','Soybean'];
const crops=[
'दूध|दलहन|संतरा|मक्का|सीताफल|चावल|अमरूद|केला|लघु वन उपज|हल्दी और मसाले|मौसंबी|गन्ना और गुड़|टमाटर|समुद्री उत्पाद|हल्दी और मिर्च|मोटे अनाज|प्याज़|चीकू|आम|अंगूर|मोटे अनाज और गेहूँ|तिलहन|चना|अरहर|सोयाबीन',
'दुग्धपदार्थ|कडधान्ये|संत्री|मका|सीताफळ|तांदूळ|पेरू|केळी|गौण वनउपज|हळद व मसाले|मोसंबी|ऊस व गूळ|टोमॅटो|समुद्री उत्पादने|हळद व मिरची|भरडधान्ये|कांदा|चिकू|आंबा|द्राक्षे|भरडधान्ये व गहू|तेलबिया|हरभरा|तूर|सोयाबीन',
'பால்|பருப்பு|ஆரஞ்சு|மக்காச்சோளம்|சீதாப்பழம்|அரிசி|கொய்யா|வாழை|சிறு வனப்பொருட்கள்|மஞ்சள் மற்றும் மசாலா|சாத்துக்குடி|கரும்பு மற்றும் வெல்லம்|தக்காளி|கடல் பொருட்கள்|மஞ்சள் மற்றும் மிளகாய்|சிறுதானியங்கள்|வெங்காயம்|சப்போட்டா|மாம்பழம்|திராட்சை|சிறுதானியங்கள் மற்றும் கோதுமை|எண்ணெய் வித்துகள்|கொண்டைக்கடலை|துவரை|சோயா',
'పాలు|పప్పులు|నారింజ|మొక్కజొన్న|సీతాఫలం|బియ్యం|జామ|అరటి|అటవీ ఉత్పత్తులు|పసుపు, సుగంధ ద్రవ్యాలు|బత్తాయి|చెరకు, బెల్లం|టమాటా|సముద్ర ఉత్పత్తులు|పసుపు, మిర్చి|చిరుధాన్యాలు|ఉల్లి|సపోటా|మామిడి|ద్రాక్ష|చిరుధాన్యాలు, గోధుమ|నూనె గింజలు|శనగ|కంది|సోయా',
'দুধ|ডাল|কমলা|ভুট্টা|আতা|চাল|পেয়ারা|কলা|বনজ পণ্য|হলুদ ও মশলা|মুসাম্বি|আখ ও গুড়|টমেটো|সামুদ্রিক পণ্য|হলুদ ও লঙ্কা|মিলেট|পেঁয়াজ|সবেদা|আম|আঙুর|মিলেট ও গম|তৈলবীজ|ছোলা|অড়হর|সয়াবিন'
].map(s=>s.split('|'));
const crop=x=>crops[idx()]?.[products.indexOf(({Onion:'Onions',Tomato:'Tomatoes'})[x]||x)]||x;
const textKeys={
'Rural Business Advisory':'navAnalyze','Hyper-local market':'marketOpp','Full advisory report':'navReport','Enter your location':'location','Enter annual income (₹)':'income','Enter margin capital (₹)':'margin','Enter business idea/category':'category','Other — enter manually':'other','DECISION SIGNAL':'overall','Catchment':'area','Reachable population':'people','Potential customer units':'buyer','Local market index':'marketOpp','Feasibility narrative':'feasTitle','Customer segments':'buyer','Distribution logic':'channelsTitle','Road access':'road','Agriculture intensity':'farm','Tourism potential':'tour','ONE DISTRICT ONE PRODUCT · MAHARASHTRA':'focus','Executive feasibility report':'feasTitle','LOCAL CONTEXT':'location','DEMAND CASE':'demand','RECOMMENDED DECISION':'overall','Capital fit':'margin','How the financing decision is made':'financeTitle','Your margin':'margin','Project cost':'projectCost','90% loan component':'loan','Scheme router':'scheme','EMI / repayment':'total','Eligibility & verification checklist':'check','Monthly revenue':'monthlyRevenue','Annual revenue':'annual','Operating margin proxy':'profit','Break-even sales/month':'break','Growth logic':'growthTitle','HOW THE PROTOTYPE THINKS':'howEyebrow','One flow. Five layers of advice.':'howTitle','Project cost (₹)':'projectCost','Loan sought (₹)':'loan','Sector':'sector','Manufacturing':'make','Service':'service','Trade / other':'trade','Unit location':'area','Rural':'rural','Urban':'urban','PMEGP category':'group','General':'general','Special (verify)':'special','Applicant above 18?':'age','Passed Class VIII?':'school','Previous Tarun loan repaid successfully?':'prior','Yes':'yes','No':'no','Check district prices':'marketplace','Maharashtra archive':'archive','State guidance ↗':'scheme','Explore other schemes ↗':'scheme','Daily mandi portal ↗':'marketplace','Annual data ↗':'rain','Census indicators ↗':'people',
'Interest rate':'rate','Tenure':'months','Moratorium':'pause','Indicative quarterly payment':'quarter','Total scheduled repayment*':'total','Estimated interest component*':'interest','Equipment / assets':'equipment','Initial inventory':'stock','Setup / compliance':'setup','Working capital buffer':'buffer','Available own contribution':'margin','Indicative loan under':'loan','Market':'marketplace','Weekly average':'average','Arrival':'marketplace','Commodity / variety':'focus','Modal ₹':'per'};
function phrase(s){
 const w=word;
 if(textKeys[s])return w(textKeys[s]);
 if(s.startsWith('Choose'))return w('choose');
 if(s.startsWith('Year '))return w('year')+' '+s.slice(-1);
 if(s.includes('lakh')&&s.includes('₹'))return ({'Below ₹1 lakh':'< ₹1,00,000','₹1–2.5 lakh':'₹1,00,000 – 2,50,000','₹2.5–5 lakh':'₹2,50,000 – 5,00,000','₹5–10 lakh':'₹5,00,000 – 10,00,000','Above ₹10 lakh':'> ₹10,00,000'})[s];
 if(s.includes('Rural Business Advisory'))return 'UdyamSathi · '+w('navAnalyze');
 if(s.startsWith('GOVERNMENT DATA'))return w('gov')+' · Maharashtra';
 if(s.startsWith('GOVERNMENT PROGRAMMES'))return w('scheme')+' · '+w('check');
 if(s.startsWith('District population'))return w('people')+' · 2011';
 if(s.startsWith('District rainfall'))return w('rain')+' · 2024';
 if(s.startsWith('Maharashtra visits'))return 'Maharashtra · '+w('tour')+' · 2025';
 if(s.startsWith('27.56'))return '27,55,54,929';
 if(s.startsWith('Explore mandi'))return w('marketplace')+' · ₹ '+w('per');
 if(s.startsWith('PMEGP ·'))return 'PMEGP · '+w('subsidy');
 if(s.startsWith('PMMY ·'))return 'PMMY · MUDRA · '+w('loan');
 if(s.startsWith('Separate example'))return w('limitedScope')+' '+w('pauseNote');
 if(s.startsWith('District food'))return w('note');
 if(s.startsWith('Planning estimates'))return w('note')+' '+w('districtOnly');
 if(s.startsWith('A judge'))return w('feasSub');
 if(s.startsWith('Growth is'))return w('repeat')+' '+w('note');
 if(s.startsWith('Adjust the'))return w('verify');
 if(s.startsWith('New eligible')||s.startsWith('For qualifying'))return w('loanDisclaimer');
 if(s.startsWith('UdyamSathi Assistant'))return w('chat');
 if(s.startsWith('• Empowering'))return w('trust');
 if(s.startsWith('©'))return '© 2026 UdyamSathi · Yasin Hussain';
 if(s.startsWith('Unauthorized'))return ['बिना अनुमति नकल, बदलाव या वितरण प्रतिबंधित है।','परवानगीशिवाय प्रत, बदल किंवा वितरण निषिद्ध आहे.','அனுமதியின்றி நகலெடுக்க, மாற்ற, பகிர தடை.','అనుమతి లేకుండా కాపీ, మార్పులు, పంపిణీ నిషేధం.','অনুমতি ছাড়া নকল, পরিবর্তন বা বিতরণ নিষিদ্ধ।'][idx()];
 return localTerm(s);
}
const stable=[];
function prepareLocale(){
 document.querySelectorAll('option').forEach(o=>{if(!o.hasAttribute('value'))o.value=o.textContent});
 const it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(it.nextNode()){
  const n=it.currentNode;
  if(n.parentElement.closest('[data-i],script,style,#messages,#lang,#location,#category,#analyze,#chatToggle,#send')||!/[a-z]/i.test(n.nodeValue))continue;
  stable.push([n,n.nodeValue]);
 }
 document.querySelectorAll('input[placeholder]').forEach(n=>n.dataset.original=n.placeholder);
}
function refreshLocale(){
 const en=currentLang==='en';
 for(const [node,s] of stable)node.nodeValue=en?s:translateSource(s.trim())||phrase(s.trim())||s;
 document.querySelectorAll('#category option').forEach((o,i)=>{if(i)o.textContent=o.value==='Other / Enter manually'?(en?o.value:word('other')):businessName(o.value)});
 const other=$('location').options[$('location').length-1];other.textContent=en?other.value:word('other');
 for(const k of ['Location','Income','Margin','Category']){
  const n=$('custom'+k);n.placeholder=en?n.dataset.original:word(k.toLowerCase());
 }
 $('messages').firstElementChild.textContent=word('welcome');
 document.title=en?'UdyamSathi | Rural Business Advisory & Finance Platform':'UdyamSathi · '+word('navAnalyze');
}
const riskHelp={'Feed/input inflation':'supply',Spoilage:'safe','Buyer concentration':'buyers',Competition:'test',Seasonality:'repeat','Skill bottleneck':'skills','Raw material volatility':'supply',Compliance:'external','Unsold inventory':'safe',Disease:'external','Feed inflation':'supply','Price swings':'price','Inventory lock-in':'safe','Credit risk':'credit','Regulatory/product rules':'external','Thin margins':'price',Inventory:'safe',Credit:'credit','Low footfall':'test','Platform dependence':'buyers',Permissions:'external'};
function localReport(d){
 const w=word,b=d.business,f=d.finance,g=d.evidence,m=d.market_analysis;
 const value=(k,v)=>w(k)+' · '+v;
 const sep='  •  ';
 const title=businessName(d.selected);
 const context=[d.location,g?value('focus',crop(g.product)):w('nodata'),value('people',indian(m.reachable_population)),value('buyer',indian(m.primary_customers))].join(sep);
 const demand=value('demand',b.demand+'/100')+sep+value('marketOpp',d.market+'/100')+'. '+w('note');
 const details=value('setup',money(b.capital))+sep+value('gap',money(Math.max(0,b.capital-f.margin)));
 const opp=localTerm('idea:'+d.selected)||localTerm(b.opportunity)||[title,g&&d.selected==='Food Processing'?crop(g.product):'',w('test')].filter(Boolean).join(' · ');
 const arr=(a,keys)=>a.map(localTerm).filter(Boolean).length?a.map(localTerm).filter(Boolean):keys.map(w);
 const channels=arr(b.channels,['direct','shops']);
 const decision=w('check')+' · '+w('test');
 const fields={chosen:title+' — '+d.location,summary:context+' · '+details+'. '+w('note'),fitLabel:w(d.fit>=80&&d.market>=80?'strong':d.fit>=68?'moderate':'weak'),marketLabel:w(d.market>=80?'strong':d.market>=65?'moderate':'weak'),opportunity:opp,opportunityLong:opp+' '+w('repeat'),decisionSignal:decision,localContext:context,execLocal:context,execDemand:demand,execDecision:decision,catchment:(g?'5':'5–10')+' km · '+w('estimate'),demandCase:demand,distributionLogic:channels.join(' · ')+' · '+w('repeat'),localCrop:g?crop(g.product)+' · '+g.name:w('nodata'),pricing:localTerm(d.pricing)||w('price'),validationQuestion:localTerm(d.validation_question)||w('validation'),capitalFit:details,schemeWhy:value('projectCost',money(f.project))+' · '+w('marginFormula')+'. '+w('loanDisclaimer'),note:w('note')+' '+w('loanDisclaimer')};
 for(const [id,v] of Object.entries(fields))setText(id,v);
 for(const [key,defaults] of Object.entries({strengths:['direct','family'],weaknesses:['limited'],opportunities:['shops','direct'],threats:['season','cost']}))$(key).innerHTML=listHtml(arr(d.swot[key],defaults));
 $('channels').innerHTML=channels.map(x=>'<span>'+escapeHtml(x)+'</span>').join('');
 $('customerSegments').innerHTML=listHtml([...new Set([...channels,w('buyer')])]);
 $('riskRows').innerHTML=d.risk_plan.map((r,i)=>'<div class="risk-row"><b>'+escapeHtml(localTerm(r.risk)||w(['cost','season','limited'][i%3]))+'</b><span>'+escapeHtml(w(riskHelp[r.risk]||['buyers','supply','repeat'][i%3]))+'</span></div>').join('');
 $('eligibilityList').innerHTML=listHtml([w('verify'),w('check'),w('loanDisclaimer')]);
 $('actions').innerHTML=listHtml([w('test'),w('supply'),value('buffer',money(d.financial_analysis.capital_plan.working_capital)),w('repeat'),w('verify')]);
 if(f.loan){
  const rows=[['margin',money(f.margin)],['projectCost',money(f.project)],['loan',money(f.loan)],['rate',f.rate+'%'],['months',f.months],['pause',f.moratorium+' '+w('months')],['EMI',money(f.emi)],['quarter',money(f.quarterly)],['total',money(f.total_repayment)],['interest',money(f.interest_estimate)]];
  $('financeBox').innerHTML='<div class="finance-explain">'+rows.slice(0,3).map(([k,v])=>'<div class="finance-step"><span>'+w(k)+'</span><b>'+v+'</b></div>').join('')+'</div><table class="finance-table">'+rows.slice(3).map(([k,v])=>'<tr><td>'+w(k)+'</td><td>'+v+'</td></tr>').join('')+'</table><div class="warning">'+(f.cap_warning?w('limits')+' · ':'')+w('loanDisclaimer')+'</div>';
 }else setText('financeBox',money(f.project)+' · '+w('limits'));
 $('capitalPlan').querySelectorAll('span').forEach((s,i)=>s.textContent=w(['equipment','stock','setup','buffer'][i]));
 $('recs').querySelectorAll('small').forEach((s,i)=>s.textContent=localTerm(d.recommendations[i].opportunity)||value('setup',money(d.recommendations[i].capital)));
 if(g){
  setText('geoName',g.name+' · Maharashtra');setText('geoPop',indian(Math.round(g.lakh*100000)));
  setText('geoDensity',value('people',indian(g.density)+' / km² · 2011'));
  setText('geoMS',['micro','small','medium'].map(k=>value(k,indian(g[k]))).join(sep));
  setText('geoWeek',value('week',g.departure+'% · 28/10/2026'));
  setText('geoTip',value('focus',crop(g.product))+'. '+w('note'));
  setText('latestNote',w('verifyPrice'));
  for(const opt of $('cropSelect').options)opt.textContent=crop(opt.value);
  $('cropSelect').onchange();
 }else setText('geoName',w('nodata'));
 localSupport();
}
function localSupport(){
 if(currentLang==='en')return;
 const w=word,v=k=>$(k+'Gov').value,c=+v('cost'),l=+v('loan'),m=v('sector')==='m';
 const rate=(v('area')==='r'?25:15)+(v('group')==='s'?10:0);
 setText('pmeResult',c<=0?w('projectCost'):v('age')==='No'?w('age')+' · '+w('no'):v('sector')==='o'?w('verify'):v('sector')&&c>(m?5000000:2000000)?w('limits')+' · '+money(m?5000000:2000000):v('sector')&&c>(m?1000000:500000)&&v('edu')!=='Yes'?w('school')+' · '+w('check'):v('sector')&&v('area')&&v('group')&&v('age')==='Yes'?w('estimate')+' · '+rate+'% · '+money(c*rate/100):w('choose')+' · '+[w('sector'),w('area'),w('age'),w('group')].join(', '));
 setText('mudResult',l<=0?w('loan'):l>2000000?w('limits')+' · ₹20,00,000':l>1000000&&v('prior')!=='Yes'?w('prior')+' · '+w('check'):w('group')+' · '+(l<=50000?'Shishu':l<=500000?'Kishore':l<=1000000?'Tarun':'Tarun Plus'));
}
function translateSource(s){
 const w=word;
 if(s.startsWith('Domestic visits'))return 'Maharashtra · '+w('tour')+' · '+['घरेलू यात्राएँ 27,55,54,929 और विदेशी यात्राएँ 45,06,598। ये राज्य के अनुमान हैं, स्थानीय बुकिंग के नहीं।','देशांतर्गत भेटी 27,55,54,929 आणि विदेशी भेटी 45,06,598. हे राज्याचे अंदाज आहेत. स्थानिक बुकिंग वेगळे तपासा.','உள்நாட்டு வருகைகள் 27,55,54,929, வெளிநாட்டு வருகைகள் 45,06,598. மாநில அளவிலான மதிப்பீடு. உள்ளூர் முன்பதிவைத் தனியாகச் சரிபார்க்கவும்.','దేశీయ సందర్శనలు 27,55,54,929, విదేశీ సందర్శనలు 45,06,598. ఇవి రాష్ట్ర స్థాయి అంచనాలు. స్థానిక బుకింగ్‌లు వేరుగా చూడండి.','দেশীয় সফর 27,55,54,929 ও বিদেশি সফর 45,06,598। রাজ্যস্তরের এই অনুমান দিয়ে স্থানীয় বুকিং বোঝা যায় না।'][idx()];
 if(s.startsWith('Statewide update'))return 'Maharashtra · 31/07/2026 · '+[['micro','1,14,95,382'],['small','82,942'],['medium','7,878']].map(([k,n])=>w(k)+' '+n).join(' · ')+' ';
 if(s.startsWith('Onion update'))return '04/12/2026 · '+crop('Onions')+' · Lasalgaon (11/2026) −26% · '+['भारत का औसत','भारताची सरासरी','இந்திய சராசரி','భారత సగటు','ভারতের গড়'][idx()]+' ₹2,745 '+w('per')+' ';
 if(s.startsWith('Selected markets'))return 'Maharashtra · '+w('average')+' · 08/03/2026 · '+w('verifyPrice');
 if(s.startsWith('Explore support'))return w('scheme');
 if(s.startsWith('KVIC rules'))return 'KVIC · '+w('check')+' ↗';
 if(s.startsWith('Financial Services'))return w('financeTitle')+' ↗';
 if(s.startsWith('Udyam Registration'))return 'Udyam · '+w('register')+' ↗';
 if(s.startsWith('Tourism Ministry'))return w('tour')+' · 2026 ↗';
 if(s.startsWith('IMD rolling'))return 'IMD · '+w('rain')+' ↗';
 if(s.startsWith('Maharashtra Agriculture'))return 'Maharashtra · '+w('farm')+' · Agmarknet ↗';
 if(s.startsWith('Udyam + UAP'))return 'Udyam + UAP · 31/01/2026';
 if(s.startsWith('MoFPI'))return 'MoFPI · 03/2024 · 21 (PDF)';
 return '';
}
