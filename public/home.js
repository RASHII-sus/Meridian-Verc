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

/* Companies, facts and suggestions live in prospects.js */
const all=prospects,sets=[...new Set(all.map(r=>r.set))];

const extra=[
 {at:[-.14,51.52],city:'London',url:'rathbonehotel.co.uk',who:'Independent hotels in London',want:'Direct booking offers, with the offer page and a mobile booking question.',not:'Chain hotels.'},
 {at:[151.21,-33.87],city:'Sydney',url:'sydneyimplantinstitute.com.au',who:'Multi-location dental clinics in Australia',want:'Service information compared across locations, with a source for each observation.',not:'Anything uncertain, unless it’s flagged.'},
 {at:[-74,40.71],city:'New York',url:'ycombinator.com',who:'US software companies hiring customer success leads',want:'Recent roles that mention onboarding or implementation, with a likely buyer role.',not:'Closed positions.'}
];
examples.forEach((e,i)=>Object.assign(e,extra[i]));
['your direct booking rate','your Sydney clinic page','your restaurant inventory software'].forEach((t,i)=>examples[i].topic=t);

const steps=[['You send a brief','One market, one signal, who to leave out'],['I find the evidence','A public page that supports the match'],['I write the question','Specific enough to start a conversation'],['You get the row','Laid out to match your CRM columns']];

const sizes=[
 {n:'3 accounts',c:3,cost:'Free',kind:'3 accounts, free'},
 {n:'15 accounts',c:15,cost:'$75',kind:'15 accounts, $75'},
 {n:'40 accounts',c:40,cost:'$200',kind:'40 accounts, $200'},
 {n:'Every month',c:40,cost:'Quoted',kind:'Monthly research'}
];

