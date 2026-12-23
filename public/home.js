/* Homepage behaviour. The brief is sent by inquiry.js. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const YC='https://www.ycombinator.com/companies/industry/saas/new-york/hiring';

const examples=[
 {tab:'Web development',name:'The Rathbone Hotel',where:'London, UK',src:'https://www.rathbonehotel.co.uk/the-rathbone-rate/',from:'On their website',fact:'The hotel advertises a rate reserved for direct bookings.',angle:'A web agency could review where that rate appears in the mobile booking journey.',ask:'When guests compare rooms on mobile, where do they first see your direct booking rate?'},
 {tab:'Local SEO',name:'Sydney Implant Institute',where:'Sydney, Australia',src:'https://sydneyimplantinstitute.com.au/locations/nsw/sydney/',from:'On their website',fact:'The clinic publishes a dedicated Sydney location page.',angle:'A local SEO team could check whether treatment pages point patients to the right location.',ask:'When someone starts on an implant treatment page, how do they find the right clinic for a consultation?'},
 {tab:'B2B SaaS',name:'Marble',where:'New York, US',src:YC,from:'On Y Combinator',fact:'The listing describes restaurant inventory software.',angle:'Kitchen staff training is a possible angle. I’d check current roles before treating hiring as a signal.',ask:'How do new kitchen teams learn the inventory workflow during a busy service?'}
];

// name | signal | what to investigate | source
const sets={
'UK hotels':`rathbonehotel.co.uk|Direct-only rate, London|Compare direct rate against standard checkout|https://www.rathbonehotel.co.uk/the-rathbone-rate/
centralparkcollection.co.uk|Choice of booking benefit, London|Check benefit choice survives date changes|https://centralparkcollection.co.uk/offers/book-direct-benefits/
theacademyhotel.co.uk|Accommodation benefits, London|Test room-to-rate navigation|https://www.theacademyhotel.co.uk/pages/accommodation.html
theclermont.co.uk|Ticket incentive, London|Trace ticket eligibility to checkout|https://www.theclermont.co.uk/book-direct-benefits/
landmarklondon.co.uk|Membership prompt, London|Compare member and guest journeys|https://www.landmarklondon.co.uk/why-book-direct/
mandeville.co.uk|Direct offer, London|Check offer deep links|https://www.mandeville.co.uk/offers/book-direct/51-10/
oliverplazahotel.co.uk|Homepage promotion, London|Test mobile availability picker|https://www.oliverplazahotel.co.uk/
middletonsyork.co.uk|Room selection, York|Measure clicks from bedroom to booking|https://www.middletonsyork.co.uk/rooms-suites/bedrooms
hotelclementine.co.uk|Offer page, York|Check promotion expiry messaging|https://www.hotelclementine.co.uk/offers/
yorkminsterhotel.co.uk|Parking incentive, York|Review parking terms on mobile|https://www.yorkminsterhotel.co.uk/
judgeslodgingyork.co.uk|Exclusive rates, York|Check rate labels across devices|https://www.judgeslodgingyork.co.uk/?page_id=1274
marketstreethotel.co.uk|Booking perks, Edinburgh|Compare incentives on room cards|https://www.marketstreethotel.co.uk/
haymarket-hotel.co.uk|Benefit landing page, Edinburgh|Audit path back to date selection|https://www.haymarket-hotel.co.uk/offers/book-direct-benefits
scotsmanhotel.co.uk|Online booking, Edinburgh|Test return from external booking engine|https://scotsmanhotel.co.uk/
themurrayfieldhotel.co.uk|Reasons to book, Edinburgh|Check CTA placement after benefits|https://themurrayfieldhotel.co.uk/
placehotels.co.uk|Discount offer, Edinburgh|Verify discount in price summary|https://www.placehotels.co.uk/the-place
parliamenthouse-hotel.co.uk|Best rate message, Edinburgh|Check rate comparison visibility|https://parliamenthouse-hotel.co.uk/
haringtonshotel.co.uk|Breakfast incentive, Bath|Test breakfast inclusion in confirmation|https://haringtonshotel.co.uk/
themidlandhotel.co.uk|Dining discount, Manchester|Review dining terms before payment|https://www.themidlandhotel.co.uk/rooms
fortysevenmanchester.co.uk|Rate guarantee, Manchester|Check guarantee wording across rates|https://www.fortysevenmanchester.co.uk/`,
'Australian clinics':`sydneyimplantinstitute.com.au|Implant location page, Sydney|Check Sydney CBD location links|https://sydneyimplantinstitute.com.au/locations/nsw/sydney/
careimplants.com.au|Specialist positioning, Sydney|Compare specialist and consultation queries|https://careimplants.com.au/
sydneyperio.com.au|Periodontics practice, Sydney|Map referral search intent|https://sydneyperio.com.au/
dbimplantcentre.com.au|Implant clinic page, Sydney|Audit local business details|https://dbimplantcentre.com.au/sydney-location/
fixedteethaustralia.com.au|Full-mouth service, Sydney|Check clinic vs treatment canonical URLs|https://fixedteethaustralia.com.au/clinic-location/sydney/
macquariestreetdental.com.au|Implant service page, Sydney|Review local service title|https://www.macquariestreetdental.com.au/dental-implants
aboutsmiles.com.au|Multi-clinic service, Sydney|Map branches to service pages|https://aboutsmiles.com.au/services/dental-implants/
sydneyimplantstudio.com.au|Multiple teeth topic, Sydney|Check single vs multiple intent|https://sydneyimplantstudio.com.au/
sydneylifelongdental.com.au|Implant dentistry page, Sydney|Review clinician profile links|https://sydneylifelongdental.com.au/dental-implants/
sdai.com.au|CBD implant clinic, Sydney|Compare CBD and city search results|https://www.sdai.com.au/
accentdental.com.au|Single and multiple implant options, Perth|Check topic overlap|https://accentdental.com.au/dental-implants
miadentalcentre.com.au|Implant pricing guide, Perth|Review price page freshness|https://www.miadentalcentre.com.au/dental-implant-cost-perth/
dentalosogentle.com.au|Implant clinic with two locations, Perth|Inspect branch navigation|https://dentalosogentle.com.au/services/dental-implants/
perthprimedental.com.au|Implants among general services, Perth|Compare homepage and service intent|https://perthprimedental.com.au/
belmontdental.com.au|Implant price page, Perth|Check local price snippets|https://www.belmontdental.com.au/dental-implants-perth/
bentleyplazadental.com.au|Implant cost and options, Perth|Review cost FAQ structure|https://www.bentleyplazadental.com.au/dental-implants-perth-cost
perthdentalimplantcentre.com.au|Applecross implant clinic, Perth|Compare suburb and Perth terms|https://www.perthdentalimplantcentre.com.au/
perthcitydental.com.au|Implant service page, Perth|Check city service breadcrumbs|https://www.perthcitydental.com.au/service/dental-implants/
dentalimplants-perth.com.au|Implant process guide, Perth|Map process guide to consultation page|https://www.dentalimplants-perth.com.au/process
mindariequinnsdental.com.au|Implant price positioning, Perth|Review suburb and pricing intent|https://www.mindariequinnsdental.com.au/dental-implants-perth/`,
'US SaaS':`Marble|Restaurant inventory|Kitchen workflow training|${YC}
Auctor|Software implementation|Implementation playbooks|${YC}
Ryvn|Deployment tooling|Developer onboarding labs|${YC}
PointOne|Automated time entry|Time capture adoption|${YC}
Greenboard|Financial compliance|Reviewer onboarding|${YC}
Trayd|Construction payroll|Field team setup|${YC}
Converge|Advertising automation|Campaign handoff training|${YC}
Clearest Health|Revenue recovery|Claim review onboarding|${YC}
Concourse|Enterprise finance|Analyst enablement|${YC}
Haven|Property management|Property setup guides|${YC}
Orchid|Health records|Practice onboarding|${YC}
Tennr|Healthcare administration|Referral workflow guides|${YC}
Metal|Proprietary data|Data source setup|${YC}
Clad|Utility project billing|Project handoff training|${YC}
Hadrius|Financial compliance|Policy rollout training|${YC}
Chariot|Donor infrastructure|Partner activation|${YC}
Arpari|Treasury management|Bank connection guides|${YC}
Cinder|Content moderation|Reviewer consistency|${YC}
Coast|Product demos|Sales demo certification|${YC}
Stardex|Recruiting CRM|Recruiter ramp time|${YC}`};
const all=Object.entries(sets).flatMap(([set,t])=>t.split('\n').map(l=>{const [name,sig,act,src]=l.split('|');return {set,name,sig,act,src}}));


const extra=[
 {at:[-.14,51.52],city:'London',url:'rathbonehotel.co.uk',who:'Independent hotels in London',want:'Direct booking offers, with the offer page and a mobile booking question.',not:'Chain hotels.'},
 {at:[151.21,-33.87],city:'Sydney',url:'sydneyimplantinstitute.com.au',who:'Multi-location dental clinics in Australia',want:'Service information compared across locations, with a source for each observation.',not:'Anything uncertain, unless it’s flagged.'},
 {at:[-74,40.71],city:'New York',url:'ycombinator.com',who:'US software companies hiring customer success leads',want:'Recent roles that mention onboarding or implementation, with a likely buyer role.',not:'Closed positions.'}
];
examples.forEach((e,i)=>Object.assign(e,extra[i]));
['your direct booking rate','your Sydney clinic page','your restaurant inventory software'].forEach((t,i)=>examples[i].topic=t);

const steps=[['You send a brief','One market, one signal, who to leave out'],['I find the evidence','A public page that supports the match'],['I write the question','Specific enough to start a conversation'],['You get the row','Laid out to match your CRM columns']];

const pilot='$5 per account, in USD. Agreed targeting and exclusions, public sources, fit notes and an opening question for every account, delivered as a spreadsheet.';
const sizes=[
 {n:'3 accounts',c:3,cost:'Free',kind:'3 accounts, free',incl:'Source links and fit notes for three accounts, with one example opening question. Check the fit before you commit.',go:'Request samples'},
 {n:'15 accounts',c:15,cost:'$75',kind:'15 accounts, $75',incl:pilot,go:'Discuss 15 accounts'},
 {n:'40 accounts',c:40,cost:'$200',kind:'40 accounts, $200',incl:pilot,go:'Discuss 40 accounts'},
 {n:'Every month',c:40,cost:'Quoted',kind:'Monthly research',incl:'Everything in a pilot, at a volume and schedule that suit you. Previous picks are excluded, columns match your CRM and we review the targeting after each batch.',go:'Get a monthly quote'}
];

const faqs=[
['Start','What comes with the free sample?','I’ll review your target market first. If there’s a fit, I’ll prepare three example accounts with source links, fit notes and one sample opening question.'],
['Start','What do you need from me?','Describe your offer, one market, a must-have signal and any exclusions. One example of an ideal customer helps.'],
['Start','Can we discuss the brief on a call?','Yes. Tick the call option in the brief and suggest a time. I’ll confirm by email.'],
['Start','Can you research another niche?','Choose Other in the brief and explain who you sell to. I’ll check whether the evidence is available before quoting.'],
['Research','What counts as an account?','One business matching the agreed criteria. We decide up front whether branches or subsidiaries count separately.'],
['Research','How do you check relevance?','I compare each company against the brief and link the page that supports the observation. Questions for outreach are labelled separately.'],
['Research','Are the sample businesses your clients?','No. They illustrate the method. A public signal alone tells us little about budget or willingness to buy.'],
['Research','Do you verify email addresses?','The standard package covers companies. We can agree on contact research separately. I flag unconfirmed details and never promise delivery.'],
['Research','Can you exclude existing customers?','Yes. Once we agree on a project, we can arrange a domain-only exclusion list. Keep private CRM exports out of the form.'],
['Pricing','How much does each account cost?','Both fixed pilots work out to $5 per account in USD. Monthly batches are quoted separately.'],
['Pricing','When do I pay?','Submitting a brief is free. We agree on scope, timing and payment terms in writing before paid work begins.'],
['Pricing','What if an account misses the brief?','Send the row and the criterion it misses. We’ll check it against the agreed scope and resolve corrections under the project terms.'],
['Delivery','How quickly can I get a list?','Timing depends on the market and how specific the criteria are. I confirm a delivery date after reviewing the brief.'],
['Delivery','Can I use the file in my CRM?','Yes. Tell me your column names before work begins so we can agree on the spreadsheet layout.'],
['Delivery','Can I export the examples?','Yes. Keep the ones you want and copy your shortlist as CSV. Only examples you add to a submitted brief are shared.'],
['Delivery','Do you send the outreach?','The standard service ends with research and opening questions. You control who receives a message and when.'],
['Delivery','Do you guarantee appointments?','No. Meetings depend on your offer, timing and follow-up. Review the sample before deciding whether to pay.'],
['Delivery','Can we work together every month?','Yes. We can agree on a batch size, delivery schedule and exclusions, then use your feedback to refine the next batch.']
];

const fields=['service','approach','market','criteria','name','email','company','call','consent'];
const st={ex:0,step:0,fs:0,fa:{},plan:false,set:'UK hotels',open:false,picks:[],size:0,view:'deck',seen:{},topic:'Start',f:{}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hover=matchMedia('(hover:hover)').matches;
let still=calm;
const seg=(list,on,key)=>list.map((t,i)=>`<button type="button" data-${key}="${i}" aria-pressed="${on===i}">${t}</button>`).join('');
const focus=(box,sel)=>box.querySelector(sel)?.focus({preventScroll:true});

/* Dotted land: one bit per dot, rows every 2 degrees of latitude */
const LAND=atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAIAAAAAAHAAAAAAAAAAAAABgAAAAAAcAAAAAAAAAAAABAIAAAAAAD4AAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAAAAAA4AYAAAAAAB+AAAAAAAAAAAAAeAAAAAAAAAP8AAAACAAAAAAMD+AAAAAAAAAH+AAAAB4AAAAAD5/wAAAAAAAAAf8AAAAH4AAAAAH//wAAAAAAAAAP/AAAAD+AAAAAB//+AAAAAAAAAA/8AAAAP8AAAAAB//8AAAAAAAAAA/+AAAAH/jAAAAA///AAAAAAAAAAH/+AAAAf8MAAAAB//4AAAAAAAAAAH/+AAAA/8GAAAAAP/8AAAAAAAAAAD//gAAAP/xgAAAAA/+AAIAAAAAAAA//+AAAA//jAAAAAA/MAAAAAAAAAAB//+AAAA//xAAAAAAXEAAAAAAAAAAA///gAAAP/4AAAAAAAgAAAAAAAAAAAP//8AAAB//AAAAAAAABAAAAAAAAAAD///wAAAP/4AAAAAMADoAAAAAAAAAAP///gAAA//gAAAAAAAHoAAAAAAAAAAf//8AAAB//gAAAAEBgfAAAAAAAAAAAf//gAAAD//wAAAAMdAoAAAAAAAAAAAf/8AAAAD//4AAAAY9EAAAAAAAAAAAAP/8AAAAD//8AAAAUcAAAAAAAAAAAAAH/8AAAAD//+AAAAoMAAAAAAAAAAAAAH/wAAA/f//+AAAAQEAAAAAAAAAAAABf8AAAH////8AAQCADAAAAAAAAAAAAQ/AAAA/////wAMARBQAAAAAAAAAAAGCAAAAf////gADgA4CAAAAAAAAAAAHAAAAAH////uABwB8CAAAAAAAAAAAsAAAAAH////PADwL4EAAAAAAAAAAP4IQAAAf///5/APg/AgAAAAAAAAAHxBAAAAH///8/wH4fgAAAAAAAAAADwCAAAAH///9/4f+/4AAAAAAAAAAPAAAAAAf///v+H///0AAAAAAAAAPwAAAAAH///v5////4AAAAAAAAAfgQAAAAP//++f////gAAAAAAAAX/sAAAAB/////////wAAAAAAAA//8AAAAD/7B//////EAAAAAAAP//gAAAA/gA/////+GAAAAAAB///AAAAAeAH/////iMAAAAAA///AAAAHBl/z///+IQAAAAAH//8AAAB4Pf5////cIAAAAAP//8AAAHxOTn////gAAAAAD//+gAAB68O/////kAAAAA///4AAAf/Pf////gAAAAB///MAAP///////wAAAAP//8QAAP///////AAAAD//fwADv//////4QAAD//v4ABD//////xgAgP/58AARH////+BABA/+HgAAJ/////BAOP/wwAAHX////8gP//hBgA7/////sD//pjCB/////////yPMD3////z/12eAPf///x5dc/AYH//gAc4+AAf8wAIg+AEOAACh8AIxABP4gAAAPgBAAeAAA=');

