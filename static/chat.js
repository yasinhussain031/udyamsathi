// All lookups run locally against the visible report and the current form.
const topics={
registration:'register|registration|udyam registration|license|licence|portal|msme certificate|पंजी|नोंदणी|பதிவு|నమోదు|নিবন্ধন',
lang:'language|translate|translation|भाषा|மொழி|భాష|ভাষা',
intro:'how to use|how does this|what is udyam|how do i use|website|how to generate|how to fill|start report|कैसे इस्तेमाल|कसे वापर|பயன்படுத்த|ఎలా వాడాలి|ব্যবহার',
mudra:'mudra|pmmy|tarun|shishu|kishor|मुद्रा|முத்ரா|ముద్ర|মুদ্রা',
pme:'pmegp|subsid|grant|free money|अनुदान|सब्सिडी|மானிய|సబ్సిడీ|ভর্তুকি',
breakeven:'break even|breakeven|cover my costs|no loss|खर्च निकाल|खर्च भरून|ஈடுகட்ட|ఖర్చులు తిరిగి|খরচ তুল',
emi:'emi|installment|instalment|repay|quarterly|monthly payment|moratorium|interest|tenure|rate of interest|byaj|kist|किस्त|ब्याज|हप्ता|व्याज|ईएमआई|தவண|வட்டி|వాయిదా|వడ్డీ|কিস্তি|সুদ',
scheme:'schem|eligib|qualify|sarkari|yojana|योजना|पात्र|திட்ட|தகுதி|పథక|అర్హత|প্রকল্প|যোগ্য',
loan:'loan|borrow|karz|karj|finance|financing|ऋण|कर्ज|लोन|கடன்|రుణ|ঋণ',
buffer:'working capital|reserve|buffer|खेळते|कार्यशील|நடைமுறை|నిర్వహణ మూల|চলতি মূল',
capital:'capital|budget|investment|invest|setup cost|start up cost|startup cost|equipment|project cost|how much money|how much do i need|paisa|paise|lagat|पूंजी|खर्च|लागत|भांडवल|गुंतवणूक|மூலதன|செலவ|పెట్టుబడి|మూలధనం|মূলধন|খরচ',
profit:'profit|earn|income|margin|revenue|sales|turnover|growth|kama|munafa|कमाई|मुनाफ|लाभ|नफा|विक्री|बिक्री|आय|वाढ|लाभ|விற்பனை|லாப|வருமான|లాభ|అమ్మక|ఆదాయ|মুনাফা|লাভ|বিক্রি|আয়',
risk:'risk|mitigat|danger|fail|problem|जोख|खतर|धोक|ஆபத்து|ప్రమాద|ঝুঁকি',
swot:'swot|strength|weakness|threat|opportunit|ताकत|कमजोर|संधी|बलस्थान|வலிம|பலவீன|బలా|সুযোগ|দুর্বল',
prices:'mandi|onion|tomato|wholesale|market price|मंडी|बाजार भाव|कांदा|மண்டி|మార్కెట్ ధర|পাইকারি',
price:'pric|charge|selling rate|दाम|कीमत|किंमत|விலை|ధర|দাম',
crop:'crop|odop|farm|agri|district product|फसल|पीक|पिके|பயிர|పంట|ফসল',
rain:'rain|weather|monsoon|climate|बारिश|वर्षा|पाऊस|மழை|వర్ష|বৃষ্টি',
tour:'touris|visitors|पर्यटन|சுற்றுலா|పర్యాటక|পর্যটন',
msme:'msme|compet|rivals|businesses nearby|स्पर्ध|प्रतियोग|போட்டி|పోటీ|প্রতিযোগ',
population:'population|people|जनसंख्या|लोकसंख्या|மக்கள்தொகை|జనాభా|জনসংখ্যা',
buyer:'customer|reach|buyer|client|market size|catchment|sell|channel|ग्राहक|வாடிக்க|కస్టమ|ক্রেতা',
compare:'why|suggest|compar|recommend|best|idea|alternativ|options|which business|kyu|kaunsa|क्यों|सुझा|कोणता|पर्याय|ஏன்|சிறந்த|ఎందుకు|సూచన|কেন|পরামর্শ',
action:'start|next|steps|action|plan|validate|shuru|शुरू|सुरु|सुरू|कदम|தொடங்க|ప్రారంభ|শুরু',
fit:'feasib|score|fit|viab|demand|market|dairy|tailor|poultry|grocery|processing|homestay|business|मांग|व्यवसाय|मागणी|தொழில்|డిమాండ్|వ్యాపార|চাহিদা|ব্যবসা',
data:'data|source|accurate|real|verified|reliable|डेटा|आँक|माहिती|தரவு|డేటా|তথ্য'};
const enLabels={loan:'Illustrative loan',buffer:'Working capital',setup:'Sample setup cost',gap:'Cash gap',rate:'Annual rate',months:'Months',pause:'Moratorium (months)',quarter:'Quarterly estimate',total:'Total repayment',interest:'Total interest',profit:'Annual operating estimate',break:'Monthly break-even sales',annual:'Annual revenue',scheme:'Government schemes',first:'Enter your location, income, capital and business idea, then generate your report.',ask:'Which part should we explore?',language:'Choose your language from the menu at the top.',nodata:'No district match. Select a Maharashtra district for official data.',verifyPrice:'Check the daily mandi portal for current prices.',compare:'Compare ideas',note:'Illustrative estimates. Validate local demand and actual costs before investing.'};
const label=k=>currentLang==='en'?(enLabels[k]||word(k)):word(k);
function chatAnswer(message,forced){
 if(typeof forced!=="string"){const direct=computeReply(message);if(direct)return direct;}
 const q=message.normalize('NFC').toLowerCase().replace(/[-?!.,]/g,' ').trim();
 const hit=typeof forced==="string"?[forced]:Object.keys(topics).filter(k=>topics[k].split('|').some(s=>/^[a-z]{1,4}$/.test(s)?q.split(/\s+/).includes(s):q.includes(s)));
 const d=window.lastReport,w=label,read=id=>$(id).textContent.trim(),join=a=>a.filter(Boolean).join('\n'),line=(k,x)=>w(k)+' · '+x;
 const txt=id=>Array.from($(id).children,n=>n.textContent).join(' • ');
 const guide=join([w('first'),w('tip'),w('generate')]);
 const links=w('register')+' · https://udyamregistration.gov.in/\n'+w('verify');
 const scheme=join(['PMEGP · '+(d?read('pmeResult'):w('financeSub')),'MUDRA · '+(d?read('mudResult'):w('loanDisclaimer')),'https://www.myscheme.gov.in/',w('verify')]);
 if(/available margin|margin money|my margin|own contribution|how much.*invest/.test(q))hit.unshift('capital');
 if(/what is udyamsathi|what does udyamsathi|what is this website|what can you do/.test(q))return join([w('heroDesc'),guide]);
 if(/how.*(different|other).*(idea|business)|switch business/.test(q)&&currentLang==='en')return 'Open Best alternatives and tap any business to load its full report. To enter your own idea, select Other under Business idea and generate the report again.';
 if(d&&/food processing|tailoring|dairy|poultry|homestay|grocery|kirana|agri.input/.test(q)&&/compare|difference|versus| vs |better/.test(q))hit.unshift('compare');
 const general={lang:w('language'),registration:links,intro:guide,scheme,pme:scheme,mudra:scheme};
 const report=d&&!(d.suggested&&!d.evidence);
 if(!hit.length&&/^(more|explain|details|aur|continue|tell me more|और|अधिक)/.test(q)&&window.lastTopic)hit.push(window.lastTopic);
 if(!hit.length){
  const terms=q.split(/\s+/).filter(s=>s.length>=4&&!['what','about','does','please','tell','explain','this','that','your','which','have','with','from'].includes(s));
  const nodes=[...document.querySelectorAll('.report p,.report li,.report article,.how-grid p,.input-hint')].filter(n=>n.offsetHeight&&n.innerText.length>24);
  const found=nodes.map(n=>[terms.filter(s=>n.innerText.toLowerCase().includes(s)).length,n.innerText]).sort((a,b)=>b[0]-a[0])[0];
  if(found?.[0])return found[1];
  return join([w('welcome'),w('ask'),w('compare')+' · SWOT · EMI · PMEGP · '+w('actionTitle')]);
 }
 window.lastTopic=hit[0];
 if(general[hit[0]])return general[hit[0]];
 if(!report)return d?join([w('nodata'),w('choose')+' · '+d.recommendations.map(x=>businessName(x.name)).join(', ')]):guide;
 const f=d.finance,g=d.financial_analysis,b=d.business;
 const finance=f.loan?join([line('loan',money(f.loan)),line('rate',f.rate+'%'),line('months',f.months),line('pause',f.moratorium),'EMI · '+money(f.emi),line('quarter',money(f.quarterly)),line('total',money(f.total_repayment)),line('interest',money(f.interest_estimate)),w('loanDisclaimer')]):read('financeBox');
 const swot=['strengths','weaknesses','opportunities','threats'].map(k=>line(k,txt(k))).join('\n');
 const answers={...general,loan:finance,emi:finance,buffer:line('buffer',money(g.capital_plan.working_capital)),
 capital:join([line('setup',money(b.capital)),line('margin',money(f.margin)),line('gap',money(Math.max(0,b.capital-f.margin))),line('projectCost',money(f.project)+' (÷ 10%)'),line('buffer',money(g.capital_plan.working_capital)),w('note')]),
 profit:join([line('monthlyRevenue',read('gMonthly')),line('annual',read('gAnnual')),line('profit',read('gProfit')),line('break',read('gBreakEven')),w('note')]),
 breakeven:line('break',read('gBreakEven'))+' = '+money(g.monthly_fixed_cost_proxy)+' ÷ '+b.margin+'%\n'+w('note'),
 risk:Array.from($('riskRows').children,r=>r.firstElementChild.textContent+' → '+r.lastElementChild.textContent).join('\n'),
 swot,price:read('pricing'),crop:read('localCrop'),buyer:join([read('catchment'),line('buyer',read('customers')),read('distributionLogic'),w('note')]),
 compare:d.recommendations.map((r,i)=>(i+1)+'. '+businessName(r.name)+' · '+money(r.capital)+'\n'+(currentLang==='en'?r.reason:localTerm(r.opportunity)||w('validation'))).join('\n'),
 action:Array.from($('actions').children,(n,i)=>(i+1)+'. '+n.textContent).join('\n'),
 fit:join([read('fit'),read('opportunity'),read('demandCase'),read('validationQuestion')]),data:join([w('note'),w('gov')+' · MoFPI / IMD / MSME / Census 2011',w('verify')])};
 for(const [k,ids] of Object.entries({population:['geoPop','geoDensity'],rain:['geoRain','geoWeek'],msme:['geoTotal','geoMS'],tour:[],prices:[]})){
  answers[k]=!d.evidence?w('nodata'):k==='tour'?document.querySelector('#facts article:nth-child(4)').innerText:k==='prices'?join([crop($('cropSelect').value)+' · 08/03/2026 · ₹/100 kg',$('oldPrices').innerText,w('verifyPrice')]):join(ids.map(read));
 }
 const ids=hit.filter(x=>answers[x]);
 return join([businessName(d.selected)+' · '+d.location,...[...new Set(ids.map(k=>answers[k]))].slice(0,2)]);
}
function send(forced){
 const input=$('chatInput'),msg=input.value.trim();if(!msg)return;
 const box=$('messages');
 for(const [cls,t] of [['user',msg],['bot',chatAnswer(msg,forced)]]){
  const el=document.createElement('div');el.className=cls;el.textContent=t;box.append(el);
 }
 input.value='';box.scrollTop=box.scrollHeight;
}
function chatChips(){
 const choices=[['EMI','emi'],['SWOT','swot'],[word('projectCost'),'capital'],[word('actionTitle'),'action'],['MUDRA','mudra'],[word('compare')==='compare'?'Compare':word('compare'),'compare']];
 $('topics').replaceChildren(...choices.map(([name,key])=>{
 const btn=document.createElement('button');btn.type='button';btn.textContent=name;
 btn.onclick=()=>{ $('chatInput').value=name;send(key) };return btn;
 }));
}

