const govEl=id=>document.getElementById(id);
const indian=n=>n.toLocaleString('en-IN');
function tableAt(id,headers,rows){
 const t=document.createElement('table');t.className='finance-table';
 for(const [i,row] of [headers,...rows].entries()){
  const tr=t.insertRow();
  row.forEach(txt=>{const cell=document.createElement(i?'td':'th');cell.textContent=i||currentLang==='en'?txt:phrase(txt)||txt;tr.append(cell)});
 }
 govEl(id).replaceChildren(t);
}
function checkSupport(){
 const val=id=>govEl(id+'Gov').value;
 const cost=Number(val('cost')), loan=Number(val('loan')), area=val('area'), group=val('group'), m=val('sector')==='m';
 let pm='Choose a sector, area, age and category to estimate support.';
 if(!(cost>0))pm='Enter a positive project cost.';
 else if(val('age')==='No')pm='The published individual entry rule requires age above 18.';
 else if(val('sector')==='o')pm='Check trading restrictions and the eligible activity list with KVIC.';
 else if(val('sector')&&cost>(m?5000000:2000000))pm='Above the '+(m?'₹50 lakh manufacturing':'₹20 lakh service')+' subsidy cost ceiling. Ask KVIC about the excess.';
 else if(val('sector')&&cost>(m?1000000:500000)&&val('edu')!=='Yes')pm='Class VIII completion is required at this project size. Confirm your education above.';
 else if(area&&group&&val('sector')&&val('age')==='Yes'){
  const rate=(area==='r'?25:15)+(group==='s'?10:0);
  pm='Illustrative subsidy of ₹'+indian(Math.round(cost*rate/100))+' at '+rate+'% if all other conditions are met.';
 }
 govEl('pmeResult').textContent=pm;
 govEl('mudResult').textContent=loan<=0?'Enter the intended loan amount to see a borrowing band.':loan>2000000?'Above the ₹20 lakh PMMY ceiling.':loan>1000000&&val('prior')!=='Yes'?'Tarun Plus requires successful repayment of a previous Tarun loan.':'Amount falls in the '+(loan<=50000?'Shishu':loan<=500000?'Kishore':loan<=1000000?'Tarun':'Tarun Plus')+' band.';
}
govEl('support').oninput=()=>{checkSupport();localSupport()};
let reportNumber=0, activeReport;
function showEvidence(d){
 const same=activeReport===d;
 const savedCrop=govEl('cropSelect').value;
 activeReport=d;
 const seq=++reportNumber;
 const g=d.evidence;
 if(!same){
 govEl('costGov').value=d.business.capital;
 govEl('loanGov').value=Math.max(0,d.business.capital-d.finance.margin);
 document.querySelectorAll('#support select').forEach(s=>s.selectedIndex=0);
 }
 checkSupport();
 govEl('geoName').textContent=g?g.name+' district':'No district match. Choose a Maharashtra district for official data.';
 govEl('facts').hidden=!g;
 if(!g)return;
 govEl('geoPop').textContent=g.lakh.toFixed(1)+' lakh';
 govEl('geoDensity').textContent=indian(g.density)+' residents per km². Historical district average.';
 govEl('geoTotal').textContent=indian(g.total);
 govEl('geoMS').textContent=indian(g.micro)+' micro · '+indian(g.small)+' small · '+indian(g.medium)+' medium registrations.';
 govEl('geoRain').textContent=indian(g.rain)+' mm';
 govEl('geoWeek').textContent='Week ending 28 Oct 2026 · '+g.departure+'% departure from normal. Historical observation only.';
 govEl('geoTip').textContent=d.selected==='Rural Homestay'?'Ask nearby hosts for weekday and weekend bookings in both dry and rainy months before estimating occupancy.':d.selected==='Food Processing'?'District focus · '+g.product+'. Compare local supplier quotes with current mandi prices. Allow for weather-related transport delays.':'Use the district figures for context. Count similar shops on your actual sales route before estimating competition.';
 const menu=govEl('cropSelect');
 menu.replaceChildren(...[...new Set(g.archive.map(x=>x[0]))].map(c=>new Option(c,c)));
 menu.value=({Onions:'Onion',Tomatoes:'Tomato',Maize:'Maize',Oilseeds:'Soybean',Pulses:'Gram'})[g.product]||'Onion';
 if(same&&savedCrop)menu.value=savedCrop;
 menu.onchange=()=>tableAt('oldPrices',['Market','Weekly average'],g.archive.filter(x=>x[0]===menu.value).map(x=>[x[1],'₹'+indian(x[2])]));
 menu.onchange();
 const btn=govEl('liveCheck'), out=govEl('priceOutput');
 out.replaceChildren();btn.hidden=!g.prices_enabled;btn.disabled=false;
 govEl('latestNote').textContent=g.prices_enabled?'Check reported modal prices for the selected district. Check each arrival date. Results may be cached for 30 minutes.':'Daily feed is off. Open the official portal for recent prices or explore the dated archive below.';
 btn.onclick=async()=>{
  btn.disabled=true;out.textContent='Checking market reports…';
  try{
   const response=await fetch('/api/mandi/'+encodeURIComponent(g.key));
   const data=await response.json();
   if(seq!==reportNumber)return;
   if(data.rows?.length)tableAt('priceOutput',['Arrival','Market','Commodity / variety','Modal ₹'],data.rows.map(r=>[r.date,r.market,r.commodity+' / '+r.variety,indian(r.price)]));
   else out.textContent=data.message||'No reports available.';
  }catch{if(seq===reportNumber)out.textContent='Could not reach the price service.'}
  finally{if(seq===reportNumber)btn.disabled=false}
 };
}
document.querySelectorAll('.gov a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