/* 3D globe (three.js) */
function globe3d(){
 const T=THREE,c=$('globe'),R=Math.PI/180,D=5.2;
 const gl=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});gl.setPixelRatio(Math.min(devicePixelRatio||1,2));
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,30),earth=new T.Group();sc.add(earth);
 const v=(lo,la,k=1)=>new T.Vector3(Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R),Math.cos(la*R)*Math.cos(lo*R)).multiplyScalar(k);
 const up=new T.Vector3(0,1,0);
 sc.add(new T.AmbientLight(0xffffff,.42));
 const sun=new T.DirectionalLight(0xfff0e0,.78);sun.position.set(-1.6,2.2,4);sc.add(sun);
 const rim=new T.DirectionalLight(0xcbb2f2,.45);rim.position.set(3,-1,-1.5);sc.add(rim);
 earth.add(new T.Mesh(new T.SphereGeometry(1,72,48),new T.MeshLambertMaterial({color:0x34194a})));
 // land as raised studs
 const spots=[];let b=0;
 for(let la=-58;la<=82;la+=2){const n=Math.round(180*Math.cos(la*R));for(let i=0;i<n;i++,b++)if(LAND.charCodeAt(b>>3)>>(7-(b&7))&1)spots.push(v(-180+360*i/n,la))}
 const studs=new T.InstancedMesh(new T.CylinderGeometry(.0072,.0092,.02,8),new T.MeshLambertMaterial({color:0xffb06e}),spots.length),o=new T.Object3D();
 spots.forEach((p,i)=>{o.position.copy(p).multiplyScalar(1.006);o.quaternion.setFromUnitVectors(up,p);o.updateMatrix();studs.setMatrixAt(i,o.matrix)});earth.add(studs);
 // graticule
 const net=[];const seg2=(a,b2)=>net.push(a,b2);
 for(let m=-180;m<180;m+=15)for(let a=-88;a<88;a+=4)seg2(v(m,a,1.002),v(m,a+4,1.002));
 for(let a=-75;a<=75;a+=15)for(let m=-180;m<180;m+=5)seg2(v(m,a,1.002),v(m+5,a,1.002));
 earth.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(net),new T.LineBasicMaterial({color:0x68477c})));
 // the chosen meridian
 const line=[];for(let a=-88;a<=88;a+=4)line.push(v(0,a,1.012));
 const mer=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(line),90,.0085,8),new T.MeshBasicMaterial({color:0xffe353}));earth.add(mer);
 // city towers
 const world=c.parentNode,towers=examples.map((e,i)=>{
  const g=new T.Group(),m=new T.MeshLambertMaterial({color:0xcbb2f2}),p=v(...e.at);
  const rod=new T.Mesh(new T.CylinderGeometry(.013,.02,1,12),m),ball=new T.Mesh(new T.SphereGeometry(.036,20,14),m);rod.position.y=.5;g.add(rod,ball);
  g.position.copy(p);g.quaternion.setFromUnitVectors(up,p);earth.add(g);
  const b=document.createElement('button');b.className='pin';b.type='button';b.textContent=e.city;b.onclick=()=>choose(i);world.insertBefore(b,$('acct'));
  return {rod,ball,m,b,p,h:.06};
 });
 // routes with research sheets travelling along them
 const cv=document.createElement('canvas');cv.width=48;cv.height=62;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,48,62);x.fillStyle='#24112e';x.fillRect(8,9,26,6);x.fillStyle='#ffe353';x.fillRect(8,22,32,12);x.fillStyle='#cfc3d4';x.fillRect(8,42,32,4);x.fillRect(8,50,22,4);
 const paper=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),side:T.DoubleSide});
 const routes=[[0,1],[1,2],[2,0]].map(([i,j],k)=>{
  const a=towers[i].p,z=towers[j].p,pts=[],ang=a.angleTo(z);
  for(let t=0;t<=1.001;t+=.04){const q=a.clone().multiplyScalar(Math.sin((1-t)*ang)).addScaledVector(z,Math.sin(t*ang)).normalize();pts.push(q.multiplyScalar(1.03+.17*Math.sin(Math.PI*t)))}
  const cu=new T.CatmullRomCurve3(pts);earth.add(new T.Mesh(new T.TubeGeometry(cu,70,.004,6),new T.MeshBasicMaterial({color:0xcbb2f2})));
  return [0,.5].map(off=>{const s=new T.Mesh(new T.PlaneGeometry(.085,.11),paper);earth.add(s);return {s,cu,off:off+k*.17,sp:.1/ang}});
 }).flat();
 let lon=-75,lat=8,W=0,t0=0,from=null,seen=true,raf=0,px=0,py=0,tx=0,ty=0,spin=0,clock=0,last=0,drag=null;
 function frame(now){
  raf=0;const dt=Math.min(.05,(now-last)/1000||0);last=now;let busy=false;
  if(from){const k=still?1:Math.min(1,(now-t0)/1500),z=k<.5?4*k*k*k:1-(-2*k+2)**3/2;lon=from[0]+from[2]*z;lat=from[1]+(from[3]-from[1])*z;cam.position.z=D+Math.sin(Math.PI*k)*1.1;if(k===1)from=null;else busy=true}
  if(!drag&&Math.abs(spin)>.02){lon+=spin;spin*=.94;busy=true}
  if(!still){clock+=dt;px+=(tx-px)*.07;py+=(ty-py)*.07}
  earth.rotation.set((lat+py*4)*R,-(lon+px*3)*R,0);
  mer.rotation.y=examples[st.ex].at[0]*R;
  sun.position.x=-1.6+px*2.2;
  routes.forEach(q=>{const u=(clock*q.sp+q.off)%1,k=Math.min(1,Math.sin(Math.PI*u)*3);q.s.position.copy(q.cu.getPointAt(u));q.s.lookAt(earth.localToWorld(q.s.position.clone()).add(new T.Vector3(.25,.3,1)));q.s.scale.setScalar(Math.max(.001,k))});
  earth.updateMatrixWorld();
  towers.forEach((q,i)=>{const on=i===st.ex,h=on?.17:.06;q.h+=(h-q.h)*(still?1:.12);if(Math.abs(h-q.h)>.002)busy=true;
   q.rod.scale.y=q.h;q.ball.position.y=q.h;q.ball.scale.setScalar(on?1.25:.8);q.m.color.set(on?0xffe353:0xcbb2f2);
   const w=earth.localToWorld(q.p.clone().multiplyScalar(1+q.h)),front=w.z>.16;w.project(cam);
   q.b.style.transform=`translate(${c.offsetLeft+(w.x+1)/2*W+16}px,${c.offsetTop+(1-w.y)/2*W-17}px)`;q.b.style.opacity=front?1:0;q.b.style.visibility=front?'':'hidden';q.b.setAttribute('aria-pressed',on)});
  gl.render(sc,cam);
  if(seen&&(!still||busy))kick();
 }
 const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 cam.position.z=D;
 const sized=new ResizeObserver(()=>{W=c.clientWidth;gl.setSize(W,W,false);kick()});sized.observe(c);
 const watch=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)kick()});watch.observe(c);
 if(hover)$('content').querySelector('.hero').onpointermove=e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1};
 c.onpointerdown=e=>{drag=[e.clientX,e.clientY];from=null;cam.position.z=D;spin=0;c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!drag)return;spin=-(e.clientX-drag[0])*.28;lon+=spin;lat=Math.max(-65,Math.min(65,lat+(e.clientY-drag[1])*.28));drag=[e.clientX,e.clientY];kick()};
 c.onpointerup=c.onpointercancel=()=>{drag=null;if(still)spin=0;kick()};
 return {kick,go(){const t=examples[st.ex].at;from=[lon,lat,((t[0]-lon+540)%360+360)%360-180,t[1]-27*(t[1]>0?1:.95)];t0=performance.now();spin=0;kick()}};
}

