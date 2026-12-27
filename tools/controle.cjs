// tools/controle.cjs – controle van de app. Gebruik: node tools/controle.cjs [map voor schermafdrukken]
// 1. elk script is geldig en elk bestand uit index.html bestaat; 2. nergens staat iets van de club waar de app vandaan komt, geen
// sleutels (behalve de openbare van het eigen Firebase-project in club-config.js) en geen e-mailadressen; 3. alle schermen openen op
// telefoon en computer zonder fouten, zonder verkeer naar een andere database dan die van Keistad en met alle opslag onder ksd:. De Nevobo wordt nagebootst: de controle hangt dus niet af van internet.
const fs=require('fs'),path=require('path'),http=require('http'),{execFileSync}=require('child_process');
const R=path.join(__dirname,'..'),UIT=process.argv[2],fout=[];const mis=t=>{fout.push(t);console.log('FOUT  '+t);},goed=t=>console.log('goed  '+t);
const WERKER=path.join('tools','planner','worker.js'); // draait los bij Cloudflare en heeft daarom de openbare websleutel zelf nodig
const files=[];(function loop(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){if(['.git','node_modules'].includes(f.name))continue;const p=path.join(d,f.name);f.isDirectory()?loop(p):files.push(path.relative(R,p));}})(R);
// 1
for(const f of files.filter(f=>/\.(js|cjs|mjs)$/.test(f)))try{execFileSync(process.execPath,['--check',path.join(R,f)],{stdio:'pipe'});}catch(e){mis(f+' is geen geldige code');}
const html=fs.readFileSync(path.join(R,'index.html'),'utf8');
const nodig=[...html.matchAll(/(?:src|href)="([^":#?]+\.(?:js|css|svg|png|webmanifest))"/g)].map(m=>m[1]).concat((/data-later="([^"]+)"/.exec(html)||['',''])[1].split(/\s+/).filter(Boolean));
nodig.filter(f=>!/^\/\//.test(f)&&!fs.existsSync(path.join(R,f))).forEach(f=>mis('bestand ontbreekt: '+f));
/noindex|proefversie\)/i.test(html)?mis('index.html noemt nog noindex of proefversie'):goed('geen noindex of proefversie in index.html');
// 2 (de verboden woorden staan hier in stukjes, anders vindt de controle zichzelf)
const ver=new RegExp(['wouden'+'berg','CKL8'+'Z3K','de '+'camp\\b','AIza'+'[\\w-]{20}','workers\\.'+'dev','hearth'+'bot',"web3forms\\.com.{0,400}access_key:'[0-9a-f]{8}"].join('|'),'i'),mail=/[\w.+-]+@(gmail|msn|hotmail|outlook|live|ziggo|kpn)[\w.-]*\.\w+/i;
const CONF=fs.readFileSync(path.join(R,'club-config.js'),'utf8'),EIGEN=(/apiKey:'([^']*)'/.exec(CONF)||['',''])[1],PROJ=(/projectId:'([^']*)'/.exec(CONF)||['',''])[1];
// de eigen wekker (tools/planner) mag alleen in club-config.js staan en alleen onder deze naam
const WEK=(/wekker:'(https:\/\/keistad-wekker\.[\w-]+\.workers\.dev\/nu)'/.exec(CONF)||['',''])[1];
if(PROJ&&PROJ!=='keistad-volleybalapp')mis('club-config.js wijst naar een ander Firebase-project: '+PROJ);
for(const f of files.filter(f=>!/\.(png|webp|jpg)$/.test(f))){let t=fs.readFileSync(path.join(R,f),'utf8');if((f==='club-config.js'||f===WERKER)&&EIGEN)t=t.replace(EIGEN,'');if(f==='club-config.js'&&WEK)t=t.replace(WEK,'');t=t.split('\n');t.forEach((r,i)=>{const m=ver.exec(r)||mail.exec(r);if(m)mis(f+':'+(i+1)+' bevat "'+m[0]+'"');});}
goed('bestanden doorzocht: '+files.length);
// 3
const TYPE={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',png:'image/png',json:'application/json',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,s)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(R,p);if(!f.startsWith(R)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end();}s.writeHead(200,{'content-type':TYPE[f.split('.').pop()]||'text/plain'});s.end(fs.readFileSync(f));});
const dag=n=>{const d=new Date();d.setHours(20,0,0,0);d.setDate(d.getDate()+n);return d.toUTCString();};
const item=(t,d,n)=>`<item><title>${t}</title><description>${d}</description><pubDate>${dag(n)}</pubDate><link>https://www.volleybal.nl/x</link></item>`,rss=i=>`<?xml version="1.0"?><rss xmlns:nevobo="x"><channel>${i}</channel></rss>`;
const HAL='Sportcomplex Amerena, De Velduil 2, 3815XT Amersfoort';
const PROG=rss(item('3 jan 20:00: AVV Keistad DS 1 - Testclub DS 1','Speellocatie: '+HAL,4)+item('3 jan 20:00: Testclub HS 2 - AVV Keistad HS 1','Speellocatie: Sporthal X, Straat 1, 1234AB Utrecht',5)+item('4 jan 20:00: Proglass/AVV Keistad DS 2 - Anders DS 1','Speellocatie: Sporthal Nieuwland, Zeldertsedreef 3, 3824EJ Amersfoort',4));
const UITS=rss(item('AVV Keistad DS 1 - Testclub DS 3, Uitslag: 3-1','Setstanden: 25-20, 20-25, 25-18, 25-22',-2)+item('Testclub HS 1 - AVV Keistad HS 1, Uitslag: 0-3','Setstanden: 20-25, 21-25, 19-25',-3));
(async()=>{
 await new Promise(r=>srv.listen(0,r));const url='http://127.0.0.1:'+srv.address().port+'/';
 const {chromium}=require('playwright'),b=await chromium.launch();
 for(const [naam,vp] of [['telefoon',{width:390,height:844}],['computer',{width:1440,height:900}]]){
  const c=await b.newContext({viewport:vp,serviceWorkers:'block',deviceScaleFactor:UIT?2:1,hasTouch:naam==='telefoon',isMobile:naam==='telefoon'}),p=await c.newPage(),err=[],verkeer=new Set(),vreemd=new Set();
  p.on('response',r=>{if(r.url().startsWith(url)&&r.status()>=400)mis(naam+': bestand ontbreekt '+r.url().slice(url.length));});
  p.on('pageerror',e=>err.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load|net::/.test(m.text()))err.push(m.text());});
  await p.route(u=>!u.href.startsWith(url),r=>{const u=r.request().url();verkeer.add(new URL(u).hostname);
   if(/firestore|identitytoolkit|securetoken|firebaseapp|firebaseinstall|firebaseappcheck|workers|web3forms/.test(u)&&u!==WEK&&!(EIGEN&&(u.includes('key='+EIGEN)||u.includes('/'+PROJ+'.firebaseapp.com')||u.includes('/projects/'+PROJ+'/'))))vreemd.add(u.slice(0,120));
   if(/programma\.rss/.test(u))return r.fulfill({body:PROG,contentType:'text/xml',headers:{'access-control-allow-origin':'*'}});
   if(/resultaten\.rss/.test(u))return r.fulfill({body:UITS,contentType:'text/xml',headers:{'access-control-allow-origin':'*'}});
   if(/api\.nevobo\.nl/.test(u))return r.fulfill({json:{'hydra:member':[]},headers:{'access-control-allow-origin':'*'}});return r.abort();});
  await p.goto(url);await p.waitForFunction(()=>window.HM&&window.HM.D&&document.querySelector('#v_home .nw'),null,{timeout:20000}).catch(()=>mis(naam+': Home toont geen clubnieuws'));await p.waitForTimeout(3500);
  const T=await p.evaluate(()=>{const p=HM.D.p;return {thuis:p.filter(HM.isThuis).map(w=>w.team).join(),teams:HM.teams().join()};});
  T.thuis==='DS 1,DS 2'&&T.teams==='DS 1,DS 2,HS 1'?goed(naam+': teams en thuishallen kloppen'):mis(naam+': teams of thuis klopt niet '+JSON.stringify(T));
  for(const v of ['home','gen','sen','rot','def','aanval','gf','mijn','mijntr','mijnoef','meer','privacy','toto','historie','leerlijn']){
   await p.evaluate(v=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());setView(v);scrollTo(0,0);},v);await p.waitForTimeout(900);
   const o=await p.evaluate(v=>{const e=document.getElementById('v_'+v);return {leeg:!e||e.style.display==='none'||e.innerText.trim().length<20,breed:document.documentElement.scrollWidth-innerWidth};},v);
   if(o.leeg)mis(naam+': scherm '+v+' is leeg');if(o.breed>1)mis(naam+': scherm '+v+' is '+o.breed+' px te breed');
   if(UIT)await p.screenshot({path:path.join(UIT,naam+'-'+v+'.png')});
  }
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());vvwSpel.naar();});await p.click('[data-spel=start]');await p.waitForTimeout(500);
  await p.evaluate(()=>vvwSpel.staat())?goed(naam+': Net-duik start'):mis(naam+': Net-duik start niet');if(UIT)await p.screenshot({path:path.join(UIT,naam+'-netduik.png')});
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash='#beheer';});await p.waitForTimeout(800);
  await p.evaluate(()=>CLUB.online?!!document.querySelector('dialog[open] #sg_ww'):/Beheer werkt zodra/.test(document.body.innerText))?goed(naam+': #beheer vraagt om in te loggen'):mis(naam+': #beheer toont geen inlogscherm');
  const L=await p.evaluate(()=>Object.keys(localStorage).concat(Object.keys(sessionStorage)).filter(k=>!k.startsWith('ksd:')));L.length?mis(naam+': opslag buiten ksd: '+L):goed(naam+': alle opslag staat onder ksd:');
  vreemd.size?mis(naam+': verkeer naar een andere database: '+[...vreemd]):goed(naam+': alleen de eigen database, verkeer: '+[...verkeer].join(', '));
  err.length?[...new Set(err)].slice(0,8).forEach(e=>mis(naam+': '+e.slice(0,300))):goed(naam+': geen fouten op 15 schermen');await c.close();
 }
 await b.close();srv.close();console.log(fout.length?fout.length+' fouten':'Alles goed');process.exit(fout.length?1:0);
})();