// Identify website tasks and explicit "what if" calculations before looking up sections.
function computeReply(raw){
 const q=raw.toLowerCase().replace(/,/g,'').replace(/[०-९০-৯]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=2534?2534:2406)));
 const d=window.lastReport,w=label;
 const en=currentLang==='en';
 if(en&&/what is (a )?moratorium|moratorium mean/.test(q))return 'A moratorium is a pause in scheduled repayments. Interest may still accrue. The calculator shows a sample EMI without adjusting for this pause.'+(d?.finance.loan?' Your example uses '+d.finance.moratorium+' months.':'');
 if(en&&/how.*(growth|forecast)|growth rate|year 2|year 3/.test(q))return 'The illustrative chart multiplies first-year revenue by 1.15 for year two and 1.32 for year three. These are assumptions, not measured growth.'+(d?'\n'+['v1','v2','v3'].map(id=>$(id).textContent).join(' → '):'');
 if(en&&/why.*(loan|capital|project cost)|how.*project cost/.test(q))return 'The sample model divides your own contribution by 10% to get a project ceiling and applies a 90% loan share subject to a cap. The setup estimate is separate. Only borrow what you actually need.'+(d?.finance.loan?'\n'+money(d.finance.margin)+' ÷ 10% = '+money(d.finance.project)+'\n'+w('loan')+' · '+money(d.finance.loan):'');
 if(en&&/difference.*(mudra|pmegp)|mudra.*pmegp|pmegp.*mudra/.test(q))return 'PMEGP offers a credit-linked subsidy for qualifying new units. MUDRA is a repayable loan. Use the two separate checks under Finance. The example EMI calculator is independent of both.';

 const asksEMI=/emi|किस्त|हप्ता|தவணை|వాయిదా|কিস্তি/.test(q);
 const amount=q.match(/(?:₹|rs\.?\s*)?([0-9]+(?:\.[0-9]+)?)\s*(lakh[s]?|lac[s]?|k\b|लाख|லட்சம்|లక్ష|লক্ষ|thousand|हजार)?/);
 const months=q.match(/(\d+)\s*(years?|yrs?|months?|mos?\b|साल|वर्ष|महीने|महिने|ஆண்டு|மாத|నెల|సంవత్సర|বছর|মাস)/);
 const percent=q.match(/(\d+(?:\.\d+)?)\s*%/);
 if(asksEMI&&amount&&months&&percent){
  const principal=Number(amount[1])*(amount[2]?(/^(k|thousand|हजार)$/.test(amount[2])?1000:100000):1);
  const term=Number(months[1])*(/^(y|साल|वर्ष|ஆண்டு|సంవత్సర|বছর)/.test(months[2])?12:1);
  const rate=Number(percent[1])/1200;
  if(principal>0&&term>0&&term<=600&&rate<=1&&Number.isFinite(principal)&&amount.index<months.index&&amount.index<percent.index){
   const payment=rate?principal*rate/(1-(1+rate)**(-term)):principal/term;
   return [w('estimate'),w('loan')+' · '+money(principal),w('months')+' · '+term,w('rate')+' · '+percent[1]+'%','EMI · '+money(payment),w('interest')+' · '+money(payment*term-principal),w('total')+' · '+money(payment*term),w('pause')+' · 0'].join('\n');
  }
 }
 if(asksEMI&&(!d||amount||/what is emi|how.*calculat/.test(q))){
  return (en?'An EMI is a monthly payment of principal and interest. Enter an amount, annual rate and duration together. Example — EMI ₹200000 at 8% for 3 years.':w('loan')+' + '+w('rate')+' + '+w('months')+'\nEMI ₹200000 8% 36 months')+(d?.finance.loan?'\n'+w('navReport')+' · EMI '+money(d.finance.emi):'');
 }
 if(/hello|^hi$|^hey|namaste|नमस्ते|नमस्कार|வணக்கம்|నమస్కారం|নমস্কার/.test(q))return w('welcome');
 if(/download|print|save.*report|pdf|डाउनलोड|प्रिंट/.test(q))return w('navReport')+' → Ctrl+P / ⌘P → PDF';
 if(/contact|who (made|built|created|owns)|developer|founder|creator/.test(q))return 'UdyamSathi · Yasin Hussain';
 if(/change.*(district|location|capital|income|category)|edit.*(input|details)/.test(q))return w('navAnalyze')+' → '+w('inputs')+' → '+w('generate');
 if(/why.*tailor|why.*suggest|how.*rank|how.*recommend|why.*recommend/.test(q)&&en){
  const first=d?.recommendations[0];
  return 'The shortlist weighs your share of setup costs, the funding gap relative to income, district product or density indicators, and sample demand and growth.'+(first?'\n'+first.name+' — '+first.reason+'\nCash gap '+money(first.gap):'')+'\nThe scores are illustrative. Select a row under Best alternatives to open its report.';
 }
 if(/documents?|paperwork|दस्तावेज|कागदपत्र/.test(q))return en?'For PMEGP, check identity and address proof, project report, bank details, and any applicable education, rural area and category certificates. Confirm the exact checklist on the official portal.\nhttps://msme.maharashtra.gov.in/scheme/prime-ministers-employment-generation-programme-pmegp/':w('verify')+'\nhttps://msme.maharashtra.gov.in/scheme/prime-ministers-employment-generation-programme-pmegp/';
 if(!d&&en){
  if(/swot/.test(q))return 'SWOT groups internal strengths and weaknesses with external opportunities and threats. Generate a report and open SWOT for specific risks and responses.';
  if(/pmegp|subsid/.test(q))return 'PMEGP is a credit-linked subsidy for qualifying new businesses. Generate your report, then choose sector, area, age and category under Finance for a preliminary check.';
  if(/mudra/.test(q))return 'MUDRA is repayable business credit. Under Finance, enter the amount you need and any previous Tarun repayment to see the indicative band.';
  if(/capital|margin|budget/.test(q))return 'Available capital is your own contribution. Select a rupee amount or enter it manually. The example financing model divides this amount by 10% to estimate project size.';
 }
 if(d&&en&&/what.*(5 km|5km|catchment)|how.*(population|customers)/.test(q))return d.evidence?'The model multiplies 2011 district density ('+d.evidence.density+' per km²) by π × 5², capped at district population. The hypothetical customer share is '+(10+d.business.demand/10).toFixed(1)+'%. These are assumptions, not actual buyers.':w('nodata');
 if(d&&en&&/gross margin|profit margin|monthly profit|monthly income/.test(q))return 'Monthly operating estimate '+money(d.financial_analysis.estimated_annual_operating_margin/12)+' at a sample margin of '+d.business.margin+'%. This is a model estimate before verifying expenses and repayment.';
 if(d&&/second|third|fourth|first option|option [1-4]/.test(q)){
  const i=/second|option 2/.test(q)?1:/third|option 3/.test(q)?2:/fourth|option 4/.test(q)?3:0;
  const r=d.recommendations[i];
  return [businessName(r.name),w('setup')+' · '+money(r.capital),w('gap')+' · '+money(r.gap),en?r.reason:localTerm(r.opportunity)||w('validation'),w('altTitle')+' → '+businessName(r.name)].join('\n');
 }
}