/* Flat fallback when WebGL is not available */
function globe2d(){
 const old=$('globe'),c=old.cloneNode();old.replaceWith(c);document.querySelectorAll('.pin:not(section)').forEach(b=>b.remove());
 const g=c.getContext('2d'),R=Math.PI/180,dots=[],raw=LAND;let b=0;
 for(let la=-58;la<=82;la+=2){const n=Math.round(180*Math.cos(la*R));for(let i=0;i<n;i++,b++)if(raw.charCodeAt(b>>3)>>(7-(b&7))&1)dots.push([(-180+360*i/n)*R,Math.sin(la*R),Math.cos(la*R)])}
 let lon=-60,lat=10,W=0,r=0,raf=0;
 const TILT=27;
 const proj=(lo,s,k)=>{const d=lo-lon*R,cd=Math.cos(d),sl=Math.sin(lat*R),cl=Math.cos(lat*R);return [W/2+r*k*Math.sin(d),W/2-r*(cl*s-sl*k*cd),sl*s+cl*k*cd]};
 const at=(lo,la)=>proj(lo*R,Math.sin(la*R),Math.cos(la*R));
 function path(pts){g.beginPath();let on=0;for(const p of pts){const q=at(...p);if(q[2]>0){on?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);on=1}else on=0}g.stroke()}
 function draw(){
  g.clearRect(0,0,W,W);
  const h=W/2;
  g.fillStyle='#24112e';g.beginPath();g.arc(h,h,r,0,7);g.fill();
  g.lineWidth=1;g.strokeStyle='#5a3c6e';
  for(let m=-180;m<180;m+=15){const p=[];for(let a=-90;a<=90;a+=4)p.push([m,a]);path(p)}
  for(let a=-60;a<=75;a+=15){const p=[];for(let m=-180;m<=180;m+=4)p.push([m,a]);path(p)}
  for(const d of dots){const q=proj(...d);if(q[2]>.03){g.fillStyle=q[2]>.62?'#ffb27a':q[2]>.32?'#e88443':'#9c5a4a';g.beginPath();g.arc(q[0],q[1],r*(.0035+.0068*q[2]),0,7);g.fill()}}
  const e=examples[st.ex],m=[];for(let a=-90;a<=90;a+=2)m.push([e.at[0],a]);
  g.strokeStyle='#ffe353';g.lineWidth=3;path(m);
  examples.forEach((x,i)=>{const q=at(...x.at);if(q[2]<.05)return;const on=i===st.ex;
   g.fillStyle=on?'#ffe353':'#cbb2f2';g.strokeStyle='#24112e';g.lineWidth=4;g.beginPath();g.arc(q[0],q[1],on?11:8,0,7);g.stroke();g.fill();
   g.font=`${on?700:600} ${on?20:16}px "Mona Sans",Arial`;const w=g.measureText(x.city).width;
   const X=q[0]+18,Y=q[1]+6;g.fillStyle=on?'#ffe353':'#cbb2f2';g.beginPath();g.roundRect(X,Y-20,w+18,29,5);g.fill();g.fillStyle='#24112e';g.fillText(x.city,X+9,Y)});
 }
 function go(){
  cancelAnimationFrame(raf);const t=examples[st.ex].at,a=lon,b0=lat,dl=((t[0]-lon+540)%360+360)%360-180,to=t[1]-TILT*(t[1]>0?1:.95),t0=performance.now();
  if(calm){lon=a+dl;lat=to;return draw()}
  const f=n=>{const k=Math.min(1,(n-t0)/1300),z=k<.5?4*k*k*k:1-(-2*k+2)**3/2;lon=a+dl*z;lat=b0+(to-b0)*z;draw();if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);
 }
 const sized=new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;r=W*.42;c.width=c.height=W*d;g.setTransform(d,0,0,d,0,0);draw()});sized.observe(c);
 let drag=null;
 c.onpointerdown=e=>{cancelAnimationFrame(raf);drag=[e.clientX,e.clientY,lon,lat,0];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];drag[4]=Math.max(drag[4],Math.hypot(x,y));lon=drag[2]-x*.3;lat=Math.max(-70,Math.min(70,drag[3]+y*.3));draw()};
 c.onpointerup=e=>{if(drag&&drag[4]<6){const o=c.getBoundingClientRect(),i=examples.findIndex(x=>{const q=at(...x.at);return q[2]>0&&Math.hypot(q[0]-(e.clientX-o.left),q[1]-(e.clientY-o.top))<30});if(i>=0)choose(i)}drag=null};
 c.onpointercancel=()=>drag=null;
 document.fonts?.ready.then(()=>draw());
 return {go,kick(){}};
}
let globe;try{globe=globe3d()}catch{globe=globe2d()}