const faqs=[
['Start','What comes with the 3 free accounts?','I’ll review your target market first. If there’s a fit, I’ll prepare three example accounts with source links, fit notes and one sample opening question.'],
['Start','What do you need from me?','Describe your offer, one market, a must-have signal and any exclusions. One example of an ideal customer helps.'],
['Start','Can we discuss the brief on a call?','Yes. Tick the call option in the brief and suggest a time. I’ll confirm by email.'],
['Start','Can you research another niche?','Choose Other in the brief and explain who you sell to. I’ll check whether the evidence is available before quoting.'],
['Research','What counts as an account?','One business matching the agreed criteria. We decide up front whether branches or subsidiaries count separately.'],
['Research','How do you check relevance?','I compare each company against the brief and link the page that supports the observation. Questions for outreach are labelled separately.'],
['Research','Are the sample businesses your clients?','No. They illustrate the method. A public signal alone tells us little about budget or willingness to buy.'],
['Research','Do you verify email addresses?','The standard package covers companies. We can agree on contact research separately. I flag unconfirmed details and never promise delivery.'],
['Research','Can you exclude existing customers?','Yes. Once we agree on a project, we can arrange a domain-only exclusion list. Keep private CRM exports out of the form.'],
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
 $('acct').innerHTML=`<h2>${e.name}</h2><p class="where">${e.where}</p><dl><div><dt>${e.from}</dt><dd><mark>${e.fact}</mark></dd></div><div><dt>What to ask</dt><dd class="ask">${e.ask}</dd></div></dl><p class="note"><a href="${e.src}">Check the source</a>.</p>`;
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
function holder({wide,narrow,count,stretch,set,flow,rest=.5}){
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
  update(){if(me.on&&flow)return flow(Math.max(0,past()/each));if(me.on&&performance.now()>quiet)set(Math.max(0,Math.min(count()-1,Math.floor(past()/each))))},
  /* After a click, move the page to the matching step. The box is held, so nothing appears to jump */
  sync(n){
   if(!me.on)return;const p=past(),held=me.inside();if(!held&&!n)return;
   if(!held)quiet=performance.now()+900;
   scrollTo({top:scrollY-p+each*(n+rest),behavior:held?'instant':'smooth'});
  },
  top(){scrollBy({top:-past(),behavior:'instant'})}
 };
 return me;
}
const finderHold=holder({wide:['#finder','#finder .hold'],narrow:['#turn','#scene'],count:()=>4,stretch:()=>Math.round(innerHeight*.42),set:n=>{if(n!==st.fs){st.fs=n;drawFinder('scroll')}}});
const deckHold=holder({wide:['#research','#research .hold'],narrow:['#deckrun','#deckbox'],count:()=>featured().length+1,stretch:()=>innerWidth>980?240:200,flow:t=>glide(t),rest:.12});
const listed=()=>st.view==='list'||!!$('find').value.trim();
const clearFilters=()=>{$('find').value='';st.place=st.signal='';st.trait=''};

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
/* One research plan that stays in view. Each answer changes only the part it controls */
const maker=[...$('draft').children].slice(1);
$('ask').innerHTML=qs3.map((q,i)=>`<div class="pane"><p class="count">Question ${i+1} of 3</p><h3 tabindex="-1">${q.q}</h3><div class="ans">${q.o.map(([t,d],n)=>`<button type="button" data-a="${i}-${n}"><strong>${t}</strong><span>${d}</span></button>`).join('')}</div></div>`).join('')+'<div class="pane end"><h3 tabindex="-1"></h3><p></p><div class="acts"></div></div>';
$('tiles').innerHTML=all.map((r,i)=>`<i style="--n:${i%20}"></i>`).join('');
$('lines').innerHTML=Array.from({length:40},(_,i)=>`<i style="--n:${i}"></i>`).join('');
/* Swaps text in place: the old line leaves, then the new one arrives */
function swap(el,html){
 if(el.dataset.now===html)return;const first=el.dataset.now===undefined;el.dataset.now=html;
 el.getAnimations().forEach(a=>a.cancel());
 if(first||still){el.innerHTML=html;return}
 el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-6px)'}],{duration:130,easing:'ease-in',fill:'forwards'}).onfinish=e=>{
  el.innerHTML=el.dataset.now;e.target.cancel();
  el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.7,.2,1)'})};
}
function drawFinder(move){
 const a=st.fa,ready=qs3.every(q=>a[q.k]!==undefined),p={svc:0,app:0,vol:0,...a},e=examples[p.svc],z=sizes[p.vol],panes=[...$('ask').children];
 panes.forEach((x,i)=>{x.classList.toggle('on',i===st.fs);x.classList.toggle('past',i<st.fs);x.inert=i!==st.fs});
 qs3.forEach((q,i)=>panes[i].querySelectorAll('[data-a]').forEach((b,n)=>b.setAttribute('aria-pressed',a[q.k]===n)));
 const end=panes[3];end.querySelector('h3').textContent=ready?'Here’s what you’d get':'This is an example plan';
 end.querySelector('p').textContent=ready?'I’ll start with this and adjust it when I read your brief.':'Answer the three questions and it becomes yours.';
 end.querySelector('.acts').innerHTML=ready?'<button class="btn" type="button" data-use>Use this plan</button><button class="back" type="button" data-f="0">Change my answers</button>':`<button class="btn" type="button" data-f="${qs3.findIndex(q=>a[q.k]===undefined)}">Answer to make it yours</button>`;
 const market=sets[p.svc],hit=all.filter(r=>r.set===market),lead=e?all.findIndex(r=>r.set===market):-1;
 [...$('tiles').children].forEach((t,i)=>t.className=i===lead?'lead':all[i].set===market?'hit':'');
 [...$('lines').children].forEach((t,i)=>t.className=i<z.c?'f':'');$('lines').classList.toggle('repeat',p.vol===3);
 maker.forEach((s,i)=>{s.classList.toggle('known',a[qs3[i].k]!==undefined);s.classList.toggle('reached',i<=st.fs);s.classList.toggle('now',i===st.fs);s.classList.toggle('fresh-part',st.fs>2||i===Math.max(0,st.fs-1))});
 $('draft').style.setProperty('--at',Math.min(st.fs,2)/2);
 swap($('outA'),e?`<b>${hit.length} of ${all.length} examples fit</b><span>I’d start with ${e.name}, ${e.city}. ${['It promotes a direct rate','It has its own location page','Its listing names one clear task'][p.svc]}.</span>`:'<b>No example yet</b><span>I’d check that public evidence exists for your niche before quoting.</span>');
 swap($('outB'),`<div class="msg">${message(p)}</div>`);
 swap($('outC'),`<b>${z.n}</b><span>${['Free, so you can judge the research first','$75, one market, agreed in writing first','$200, one market, agreed in writing first','Quoted once we agree the volume'][p.vol]}. Each row has a source and a question.</span>`);
 $('sofar').innerHTML=qs3.map((q,i)=>{const n=a[q.k];return `<li class="${n===undefined?'':'done'}"><button type="button" data-f="${i}" ${n===undefined&&i>st.fs?'disabled':''}><span>${q.label}</span><strong>${n===undefined?'':q.o[n][0]}</strong><i></i></button></li>`}).join('');
 if(move===true)panes[st.fs].querySelector('h3').focus({preventScroll:true});
}
function answer(i,j){
 st.fa[qs3[i].k]=j;if(i===0&&j<3){if(j!==st.ex)choose(j);st.set=sets[j];st.open=false;clearFilters();drawRows()}
 const next=qs3.findIndex(q=>st.fa[q.k]===undefined);st.fs=next<0?3:next;drawFinder(true);finderHold.sync(st.fs);
}
/* Marks the part of the page that a choice just changed */
function bump(x){x.classList.remove('bump');void x.offsetWidth;x.classList.add('bump')}
function usePlan(){
 const a=st.fa;st.plan=true;st.size=a.vol;$('service').value=formSvc[a.svc];$('approach').value=qs3[1].o[a.app][0];
 drawSize();drawCta();$('brief').scrollIntoView();$('market').focus({preventScroll:true});drawTips();bump($('live'));
}
const drawCta=()=>$('cta').textContent=st.plan?'Send my plan':'Start a brief';

