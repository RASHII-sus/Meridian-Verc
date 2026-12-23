/* Sends the homepage brief to the inquiry inbox. Field names and limits must match the inbox rules. */
(()=>{
const $=id=>document.getElementById(id);
const form=$('form'),out=$('out'),send=$('send'),receipt=$('receipt');
const endpoint='https://firestore.googleapis.com/v1/projects/meridian-518118/databases/(default)/documents/inquiries';
const preview=location.hostname==='127.0.0.1'||location.hostname==='localhost';
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
const EMAIL='officialrashid.biz@gmail.com',HINT=out.textContent,LIMIT=600;
const text=id=>$(id).value.trim();
let busy=false,previous='',id='';

/* The inbox has no fields for outreach method, batch size on a call, or shortlist, so they travel with the criteria */
function criteria(call){
 let t=text('criteria');
 if($('approach').selectedIndex)t+='\nOutreach: '+$('approach').value;
 if(call)t+='\nStart with: '+['3 accounts','15 accounts','40 accounts','Monthly research'][meridian.size()];
 if(!call&&meridian.size()===3&&$('volume').value)t+='\nEach month: '+$('volume').selectedOptions[0].textContent;
 const names=meridian.picks();
 for(let n=names.length;n;n--){
  const rest=names.length-n,line='\nSimilar to: '+names.slice(0,n).join(', ')+(rest?' and '+rest+' more':'');
  if(t.length+line.length<=LIMIT)return t+line;
 }
 return t;
}
function values(){
 const call=$('call').checked,size=meridian.size(),slot=Date.parse($('slot').value);
 return {
  name:text('name'),email:text('email').toLowerCase(),company:text('company'),
  kind:call?'Call':['Sample','Pilot','Pilot','Monthly'][size],
  market:text('market'),criteria:criteria(call),service:$('service').value,language:'English',
  time:call&&slot?new Date(slot).toISOString()+' '+zone:'',
  packageSize:call?'':['','15','40',''][size],
  source:('vercel-'+(new URLSearchParams(location.search).get('utm_source')||'direct')).replace(/[^a-z0-9_-]/ig,'').slice(0,40)
 };
}
/* Returns the first field that needs attention, with what to do about it */
function problem(){
 const call=$('call').checked;
 return [
  ['market',!text('market'),'Enter your target market.'],
  ['criteria',text('criteria').length<4,'Describe what makes a good fit.'],
  ['criteria',text('criteria').length>480,'Shorten what makes a good fit to 480 characters.'],
  ['name',!text('name'),'Enter your name.'],
  ['email',!/^[^\s@,;<>]+@[^\s@,;<>]+\.[a-z]{2,}$/i.test(text('email')),'Enter an email address I can reply to.'],
  ['company',!text('company'),'Enter your company or website.'],
  ['slot',call&&!(Date.parse($('slot').value)>Date.now()),'Choose a time in the future for the call.'],
  ['consent',!$('consent').checked,'Tick the box so I can use your details to reply.']
 ].find(x=>x[1]);
}
function clear(){form.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'))}
function update(){
 const call=$('call').checked;$('volumeRow').hidden=call||meridian.size()!==3;$('when').hidden=!call;$('slot').required=call;
 send.textContent=(preview?'Test: ':'')+(call?'Request a call':'Send brief');
}
$('zone').textContent=zone.replaceAll('_',' ')+' time. I’ll confirm by email before anything is booked.';
form.addEventListener('input',()=>{clear();update();if(!busy)out.textContent=HINT});
$('copy').onclick=async()=>{
 const v=values(),t=['Meridian research brief',v.kind+(v.packageSize?', '+v.packageSize+' accounts':''),v.name,v.company,v.email,v.time,v.service,v.market,v.criteria].filter(Boolean).join('\n');
 try{await navigator.clipboard.writeText(t);out.textContent='Copied. Nothing was sent. You can email it to '+EMAIL+'.'}
 catch{out.textContent='Your browser blocked copying. Email '+EMAIL+' instead.'}
};
const volume=new URLSearchParams(location.search).get('volume');if([...$('volume').options].some(o=>o.value===volume))$('volume').value=volume;
$('again').onclick=()=>{receipt.hidden=true;form.hidden=false;$('kind').focus()};
form.onsubmit=async e=>{
 e.preventDefault();if(busy||$('fax').value)return;
 clear();const bad=problem();
 if(bad){$(bad[0]).setAttribute('aria-invalid','true');out.textContent=bad[2];$(bad[0]).focus();return}
 if(preview&&!endpoint.startsWith('http://127.0.0.1:18887/')){out.textContent='Test inbox unavailable. Nothing was sent.';return}
 const v=values(),payload=Object.fromEntries(Object.entries(v).map(([k,x])=>[k,{stringValue:x}]));
 payload.pending=payload.consent={booleanValue:true};
 const body=JSON.stringify({fields:payload});
 if(previous!==body){previous=body;id=crypto.randomUUID()} // a retry of the same brief keeps its reference
 const ref=id.slice(0,8).toUpperCase();
 busy=true;form.setAttribute('aria-busy','true');for(const f of form.elements)f.disabled=true;out.textContent='Sending…';
 let sent=false;
 try{
  const r=await fetch(endpoint+'?documentId='+id,{method:'POST',headers:{'Content-Type':'application/json'},body,signal:AbortSignal.timeout(18000)});
  // 409 means an earlier attempt with this reference was already saved
  sent=r.ok||r.status===409;
 }catch{}
 busy=false;form.removeAttribute('aria-busy');for(const f of form.elements)f.disabled=false;
 if(!sent){out.textContent='I couldn’t confirm your brief arrived. Try again, or email '+EMAIL+' with reference '+ref+'.';return}
 receipt.querySelector('h3').textContent=preview?'Test brief saved':v.kind==='Call'?'Call requested':'Thanks, '+v.name.split(/\s+/)[0]+'.';
 receipt.querySelector('p').textContent='Reference '+ref+'. '+(preview?'Saved to the local test inbox only.':'I’ll reply to '+v.email+'.'+(v.kind==='Call'?' Please wait for my confirmation before adding the call to your calendar.':''));
 form.reset();previous='';meridian.refresh();update();out.textContent=HINT;
 form.hidden=true;receipt.hidden=false;receipt.focus();
};
update();
})();