function drawExample(){
 document.querySelectorAll('[data-tabs]').forEach(t=>t.innerHTML=seg(examples.map(e=>e.tab),st.ex,'i'));
 const e=examples[st.ex];
 $('acct').innerHTML=`<h2>${e.name}</h2><p class="where">${e.where}</p><dl><div><dt>${e.from}</dt><dd><mark>${e.fact}</mark></dd></div><div><dt>What to ask</dt><dd class="ask">${e.ask}</dd></div></dl><p class="note"><a href="${e.src}">Check the source</a>. Example only, not a client.</p>`;
 drawStage();globe.go();
}
const pages=[
 `<rect width="360" height="150" fill="#cbb2f2"/><path d="M0 150V96l70-52 62 48 74-72 154 84v46z" fill="#3d2150"/><rect y="168" width="210" height="16" fill="#24112e"/><rect y="196" width="330" height="8" fill="#ddd5e0"/><rect y="212" width="290" height="8" fill="#ddd5e0"/><rect y="238" width="250" height="52" rx="4" fill="#ffe353"/><rect x="16" y="252" width="180" height="10" fill="#24112e"/><rect x="16" y="270" width="120" height="7" fill="#24112e"/>`,
 `<rect width="150" height="16" fill="#24112e"/><rect y="28" width="220" height="8" fill="#ddd5e0"/><rect y="54" width="360" height="160" fill="#e6d9fa"/><path d="M0 170c100-50 150 30 360-50v94H0z" fill="#3d2150"/><path d="M0 100c120 30 200-40 360-10M120 54c10 60-20 80 0 110M260 54c-10 50 20 60 10 90" stroke="#fff" stroke-width="7" fill="none"/><path d="M190 140c-20-28-24-36-24-46a24 24 0 0 1 48 0c0 10-4 18-24 46z" fill="#f47b2a"/><circle cx="190" cy="94" r="9" fill="#fff"/><rect y="232" width="220" height="52" rx="4" fill="#ffe353"/><rect x="16" y="246" width="150" height="10" fill="#24112e"/><rect x="16" y="264" width="100" height="7" fill="#24112e"/>`,
 `<rect width="170" height="16" fill="#24112e"/>${[0,1,2].map(i=>`<g transform="translate(0 ${38+i*86})"><rect width="360" height="74" rx="5" fill="${i===1?'#ffe353':'#f1ebf4'}"/><rect x="14" y="14" width="46" height="46" rx="8" fill="${['#cbb2f2','#f47b2a','#3d2150'][i]}"/><rect x="76" y="20" width="110" height="11" fill="#24112e"/><rect x="76" y="42" width="${[210,240,180][i]}" height="8" fill="${i===1?'#24112e':'#cfc3d4'}"/></g>`).join('')}`];
