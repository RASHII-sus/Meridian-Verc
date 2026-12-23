const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{execFileSync}=require('child_process');const root=path.resolve(__dirname,'..');execFileSync(process.execPath,[path.join(root,'scripts/build.cjs')]);for(const n of fs.readdirSync(path.join(root,'public')))assert.deepEqual(fs.readFileSync(path.join(root,'public',n)),fs.readFileSync(path.join(root,'dist',n)),n);const js=fs.readFileSync(path.join(root,'public/inquiry.js'),'utf8');assert.ok(js.includes('https://firestore.googleapis.com/v1/projects/meridian-518118/databases/(default)/documents/inquiries'));assert.ok(!js.includes('demo-meridian'));console.log('PASS: build fidelity and production inquiry endpoint');
// Every local file and section the pages point to exists
const pub=path.join(root,'public'),read=n=>fs.readFileSync(path.join(pub,n),'utf8');
const home=read('index.html');
for(const n of fs.readdirSync(pub).filter(n=>n.endsWith('.html')))for(const [,u] of read(n).matchAll(/(?:href|src)="(\/[^"]*)"/g)){
 const url=new URL(u.replaceAll('&amp;','&'),'http://localhost');
 assert.ok(url.pathname==='/'||fs.existsSync(path.join(pub,url.pathname)),n+' links to missing '+u);
 if(url.pathname==='/'&&url.hash)assert.ok(home.includes('id="'+url.hash.slice(1)+'"'),n+' links to missing section '+url.hash);
}
assert.ok(!/https?:\/\/(fonts|cdnjs)\./.test(home+read('home.css')+read('home.js')),'homepage must not load third-party files');
console.log('PASS: local links, sections and self-hosted files');