/* The account story advances as you scroll, where the screen has room */
const story=$('about');let pinned=false;
function pin(){pinned=!calm&&innerWidth>980&&innerHeight>=780;story.classList.toggle('pin',pinned);finderHold.place(!calm);deckHold.place(!calm&&!listed());onScroll()}
function onScroll(){
 finderHold.update();deckHold.update();
 if(!pinned)return;const b=story.getBoundingClientRect();if(b.top>innerHeight||b.bottom<0)return;
 const p=Math.max(0,Math.min(1,-b.top/(b.height-innerHeight)));$('gauge').style.setProperty('--p',p);
 const n=Math.min(3,Math.floor(p*4));if(n!==st.step)setStep(n);
}
function setStep(n){$('stage').style.setProperty('--dir',n<st.step?-1:1);st.step=n;drawStage()}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',pin);

$('still').textContent=still?'Play motion':'Pause motion';
$('still').onclick=()=>{still=!still;if(still){pos=aim;paint()}document.dispatchEvent(new CustomEvent('stillness',{detail:still}));$('still').textContent=still?'Play motion':'Pause motion';globe.kick()};

function choose(i){st.ex=i;drawExample()}

const matches=()=>{
 const q=$('find').value.trim().toLowerCase();
 return all.filter(r=>q||r.set===st.set).filter(r=>!q||[r.name,r.domain,r.city,r.type,r.sig,r.act,r.role,r.set].join(' ').toLowerCase().includes(q))
  .filter(r=>(!st.place||r.city===st.place)&&(!st.signal||r.type===st.signal)&&(!st.trait||r.traits.includes(st.trait)));
};
function drawFilters(){
 const base=$('find').value.trim()?all:all.filter(r=>r.set===st.set),opts=(k,none)=>{const c={};base.forEach(r=>c[r[k]]=(c[r[k]]||0)+1);return `<option value="">${none}</option>`+Object.keys(c).sort().map(x=>`<option value="${x}">${x} (${c[x]})</option>`).join('')};
 $('place').innerHTML=opts('city','All cities');$('place').value=st.place||'';$('signal').innerHTML=opts('type','All signals');$('signal').value=st.signal||'';
 $('traits').innerHTML=Object.entries(traitNames).map(([k,t])=>[k,t,base.filter(r=>r.traits.includes(k)).length]).filter(x=>x[2]).map(([k,t,n])=>`<button type="button" data-trait="${k}" aria-pressed="${st.trait===k}">${t} <b>${n}</b></button>`).join('');
}
function drawRows(){
 const q=$('find').value.trim();
 $('sets').innerHTML=seg(sets,q?-1:sets.indexOf(st.set),'s');drawFilters();
 const hit=matches();
 $('rows').innerHTML=(st.open?hit:hit.slice(0,8)).map(r=>{const i=all.indexOf(r),on=st.picks.includes(i);
  return `<li class="${on?'on':''}"><div class="row"><input type="checkbox" id="p${i}" data-p="${i}" ${on?'checked':''}><label for="p${i}">${r.name}<span>${r.city}. ${r.sig}</span></label><button class="open" type="button" data-open="${i}" aria-label="Research on ${r.name}">Research</button><span class="do">${r.act}</span></div></li>`}).join('')
  ||'<li class="empty">No examples match. Clear a filter, or try a city or a signal such as “parking”.</li>';
 const many=hit.length>8;$('more').style.display=many?'':'none';$('more').textContent=st.open?'Show fewer':`Show all ${hit.length}`;
 drawDeck();drawView();
}
/* The full research on one company */
function dossier(i){
 const r=all[i],on=st.picks.includes(i);
 $('dossier').innerHTML=`<button class="shut" type="button" data-shut aria-label="Close">×</button><p class="kind">${r.type}, ${r.city}</p><h3 id="dosname">${r.name}</h3><p class="dom">${r.domain}</p>
 <div class="cols"><section><h4>On their public page</h4><p class="sigp"><mark>${r.sig}</mark></p><dl>${r.facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><p class="fresh ${r.checked?'':'old'}">${r.checked?'Page opened 23 December 2026':'The page didn’t open on 23 December 2026. Check it before you use this.'}</p><a href="${r.src}" target="_blank" rel="noopener noreferrer">${r.set==='US SaaS'?'See the Y Combinator list':'Check the source'}</a></section>
 <section><h4>How I’d use it</h4><dl><div><dt>Why it’s worth a look</dt><dd>${r.why}</dd></div><div><dt>What I’d investigate</dt><dd>${r.act}</dd></div><div><dt>Who to ask for</dt><dd>${r.role}</dd></div><div><dt>Confirm first</dt><dd>${r.confirm}</dd></div></dl></section></div>
 <blockquote>${r.ask}</blockquote><div class="acts"><button class="btn" type="button" data-hold="${i}">${on?'Remove from shortlist':'Keep this company'}</button><button class="btn quiet" type="button" data-say="${i}">Copy question</button></div>`;
 if(!$('dossier').open)$('dossier').showModal();
}
$('dossier').onclick=e=>{if(e.target===$('dossier'))$('dossier').close()};
function toggle(i,on){st.picks=on?[...new Set([...st.picks,i])]:st.picks.filter(x=>x!==i);const l=$('rows').querySelector(`[data-p="${i}"]`);if(l){l.checked=on;l.closest('li').classList.toggle('on',on)}drawPicks();marks();if(on&&!still)bump(document.querySelector('.short'))}