function drawStage(){
 const e=examples[st.ex],s=st.step;
 $('steps').innerHTML=steps.map(([a,b],i)=>`<li><button type="button" data-n="${i}" aria-pressed="${i===s}"><b>${i+1}</b><strong>${a}</strong><span>${b}</span></button></li>`).join('');
 $('stage').innerHTML=[
  ()=>`<div class="card memo"><h3>${e.who}</h3><dl><div><dt>Look for</dt><dd>${e.want}</dd></div><div><dt>Leave out</dt><dd>${e.not}</dd></div></dl></div>`,
  ()=>`<div class="card web"><div class="bar"><i></i><i></i><i></i><span>${e.url}</span></div><div class="pg"><svg viewBox="0 0 360 292" aria-hidden="true">${pages[st.ex]}</svg><div class="found"><p class="fact"><mark>${e.fact}</mark></p><p>${e.angle}</p><p class="note"><a href="${e.src}">Open the real page</a>. The drawing is only a sketch.</p></div></div></div>`,
  ()=>`<div class="say"><q>${e.ask}</q><p>It asks how things work today, so the prospect can explain it in their own words.</p><button class="btn" type="button" data-copy>Copy question</button></div>`,
  ()=>`<div class="card grid"><table><thead><tr><th>Company</th><th>Public signal</th><th>Opening question</th></tr></thead><tbody><tr class="new"><td>${e.name}</td><td data-l="Public signal">${e.fact}</td><td data-l="Opening question">${e.ask}</td></tr>${[70,55,80,62].map(w=>`<tr class="gh" aria-hidden="true"><td><i style="width:${w}%"></i></td><td><i></i><i style="width:${w}%"></i></td><td><i></i><i style="width:${100-w/2}%"></i></td></tr>`).join('')}</tbody></table></div>`
 ][s]();
}
/* Holds a section in view while scrolling steps through its content, then lets it go.
   It is ordinary page scrolling over a sticky box: the track is taller than the box by one stretch per step. */
function holder({wide,narrow,count,stretch,set}){
 let track,box,each=0,width=0,quiet=0;
 const size=new ResizeObserver(()=>box.style.setProperty('--h',box.offsetHeight+'px'));
 const past=()=>parseFloat(getComputedStyle(box).top)-track.getBoundingClientRect().top;
 const me={on:false,
  place(on){
   const [t,b]=(innerWidth>980?wide:narrow).map(q=>document.querySelector(q));
   if(track&&(t!==track||!on)){track.classList.remove('track');box.classList.remove('held');size.disconnect()}
   if(on&&(t!==track||!me.on)){t.classList.add('track');b.classList.add('held');b.style.setProperty('--h',b.offsetHeight+'px')}
   track=t;box=b;if(on)size.observe(b);me.on=on;
   if(!each||width!==innerWidth){each=stretch();width=innerWidth} // ignore height changes from a phone's address bar
   t.style.setProperty('--travel',each*count()+'px');
  },
  inside(){const p=me.on?past():-1;return p>=0&&p<=each*count()},
  update(){if(me.on&&performance.now()>quiet)set(Math.max(0,Math.min(count()-1,Math.floor(past()/each))))},
  /* After a click, move the page to the matching step. The box is held, so nothing appears to jump */
  sync(n){
   if(!me.on)return;const p=past(),held=me.inside();if(!held&&!n)return;
   if(!held)quiet=performance.now()+900;
   scrollTo({top:scrollY-p+each*(n+.5),behavior:held?'instant':'smooth'});
  },
  top(){scrollBy({top:-past(),behavior:'instant'})}
 };
 return me;
}
const finderHold=holder({wide:['#finder','#finder .hold'],narrow:['#turn','#scene'],count:()=>4,stretch:()=>Math.round(innerHeight*.42),set:n=>{if(n!==st.fs){st.fs=n;drawFinder('scroll')}}});
const deckHold=holder({wide:['#research','#research .hold'],narrow:['#deckrun','#deckbox'],count:()=>inSet().length+1,stretch:()=>90,set:n=>browse(n)});
const listed=()=>st.view==='list'||!!$('find').value.trim();

/* Expands or collapses a list smoothly */
function grow(el,change){
 const a=el.offsetHeight;change();const b=el.offsetHeight;if(still||a===b)return;
 el.animate([{height:a+'px',overflow:'hidden'},{height:b+'px',overflow:'hidden'}],{duration:320,easing:'cubic-bezier(.3,.8,.3,1)'});
}

