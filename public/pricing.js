(()=>{
const $=id=>document.getElementById(id);
const plans=[
 {c:3,name:'Free sample',what:'Source links and fit notes for three accounts, with one example opening question. Check the fit before you commit.',go:'Get 3 free accounts',to:'/#brief'},
 {c:15,name:'Pilot',what:'$5 per account, in USD. Test one market with a source, fit notes and an opening question for every account.',go:'Discuss 15 accounts',to:'/?pilot=15#brief'},
 {c:40,name:'Pilot',what:'$5 per account, in USD. A longer list for one market, with a source, fit notes and an opening question for every account.',go:'Discuss 40 accounts',to:'/?pilot=40#brief'},
 {c:40,name:'Monthly',what:'Everything in a pilot, at a volume and schedule that suit you. We review the targeting after each batch.',go:'Get a monthly quote',to:'/?plan=monthly#brief'}
];
$('wall').innerHTML=Array.from({length:40},(_,i)=>`<i style="--n:${i}"></i>`).join('');
const buttons=[...$('opts').children];
function show(n){
 const p=plans[n];
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 [...$('wall').children].forEach((t,i)=>t.className=i<p.c?'f':'');
 $('name').textContent=p.name;$('what').textContent=p.what;$('go').textContent=p.go;$('go').href=p.to;
}
buttons.forEach((b,i)=>b.onclick=()=>show(i));
show(1);
})();