/* Company cards. Scrolling sets a position between cards, and every card's place follows from that one number.
   The next card rises over the current one, which settles back. Nothing runs on a timer, so it can't skip. */
const tones=['#f47b2a','#cbb2f2','#ffe353','#d9c6f7'];
const featured=()=>{ // eight per market, taking each kind of signal in turn
 const groups={};all.filter(r=>r.set===st.set&&r.checked).forEach(r=>(groups[r.type]=groups[r.type]||[]).push(r));
 const g=Object.values(groups),out=[];for(let n=0;out.length<8&&n<20;n++)for(const x of g)if(x[n]&&out.length<8)out.push(x[n]);return out;
};
let pos=0,aim=0,frame=0,before=0,shown=-1;
const at=()=>Math.round(aim);
function card(r,n){
 const i=all.indexOf(r),el=document.createElement('article');el.className='co';el.dataset.r=i;el.style.setProperty('--tone',tones[n%4]);el.style.zIndex=n+1;
 el.innerHTML=`<div class="txt"><p class="kind">${r.type}, ${r.city}</p><h3>${r.name}</h3><p class="sigp"><span class="sigline">${r.sig}</span></p><blockquote>${r.ask}</blockquote><button class="open" type="button" data-open="${i}">See the full research</button></div><div class="side"><dl>${[...r.facts,['Ask for',r.role]].slice(0,4).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div><span class="kept" aria-hidden="true">On your shortlist</span><i class="shade"></i>`;
 swipe(el);return el;
}
function drawDeck(){
 const l=featured();$('deck').replaceChildren(...l.map(card));
 const c=document.createElement('article');c.className='co done-card';c.style.zIndex=l.length+1;$('deck').append(c);
 shown=-1;pos=aim=Math.min(l.length,st.seen[st.set]||0);paint();
}
function marks(){
 const l=featured(),els=[...$('deck').children],n=at(),r=l[n],i=r?all.indexOf(r):-1,on=st.picks.includes(i);
 els.forEach(e=>e.classList.toggle('on',st.picks.includes(+e.dataset.r)));
 $('yes').textContent=on?'Remove':'Keep';$('yes').setAttribute('aria-pressed',on);
 const k=l.filter(x=>st.picks.includes(all.indexOf(x))).length,next=sets[(sets.indexOf(st.set)+1)%sets.length],end=els.at(-1);
 end.innerHTML=`<h3>${k?`You kept ${k} of ${l.length}`:'None of these fit?'}</h3><p>${k?'That tells me a lot about your ideal client.':'That’s useful too. Tell me what was missing in your brief.'}</p><div class="acts"><a class="btn" href="#brief">Add to my brief</a><button class="btn quiet" type="button" data-s="${sets.indexOf(next)}">See ${next}</button></div><i class="shade"></i>`;
}
function paint(){
 const els=[...$('deck').children],last=els.length-1;
 els.forEach((e,i)=>{
  const o=i-pos,d=Math.max(0,-o),near=o<1&&d<3.2;
  e.style.visibility=near?'visible':'hidden';if(!near)return;
  e.style.transform=`translate3d(var(--x,0px),${o>0?(o*103).toFixed(3)+'%':(-Math.min(d,3)*15).toFixed(2)+'px'},0) scale(${(1-Math.min(d,3)*.035).toFixed(4)})`;
  e.style.opacity=d>2?Math.max(0,3-d):1;
  e.style.setProperty('--shade',Math.min(.3,d*.16).toFixed(3));e.style.setProperty('--late',(Math.max(0,o)*46).toFixed(1)+'px');
 });
 const n=Math.max(0,Math.min(last,Math.round(pos)));
 if(n!==shown){shown=n;st.seen[st.set]=n;els.forEach((e,i)=>e.inert=i!==n);const end=n===last;$('where').textContent=end?'':`${n+1} of ${last}`;$('undo').disabled=!n;$('yes').style.visibility=$('no').style.visibility=end?'hidden':'';marks()}
}
function run(now){
 frame=0;const dt=Math.min(.05,(now-before)/1000||.016);before=now;
 pos+=(aim-pos)*(1-Math.exp(-dt*11));if(Math.abs(aim-pos)<.0008)pos=aim;paint();
 if(pos!==aim)frame=requestAnimationFrame(run);
}
function head(to){aim=to;if(still){pos=aim;paint()}else if(pos!==aim&&!frame){before=performance.now();frame=requestAnimationFrame(run)}}
/* Each card rests for the first part of its scroll, then eases into the next */
function glide(t){const last=featured().length;if(t>=last)return head(last);const k=Math.floor(t),f=Math.max(0,(t-k-.34)/.66);head(k+f*f*(3-2*f))}
function step(d){const n=Math.max(0,Math.min(featured().length,at()+d));if(deckHold.on)deckHold.sync(n);if(!deckHold.on||!deckHold.inside())head(n)}
function judge(keep){
 const r=featured()[at()];if(!r)return;const i=all.indexOf(r);
 if(!keep)return step(1);
 const on=!st.picks.includes(i);toggle(i,on);if(on){const n=at();setTimeout(()=>{if(at()===n)step(1)},still?0:420)}
}
function swipe(el){
 let p=null;const end=()=>{p=null;el.classList.remove('drag');el.style.setProperty('--x','0px')};
 el.onpointerdown=e=>{if(e.button===0&&!el.inert&&!e.target.closest('button,a'))p={x:e.clientX,go:false}};
 el.onpointermove=e=>{if(!p)return;const x=e.clientX-p.x;if(!p.go&&Math.abs(x)>8){p.go=true;el.setPointerCapture(e.pointerId);el.classList.add('drag')}if(p.go)el.style.setProperty('--x',(Math.sign(x)*80*(1-Math.exp(-Math.abs(x)/160))).toFixed(1)+'px')};
 el.onpointerup=e=>{if(!p)return;const x=e.clientX-p.x,go=p.go;end();if(go&&Math.abs(x)>90){if(x>0&&!st.picks.includes(+el.dataset.r))judge(true);else step(1)}};
 el.onpointercancel=end;
}
function drawView(){
 const list=listed(),change=!calm&&deckHold.on===list,held=change&&(list?deckHold.inside():$('research').getBoundingClientRect().top<0);$('deckbox').hidden=list;$('rows').hidden=!list;if(!list)$('more').style.display='none';
 $('narrow').hidden=!list;$('view').textContent=list?'See as cards':'Filter the full list';
 if(change){deckHold.place(!list);if(held)list?$('research').scrollIntoView({behavior:'instant'}):deckHold.sync(at())}
}
$('yes').onclick=()=>judge(true);$('no').onclick=()=>judge(false);
$('undo').onclick=()=>step(-1);
$('deck').onkeydown=e=>{if(e.target!==$('deck'))return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();step(d)}else if(e.key==='Enter'){e.preventDefault();judge(true)}};
$('view').onclick=()=>{const cards=st.view==='list'||$('find').value;st.view=cards?'deck':'list';clearFilters();st.open=false;drawRows()};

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
function drawSize(){$('kind').value=st.size;$('volumeRow').hidden=st.size!==3||$('call').checked;drawBrief()}
const topics=['Start','Research','Delivery'];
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
 const b=e.target.closest('button,a');if(!b)return;const d=b.dataset,box=b.closest('.seg,.steps');
 if(d.i){choose(+d.i);focus(box,`[data-i="${d.i}"]`)}
 if(d.n){if(pinned){const b=story.getBoundingClientRect();scrollTo({top:scrollY+b.top+(b.height-innerHeight)*(+d.n+.5)/4})}else setStep(+d.n);focus($('steps'),`[data-n="${d.n}"]`)}
 if(d.a)answer(...d.a.split('-').map(Number));
 if(d.f){st.fs=+d.f;drawFinder(true);finderHold.sync(st.fs)}
 if('use' in d)usePlan();
 if(d.s){st.set=sets[d.s];st.open=false;st.seen[st.set]=0;clearFilters();drawRows();deckHold.sync(0);if(box)focus(box,`[data-s="${d.s}"]`);else $('deck').focus({preventScroll:true})}
 if(d.t){st.topic=topics[d.t];$('fq').value='';moreQs=false;drawFaq();focus(box,`[data-t="${d.t}"]`)}
 if(d.size){st.size=0;drawSize()}
 if(d.x){st.picks=st.picks.filter(x=>x!==+d.x);drawRows();drawPicks()}
 if(d.open)dossier(+d.open);
 if('shut' in d)$('dossier').close();
 if(d.hold){toggle(+d.hold,!st.picks.includes(+d.hold));$('dossier').close()}
 if(d.say)copy(all[d.say].ask,b);
 if(d.trait){st.trait=st.trait===d.trait?'':d.trait;st.open=false;drawRows();focus($('traits'),`[data-trait="${d.trait}"]`)}
 if('copy' in d)copy(examples[st.ex].ask,b);
});
async function copy(t,b){try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy was blocked'}}
$('find').oninput=()=>{st.open=false;st.place=st.signal=st.trait='';drawRows()};
for(const k of ['place','signal'])$(k).onchange=()=>{st[k]=$(k).value;st.open=false;drawRows()};$('fq').oninput=()=>{moreQs=false;drawFaq()};
$('qmore').onclick=()=>{moreQs=!moreQs;grow($('qs'),drawFaq)};
$('listmore').onclick=()=>{morePicks=!morePicks;grow($('list'),drawPicks)};
$('more').onclick=()=>{st.open=!st.open;grow($('rows'),drawRows);if(!st.open&&$('rows').getBoundingClientRect().top<0)$('research').scrollIntoView()};
$('rows').onchange=e=>toggle(+e.target.dataset.p,e.target.checked);
$('csv').onclick=()=>copy(prospectCsv(st.picks.map(i=>all[i])),$('csv'));
$('kind').onchange=()=>{st.size=+$('kind').value;drawSize()};
$('form').oninput=()=>{drawBrief();drawTips()};
$('kind').innerHTML=sizes.map((s,i)=>`<option value="${i}">${s.kind}</option>`).join('');

const val=(k,v)=>{const e=$(k),p=e.type==='checkbox'?'checked':'value';return v===undefined?e[p]:e[p]=v};
const start=d=>{Object.assign(st,d||{});for(const k of fields)if(st.f[k])val(k,st.f[k]);drawExample();drawRows();drawSize();drawPicks();drawFaq();drawFinder();drawCta();drawTips();pin()};
/* Links from the service pages and guides choose what to show */
const q=new URLSearchParams(location.search),keys=['web-development','seo','saas'],pick=k=>keys.indexOf(q.get(k));
const from={};
if(pick('project')>=0)from.ex=pick('project');
if(pick('collection')>=0)from.set=sets[pick('collection')];
if(['15','40'].includes(q.get('pilot')))from.size=q.get('pilot')==='15'?1:2;
if(q.get('plan')==='monthly')from.size=3;
if(q.get('plan')==='call')from.f={call:true};
if(pick('service')>=0){const i=pick('service');from.ex=i;from.f={...from.f,service:formSvc[i],market:tips[i][0],criteria:tips[i][1]}}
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