/* Service finder */
const qs3=[
 {k:'svc',label:'You sell',q:'What do you sell?',o:[['Web development','Sites, redesigns, booking flows'],['Local SEO','Local search for multi-site firms'],['B2B SaaS','Software for a specific team'],['Something else','Tell me and I’ll check the niche']]},
 {k:'app',label:'You reach by',q:'How do you reach new clients?',o:[['Cold email','Short, written, one to one'],['Phone calls','A live conversation'],['LinkedIn messages','Brief and personal'],['Not sure yet','Start from the question']]},
 {k:'vol',label:'You want',q:'What would help most right now?',o:[['A quick test','See three accounts first'],['One campaign','A focused list to work through'],['A wider list','More accounts, same market'],['A steady supply','New accounts every month']]}
];
const formSvc=['Web development','SEO','B2B SaaS','Other'];
function message(f){
 const e=examples[f.svc]||null,a=f.app;
 if(!e)return `<div class="cap">Your opening question</div><p>I’d write this around your niche. Tell me who you sell to and I’ll check that the evidence is public before quoting.</p>`;
 return [
  `<div class="cap">New email</div><p class="sub">Subject: A question about ${e.topic}</p><p>Hello,<br>I was looking at ${e.topic}. ${e.ask}</p>`,
  `<div class="cap">Call opener</div><p>“Hello, I’m calling with one question about ${e.topic}. ${e.ask}”</p>`,
  `<div class="cap">LinkedIn message</div><p>I came across ${e.topic}. ${e.ask}</p>`,
  `<div class="cap">Your opening question</div><p>${e.ask}</p>`][a];
}
let settle=0;
function drawFinder(move){
 const faces=[...$('cube').children],a=st.fa;
 qs3.forEach((q,i)=>{faces[i].innerHTML=`<h3 tabindex="-1">${q.q}</h3><div class="ans">${q.o.map(([t,d],j)=>`<button type="button" data-a="${i}-${j}" aria-pressed="${a[q.k]===j}"><strong>${t}</strong><span>${d}</span></button>`).join('')}</div>${i?'<button class="back" type="button" data-f="'+(i-1)+'">Back</button>':''}`});
 /* Until all three are answered, the result shows an example */
 const ready=qs3.every(q=>a[q.k]!==undefined);
 {const a={svc:0,app:0,vol:0,...st.fa},e=examples[a.svc],z=sizes[a.vol];
 faces[3].innerHTML=`<h3 tabindex="-1">${ready?'Here’s what you’d get':'An example plan'}</h3><div class="plan"><div class="msg">${message(a)}</div><dl><div><dt>Start with</dt><dd class="big">${z.n}</dd><dd>${z.cost}${a.vol===3?' after we agree the volume':''}</dd></div><div><dt>I’d look for</dt><dd>${['Offers that may get lost in the booking journey','Branches with their own location pages','Listings that point to a task you solve','Public evidence that fits your niche'][a.svc]}</dd></div>${e?`<div><dt>Example company</dt><dd>${e.name}, ${e.city}</dd></div><div><dt>Read more</dt><dd><a href="/${['web-development','seo','saas'][a.svc]}.html">${e.tab} research</a></dd></div>`:''}</dl></div><div class="acts">${ready?'<button class="btn" type="button" data-use>Use this plan</button><button class="back" type="button" data-f="0">Change my answers</button>':`<button class="btn" type="button" data-f="${qs3.findIndex(q=>a[q.k]===undefined)}">Answer to make it yours</button>`}</div>`}
 faces.forEach((f,i)=>f.inert=i!==st.fs);
 $('sofar').innerHTML=qs3.map((q,i)=>{const n=a[q.k];return `<li class="${n===undefined?'':'done'}"><button type="button" data-f="${i}" ${n===undefined&&i>st.fs?'disabled':''}><span>${q.label}</span><strong>${n===undefined?'':q.o[n][0]}</strong><i></i></button></li>`}).join('');
 {const c=$('cube');if(c.classList.contains('flat')&&move){c.classList.add('snap');c.classList.remove('flat');void c.offsetWidth;c.classList.remove('snap')}c.style.setProperty('--turn',st.fs);fit();clearTimeout(settle);settle=setTimeout(()=>{c.classList.add('snap','flat');void c.offsetWidth;c.classList.remove('snap')},move&&!calm?1000:0)}
 if(move===true)faces[st.fs].querySelector('h3')?.focus({preventScroll:true});
}
function fit(){
 const w=$('scene').clientWidth,cube=$('cube'),f=cube.children[st.fs];$('scene').style.setProperty('--w',w+'px');
 cube.style.height='0px';const tall=finderHold.on?Math.max(...[...cube.children].map(x=>x.scrollHeight)):f.scrollHeight,h=Math.max(w>560?500:440,tall);cube.style.height=h+'px';
}
let lastW=0;const boxed=new ResizeObserver(()=>{const w=$('scene').clientWidth;if(w!==lastW){lastW=w;fit()}});boxed.observe($('scene'));
document.fonts?.ready.then(fit);
function answer(i,j){
 st.fa[qs3[i].k]=j;if(i===0&&j<3){if(j!==st.ex)choose(j);st.set=Object.keys(sets)[j];st.open=false;$('find').value='';drawRows()}
 const next=qs3.findIndex(q=>st.fa[q.k]===undefined);st.fs=next<0?3:next;drawFinder(true);finderHold.sync(st.fs);
}
function usePlan(){
 const a=st.fa;st.plan=true;st.size=a.vol;$('service').value=formSvc[a.svc];$('approach').value=qs3[1].o[a.app][0];
 drawSize();drawCta();$('brief').scrollIntoView();$('market').focus({preventScroll:true});drawTips();bump($('live'));
}
const drawCta=()=>$('cta').textContent=st.plan?'Send my plan':'Start a brief';

/* The account story advances as you scroll, where the screen has room */
const story=$('about');let pinned=false;
function pin(){pinned=!calm&&innerWidth>980&&innerHeight>=780;story.classList.toggle('pin',pinned);finderHold.place(!calm);deckHold.place(!calm&&!listed());fit();onScroll()}
function onScroll(){
 finderHold.update();deckHold.update();
 if(!pinned)return;const b=story.getBoundingClientRect();if(b.top>innerHeight||b.bottom<0)return;
 const p=Math.max(0,Math.min(1,-b.top/(b.height-innerHeight)));$('gauge').style.setProperty('--p',p);
 const n=Math.min(3,Math.floor(p*4));if(n!==st.step)setStep(n);
}
function setStep(n){$('stage').style.setProperty('--dir',n<st.step?-1:1);st.step=n;drawStage()}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',pin);

/* A picked company flies to the shortlist */
function fly(box){
 if(still)return;const a=box.getBoundingClientRect(),b=$('count').getBoundingClientRect();if(b.top<60||b.bottom>innerHeight)return;
 const d=document.createElement('div');d.className='fly';d.style.left=a.left+'px';d.style.top=a.top-14+'px';document.body.append(d);
 const x=b.left-a.left,y=b.top-a.top;
 d.animate([{transform:'perspective(600px) scale(.4)'},{transform:`perspective(600px) translate(${x*.5}px,${y*.5-90}px) rotateY(200deg) rotateZ(14deg) scale(1.5)`,offset:.5},{transform:`perspective(600px) translate(${x}px,${y}px) rotateY(360deg) scale(.7)`}],{duration:750,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=()=>{d.remove();const s=document.querySelector('.short');s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')};
}
$('still').textContent=still?'Play motion':'Pause motion';
$('still').onclick=()=>{still=!still;$('still').textContent=still?'Play motion':'Pause motion';globe.kick()};

function choose(i){st.ex=i;drawExample()}

function drawRows(){
 const q=$('find').value.trim().toLowerCase(),names=Object.keys(sets);
 $('sets').innerHTML=seg(names,q?-1:names.indexOf(st.set),'s');
 const hit=q?all.filter(r=>[r.name,r.sig,r.act,r.set].join(' ').toLowerCase().includes(q)):all.filter(r=>r.set===st.set);
 $('rows').innerHTML=(st.open?hit:hit.slice(0,8)).map(r=>{const i=all.indexOf(r),on=st.picks.includes(i);
  return `<li class="${on?'on':''}"><div class="row"><input type="checkbox" id="p${i}" data-p="${i}" ${on?'checked':''}><label for="p${i}">${r.name}<span>${r.sig}</span></label><span class="do">${r.act}</span><a href="${r.src}" aria-label="Source for ${r.name}">Source</a></div></li>`}).join('')
  ||'<li class="empty">No examples match. Try a city, a company or a signal such as “parking”.</li>';
 const many=hit.length>8;$('more').style.display=many?'':'none';$('more').textContent=st.open?'Show fewer':`Show all ${hit.length}`;
 drawDeck();drawView();
}
/* Company deck: swipe, buttons or arrow keys */
const tones=['#f47b2a','#cbb2f2','#ffe353','#3d2150'];
const inSet=()=>all.filter(r=>r.set===st.set),at=()=>st.seen[st.set]||0;
function card(r,d){
 const k=Object.keys(sets).indexOf(r.set),el=document.createElement('article');el.className='co';el.dataset.r=all.indexOf(r);el.style.setProperty('--d',d);el.style.setProperty('--tone',tones[(all.indexOf(r)+k)%4]);
 el.innerHTML=`<div class="txt"><h3${r.name.length>22?' class="long"':''}>${r.name.replace(/\./,'<wbr>.')}</h3><dl><div><dt>Public signal</dt><dd><span class="sigline">${r.sig}</span></dd></div><div><dt>What I’d investigate</dt><dd>${r.act}</dd></div></dl><a href="${r.src}" draggable="false">${r.src===YC?'See the Y Combinator list':'Check the source'}</a></div><div class="art"><svg viewBox="0 0 360 292" aria-hidden="true">${pages[k]}</svg></div><span class="tag yes" aria-hidden="true">Keep</span><span class="tag no" aria-hidden="true">Skip</span>`;
 el.inert=d>0;swipe(el);return el;
}
function drawDeck(){
 const l=inSet(),n=at();$('deck').replaceChildren(...l.slice(n,n+3).map((r,d)=>card(r,d)));deckEnd();
}
function deckEnd(){
 const l=inSet(),n=at(),end=n>=l.length,names=Object.keys(sets),next=names.find(x=>x!==st.set&&(st.seen[x]||0)<all.filter(r=>r.set===x).length);
 $('where').textContent=end?'':`${n+1} of ${l.length}`;$('undo').disabled=!n;$('undo').style.opacity=n?1:.35;$('yes').style.visibility=$('no').style.visibility=end?'hidden':'';
 if(end&&!$('deck').querySelector('.done-card')){const c=document.createElement('div');c.className='done-card';const k=l.filter(r=>st.picks.includes(all.indexOf(r))).length;
  c.innerHTML=`<h3>${k?`You kept ${k} of ${l.length}`:'None of these fit?'}</h3><p>${k?'That tells me a lot about your ideal client.':'That’s useful too. Tell me what was missing in your brief.'}</p><div class="acts" style="margin:0"><a class="btn" href="#brief">Add to my brief</a>${next?`<button class="btn quiet" type="button" data-s="${names.indexOf(next)}">See ${next}</button>`:''}</div>`;$('deck').prepend(c)}
}
/* Scrolling moves through the cards without judging them */
function browse(n){
 const d=n-at();if(!d)return;if(d===1)return judge(null);
 st.seen[st.set]=n;drawDeck();
 if(d===-1&&!still)$('deck').querySelector('.co')?.animate([{transform:'translate3d(0,-60%,40px) rotate(-4deg)',opacity:0},{transform:'none',opacity:1}],{duration:300,easing:'ease-out'});
}
function judge(keep){
 const el=$('deck').querySelector('.co:not([inert])');if(!el)return;const i=+el.dataset.r;
 el.inert=true;el.classList.add('drag');
 if(keep&&!st.picks.includes(i))st.picks.push(i);
 st.seen[st.set]=at()+1;
 const a=el.getBoundingClientRect(),b=$('count').getBoundingClientRect(),near=keep&&b.top>60&&b.bottom<innerHeight,from=getComputedStyle(el).transform;
 if(keep!==null)el.querySelector(keep?'.yes':'.no').style.opacity=1;
 const to=near?`translate3d(${b.left+b.width/2-a.left-a.width/2}px,${b.top-a.top-a.height/2}px,0) rotateY(200deg) rotate(8deg) scale(.07)`:keep===null?'translate3d(0,-60%,40px) rotate(-4deg)':`translate3d(${keep?115:-115}%,-30px,60px) rotateY(${keep?50:-50}deg) rotate(${keep?14:-14}deg)`;
 const done=()=>{el.remove();drawPicks();if(keep&&near&&!still)bump(document.querySelector('.short'))};
 if(still)done();else{el.style.zIndex=12;el.animate([{transform:from==='none'?'translate3d(0,0,0)':from,opacity:1},{transform:to,opacity:near?1:0}],{duration:near?620:keep===null?300:420,easing:'cubic-bezier(.45,0,.4,1)',fill:'forwards'}).onfinish=done}
 [...$('deck').querySelectorAll('.co')].filter(x=>x!==el&&x.dataset.r!==undefined&&+x.dataset.r>i).forEach((x,d)=>{x.style.setProperty('--d',d);x.inert=d>0});
 const nx=inSet()[at()+2];if(nx){const c=card(nx,3);$('deck').append(c);void c.offsetWidth;c.style.setProperty('--d',2)}
 const L=$('rows').querySelector(`[data-p="${i}"]`);if(L&&keep){L.checked=true;L.closest('li').classList.add('on')}
 deckEnd();if(keep!==null)deckHold.sync(at());
}
function bump(x){x.classList.remove('bump');void x.offsetWidth;x.classList.add('bump')}
function swipe(el){
 let p=null;const set=x=>{el.style.setProperty('--x',x+'px');el.style.setProperty('--r',x*.035+'deg');el.querySelector('.yes').style.opacity=Math.max(0,Math.min(1,x/90));el.querySelector('.no').style.opacity=Math.max(0,Math.min(1,-x/90))};
 el.onpointerdown=e=>{if(e.button===0&&!el.inert)p={x:e.clientX,go:false}};
 el.onpointermove=e=>{if(!p)return;const x=e.clientX-p.x;if(!p.go&&Math.abs(x)>7){p.go=true;el.setPointerCapture(e.pointerId);el.classList.add('drag')}if(p.go)set(x)};
 el.onpointerup=e=>{if(!p)return;const x=e.clientX-p.x,go=p.go;p=null;if(!go)return;if(Math.abs(x)>100)judge(x>0);else{el.classList.remove('drag');set(0)}};
 el.onpointercancel=()=>{p=null;el.classList.remove('drag');set(0)};
}
function drawView(){
 const list=listed(),change=!calm&&deckHold.on===list,held=change&&(list?deckHold.inside():$('research').getBoundingClientRect().top<0);$('deckbox').hidden=list;$('rows').hidden=!list;if(!list)$('more').style.display='none';
 $('view').textContent=list?'See as cards':'See as a list';
 if(change){deckHold.place(!list);if(held)list?$('research').scrollIntoView({behavior:'instant'}):deckHold.sync(at())}
}
$('yes').onclick=()=>judge(true);$('no').onclick=()=>judge(false);
$('undo').onclick=()=>{const n=at();if(!n)return;const i=all.indexOf(inSet()[n-1]);st.seen[st.set]=n-1;st.picks=st.picks.filter(x=>x!==i);drawRows();drawPicks();deckHold.sync(at())};
$('deck').onkeydown=e=>{if(e.target!==$('deck'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();judge(e.key==='ArrowRight')}};
$('view').onclick=()=>{const cards=st.view==='list'||$('find').value;st.view=cards?'deck':'list';$('find').value='';drawRows()};

/* Suggestions that fill the brief */
const tips=[['Independent hotels in London','a direct booking offer on their own site. No chain hotels'],['Multi-location dental clinics in Australia','a separate page for each clinic location'],['US software companies hiring customer success leads','a recent role that mentions onboarding. No closed positions']];
function drawTips(){const t=tips[formSvc.indexOf($('service').value)];[['tip1','market'],['tip2','criteria']].forEach(([b,f],i)=>{const x=$(b);x.hidden=!t||!!$(f).value.trim();x.textContent=t?`Use “${t[i]}”`:'';x.onclick=()=>{$(f).value=t[i];drawTips();drawBrief();$(f).focus()}})}

let morePicks=false,moreQs=false;
function drawPicks(){
 const n=st.picks.length,recent=[...st.picks].reverse();
 $('count').textContent=n?`${n} on your shortlist`:'Your shortlist';
 $('list').innerHTML=(morePicks?recent:recent.slice(0,4)).map(i=>`<li>${all[i].name}<button type="button" data-x="${i}" aria-label="Remove ${all[i].name}">×</button></li>`).join('')+Array.from({length:Math.max(0,3-n)},(_,i)=>`<li class="slot">${!n&&!i?'Companies you keep appear here':''}</li>`).join('');
 $('listmore').hidden=n<=4;$('listmore').textContent=morePicks?'Show fewer':`Show all ${n}`;
 $('csv').style.display=$('use').style.display=n?'':'none';$('csv').textContent='Copy as CSV';drawBrief();
}
$('wall').innerHTML=Array.from({length:40},(_,i)=>`<i style="--n:${i}"></i>`).join('');
function drawSize(){
 $('opts').innerHTML=sizes.map((s,i)=>`<button type="button" data-z="${i}" aria-pressed="${i===st.size}"><strong>${s.n}</strong><em style="font-style:normal">${s.cost}</em></button>`).join('');
 [...$('wall').children].forEach((t,i)=>t.className=i<sizes[st.size].c?'f':'');
 $('incl').textContent=sizes[st.size].incl;$('go').textContent=sizes[st.size].go;$('kind').value=st.size;drawBrief();
}
const topics=['Start','Research','Pricing','Delivery'];
function drawFaq(){
 const q=$('fq').value.trim().toLowerCase();
 $('topics').innerHTML=seg(['Getting started',...topics.slice(1)],q?-1:topics.indexOf(st.topic),'t');
 const hit=faqs.filter(f=>q?(f[1]+f[2]).toLowerCase().includes(q):f[0]===st.topic);
 $('qmore').hidden=hit.length<=6;$('qmore').textContent=moreQs?'Show fewer':`Show all ${hit.length}`;
 $('qs').innerHTML=(moreQs?hit:hit.slice(0,6)).map((f,i)=>`<details name="faq" ${!i?'open':''}><summary>${f[1]}</summary><p>${f[2]}</p></details>`).join('')||'<p>No questions match. Email me and I’ll answer it directly.</p>';
}
function drawBrief(){
 const v=(id,none)=>{const t=$(id).value.trim();return t?`<b>${esc(t)}</b>`:`<b class="no">${none}</b>`};
 const p=st.picks.map(i=>all[i].name),s=$('service').value;
 $('live').innerHTML=`Hi Rashid, I ${s==='Other'?'sell <b>something else</b>':`work in <b>${s}</b>`} and want to reach ${v('market','a target market')}. What I’m looking for: ${v('criteria','a signal you can check')}. ${p.length?`I like the look of <b>${p.slice(0,3).join(', ')}</b>${p.length>3?` and ${p.length-3} more`:''}. `:''}${st.size===3?'I’m interested in <b>monthly research</b>.':`Please start with <b>${sizes[st.size].n}</b>.`} ${$('approach').value==='Not sure yet'?'':`I’ll reach out by <b>${$('approach').value.toLowerCase().replace('linkedin','LinkedIn')}</b>. `}${$('call').checked?' Let’s talk first.':''}`;
}

addEventListener('click',async e=>{
 const b=e.target.closest('button,a');if(!b)return;const d=b.dataset,box=b.closest('.seg,.opts,.steps');
 if(d.i){choose(+d.i);focus(box,`[data-i="${d.i}"]`)}
 if(d.n){if(pinned){const b=story.getBoundingClientRect();scrollTo({top:scrollY+b.top+(b.height-innerHeight)*(+d.n+.5)/4})}else setStep(+d.n);focus($('steps'),`[data-n="${d.n}"]`)}
 if(d.a)answer(...d.a.split('-').map(Number));
 if(d.f){st.fs=+d.f;drawFinder(true);finderHold.sync(st.fs)}
 if('use' in d)usePlan();
 if(d.s){st.set=Object.keys(sets)[d.s];st.open=false;if(deckHold.on||at()>=inSet().length)st.seen[st.set]=0;$('find').value='';drawRows();deckHold.sync(at());if(box)focus(box,`[data-s="${d.s}"]`);else $('deck').focus({preventScroll:true})}
 if(d.t){st.topic=topics[d.t];$('fq').value='';moreQs=false;drawFaq();focus(box,`[data-t="${d.t}"]`)}
 if(d.z){st.size=+d.z;drawSize();focus(box,`[data-z="${d.z}"]`)}
 if(d.size){st.size=0;drawSize()}
 if(d.x){st.picks=st.picks.filter(x=>x!==+d.x);drawRows();drawPicks()}
 if('copy' in d)copy(examples[st.ex].ask,b);
});
async function copy(t,b){try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy was blocked'}}
$('find').oninput=()=>{st.open=false;drawRows()};$('fq').oninput=()=>{moreQs=false;drawFaq()};
$('qmore').onclick=()=>{moreQs=!moreQs;grow($('qs'),drawFaq)};
$('listmore').onclick=()=>{morePicks=!morePicks;grow($('list'),drawPicks)};
$('more').onclick=()=>{st.open=!st.open;grow($('rows'),drawRows);if(!st.open&&$('rows').getBoundingClientRect().top<0)$('research').scrollIntoView()};
$('rows').onchange=e=>{const i=+e.target.dataset.p;st.picks=e.target.checked?[...st.picks,i]:st.picks.filter(x=>x!==i);e.target.closest('li').classList.toggle('on',e.target.checked);if(e.target.checked)fly(e.target);drawPicks()};
$('csv').onclick=()=>{const c=v=>`"${v.replace(/"/g,'""')}"`;copy([['Company','Public signal','What to investigate','Source'],...st.picks.map(i=>[all[i].name,all[i].sig,all[i].act,all[i].src])].map(r=>r.map(c).join(',')).join('\r\n'),$('csv'))};
$('kind').onchange=()=>{st.size=+$('kind').value;drawSize()};
$('form').oninput=()=>{drawBrief();drawTips()};
$('kind').innerHTML=sizes.map((s,i)=>`<option value="${i}">${s.kind}</option>`).join('');

const val=(k,v)=>{const e=$(k),p=e.type==='checkbox'?'checked':'value';return v===undefined?e[p]:e[p]=v};
const start=d=>{Object.assign(st,d||{});for(const k of fields)if(st.f[k])val(k,st.f[k]);drawExample();drawRows();drawSize();drawPicks();drawFaq();drawFinder();drawCta();drawTips();pin()};
/* Links from the service pages and guides choose what to show */
const q=new URLSearchParams(location.search),keys=['web-development','seo','saas'],pick=k=>keys.indexOf(q.get(k));
const from={};
if(pick('project')>=0)from.ex=pick('project');
if(pick('collection')>=0)from.set=Object.keys(sets)[pick('collection')];
if(['15','40'].includes(q.get('pilot')))from.size=q.get('pilot')==='15'?1:2;
if(pick('service')>=0){const i=pick('service');from.ex=i;from.f={service:formSvc[i],market:tips[i][0],criteria:tips[i][1]}}
try{ // selections carried over from a service page demo
 const d=JSON.parse(sessionStorage.getItem('meridian-demo')||'null');sessionStorage.removeItem('meridian-demo');
 if(d&&d.key===q.get('service')&&d.expires>Date.now()&&typeof d.market==='string'&&typeof d.criteria==='string')Object.assign(from.f,{market:d.market.slice(0,120),criteria:d.criteria.slice(0,480)});
}catch{}
start(from);
// The page is drawn by this script and settles as fonts load, so keep the linked section in place until the visitor moves
if(location.hash.length>1){
 let moved=false;const go=()=>{if(!moved)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})};
 for(const t of ['wheel','touchstart','pointerdown','keydown'])addEventListener(t,()=>moved=true,{once:true,passive:true});
 addEventListener('load',()=>{go();document.fonts.ready.then(()=>requestAnimationFrame(()=>requestAnimationFrame(go)));setTimeout(go,600)});
}

/* Used by inquiry.js */
window.meridian={size:()=>st.size,picks:()=>st.picks.map(i=>all[i].name),refresh(){drawSize();drawTips()}};
}
