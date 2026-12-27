// tools/beeld/maak.cjs – tekent alle beelden van de proefversie zelf: embleem (een kei met een volleybal erop), pictogrammen, bal en
// de drie vlakken in de banner op Home. Het clublogo staat in tools/beeld/logo.png: pas openbaar maken met akkoord van AVV Keistad.
// Gebruik: node tools/beeld/maak.cjs   (heeft Playwright met Chromium nodig); zet ook het embleem in de kop van index.html.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..','..'),ROOD='#D22229',NAVY='#00072D',BLAUW='#1E58BF',WIT='#fff';
const svg=(vb,in_)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${in_}</svg>`;
const rot=(x,y,g)=>{const a=g*Math.PI/180;return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)].map(v=>+v.toFixed(1));};
// bal in clubkleuren (rood, wit, blauw) met de drie keer drie banen van een echte volleybal
const balIn=(r,id)=>{const k=r/410,vak=[ROOD,WIT,BLAUW].map((kl,i)=>{const g=i*120,p=(x,y,e)=>rot(x,y,g+(e||0)).join(' ');
  return `<path d="M0 0 C${p(150,-60)} ${p(210,-220)} ${p(170,-420)} L${p(600,-400)} L${p(700,100)} L${p(170,-420,120)} C${p(210,-220,120)} ${p(150,-60,120)} 0 0Z" fill="${kl}"/>`;}).join('');
 const lijn=[0,120,240].map(g=>`<g transform="rotate(${g})"><path d="M0 0 C150 -60 210 -220 170 -420"/><path d="M-60 -55 C70 -130 90 -270 40 -430"/><path d="M-125 -85 C-40 -170 -40 -300 -90 -420"/></g>`).join('');
 return `<clipPath id="b${id}"><circle r="410"/></clipPath><g transform="scale(${k})"><g clip-path="url(#b${id})">${vak}<g fill="none" stroke="${NAVY}" stroke-width="24">${lijn}</g></g><circle r="398" fill="none" stroke="${NAVY}" stroke-width="30"/></g>`;};
const bal=svg('-104 -104 208 208',balIn(100,0));
// het embleem: een kei (Amersfoort is de Keistad) met een volleybal erop
const KEI='M20 236 L6 176 L34 122 L88 92 L150 78 L212 96 L262 88 L318 126 L352 182 L340 236 Z';
const kei=(rand=9)=>{const bl=`<g transform="translate(182 66)">`;
 return `<g stroke="${WIT}" stroke-width="${rand+10}" stroke-linejoin="round" fill="${WIT}"><path d="${KEI}"/><circle cx="182" cy="66" r="62"/></g><path d="${KEI}" fill="#c9d2e3" stroke="${NAVY}" stroke-width="${rand}" stroke-linejoin="round"/>`
 +`<path d="M34 122 L88 92 L150 78 L212 96 L176 142 L92 150 Z" fill="#fff"/><path d="M262 88 L318 126 L352 182 L340 236 L262 236 L236 168 Z" fill="#8e9bb8"/><path d="M6 176 L34 122 L92 150 L104 236 L20 236 Z" fill="#e4e9f3"/>`
 +`<path d="M34 122 L92 150 L176 142 L212 96 M92 150 L104 236 M176 142 L236 168 L262 236 M236 168 L262 88" fill="none" stroke="${NAVY}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="${KEI}" fill="none" stroke="${NAVY}" stroke-width="${rand}" stroke-linejoin="round"/>`
 +bl+balIn(62,'k')+'</g>';};
const LOGO='data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'logo.png')).toString('base64');
const embleem=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><image href="${LOGO}" width="400" height="400"/></svg>`;
const icoon=(schaal,hoek,proef)=>svg('0 0 512 512',`<rect width="512" height="512" rx="${hoek}" fill="${NAVY}"/><path d="M0 330 L512 150 V512 H0 Z" fill="${BLAUW}" opacity=".35"/><g transform="translate(256 ${proef?198:256}) scale(${schaal}) translate(-200 -200)"><image href="${LOGO}" width="400" height="400"/></g>${proef?`<rect y="392" width="512" height="120" fill="${WIT}"/><text x="256" y="484" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,Arial,sans-serif" font-weight="800" font-size="104" letter-spacing="10" fill="${NAVY}">PROEF</text>`:''}`);
// banner: Koppelpoort, kei en smash, alleen vlakken (eigen tekening)
const grond=(k)=>`<rect width="1000" height="1000" fill="${k}"/>`;
const net=(x,y,b,h,st)=>{let s=`<g stroke="#fff" stroke-opacity=".38" stroke-width="4">`;for(let i=0;i<=b;i+=st)s+=`<path d="M${x+i} ${y}V${y+h}"/>`;for(let i=0;i<=h;i+=st)s+=`<path d="M${x} ${y+i}H${x+b}"/>`;return s+`</g><rect x="${x}" y="${y-14}" width="${b}" height="30" fill="#fff"/><rect x="${x}" y="${y-14}" width="${b}" height="8" fill="${ROOD}"/>`;};
const poort=`<g fill="${NAVY}"><path d="M150 860V470H330V860Z M670 860V470H850V860Z M125 480 240 250 355 480Z M645 480 760 250 875 480Z M320 860V560H680V860Z M320 570 355 480H645L680 570Z M234 255V205H246V255Z M754 255V205H766V255Z"/></g><g fill="#ffd9a0"><path d="M215 590V550Q240 520 265 550V590Z M735 590V550Q760 520 785 550V590Z M215 700V650H265V700Z M735 700V650H785V700Z M400 560V525H430V560Z M485 560V525H515V560Z M570 560V525H600V560Z"/></g><path d="M400 860V740Q500 620 600 740V860Z" fill="${BLAUW}"/>`;
const held1=svg('0 0 1000 1000',grond(BLAUW)+`<circle cx="720" cy="300" r="230" fill="${ROOD}"/><circle cx="720" cy="300" r="230" fill="none" stroke="#fff" stroke-width="10" opacity=".5"/>${poort}<rect y="856" width="1000" height="144" fill="${ROOD}"/><rect y="856" width="1000" height="12" fill="#fff"/><path d="M0 930H1000" stroke="#fff" stroke-width="5" opacity=".5"/>`);
const held2=svg('0 0 1000 1000',grond(ROOD)+`<g fill="#fff" opacity=".1">${Array.from({length:14},(_,i)=>`<path d="M500 420 L${500+Math.cos(i*.449)*1400} ${420+Math.sin(i*.449)*1400} L${500+Math.cos(i*.449+.2)*1400} ${420+Math.sin(i*.449+.2)*1400}Z"/>`).join('')}</g>${net(0,640,1000,360,50)}<g transform="translate(500 330) rotate(-12) scale(1.55) translate(-180 -124)">${kei()}</g>`);
const held3=svg('0 0 1000 1000',grond(NAVY)+`<path d="M0 760 L1000 420 V1000 H0Z" fill="${BLAUW}"/>${net(0,700,1000,300,46)}<g stroke="#fff" stroke-linecap="round" stroke-width="14" opacity=".55"><path d="M120 120 L300 235"/><path d="M60 250 L270 330"/><path d="M230 60 L370 170"/></g><g transform="translate(470 400) rotate(18)">${balIn(210,3)}</g>`);
const zaal=svg('0 0 1600 1000',`<rect width="1600" height="1000" fill="${NAVY}"/><path d="M0 700 H1600 V1000 H0Z" fill="#7c1a2c"/><path d="M0 700 H1600" stroke="#fff" stroke-width="8"/><path d="M0 0H1600V120H0Z" fill="#050d36"/>${[200,600,1000,1400].map(x=>`<path d="M${x-70} 60H${x+70}L${x+220} 700H${x-220}Z" fill="${BLAUW}" opacity=".16"/><rect x="${x-70}" y="44" width="140" height="18" fill="#fff"/>`).join('')}${net(0,430,1600,190,38)}<path d="M200 1000L520 700M1400 1000L1080 700" stroke="#fff" stroke-width="8"/>`);
(async()=>{
 const {chromium}=require('playwright');const b=await chromium.launch(),p=await b.newPage();
 const shot=async(s,w,h,f,type,doorzichtig)=>{await p.setViewportSize({width:w,height:h});await p.setContent(`<body style="margin:0;background:transparent">${s.replace('<svg ',`<svg style="display:block;width:${w}px;height:${h}px" preserveAspectRatio="xMidYMid slice" `)}`);
  if(type==='webp'){const d=await p.evaluate(async([s,w,h])=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ','<svg width="'+w+'" height="'+h+'" '));await i.decode();const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);return c.toDataURL('image/webp',.9);},[s,w,h]);const buf=Buffer.from(d.split(',')[1],'base64');if(f)fs.writeFileSync(path.join(R,f),buf);return d;}
  await p.screenshot({path:path.join(R,f),omitBackground:!!doorzichtig});};
 fs.writeFileSync(path.join(R,'bal.svg'),bal);
 [['held-poort',held1],['held-kei',held2],['held-bal',held3],['zaal',zaal]].forEach(([n,s])=>fs.writeFileSync(path.join(R,'img',n+'.svg'),s));
 await shot(icoon(.93,0,true),512,512,'icon-512.png');await shot(icoon(.93,0,true),192,192,'icon-192.png');await shot(icoon(.93,0,true),180,180,'apple-touch-icon.png');
 await shot(icoon(.78,0,true),512,512,'icon-maskable-512.png');await shot(embleem,32,32,'favicon-32.png','png',true);await shot(embleem,96,96,'favicon-96.png','png',true);
 // witte volleybal voor de statusbalk van Android (alleen vorm, geen kleur)
 await shot(svg('-104 -104 208 208',`<mask id="m"><circle r="98" fill="#fff"/><g fill="none" stroke="#000" stroke-width="11">${[0,120,240].map(g=>`<g transform="rotate(${g})"><path d="M0 0 C37 -15 51 -54 42 -102 M-31 -21 C-10 -42 -10 -73 -22 -103"/></g>`).join('')}</g></mask><circle r="98" fill="#fff" mask="url(#m)"/>`),96,96,'badge-96.png','png',true);
 const logo=await shot(embleem,400,400,null,'webp');
 const f=path.join(R,'index.html');let h=fs.readFileSync(f,'utf8');h=h.replace(/(<img class="logo"[^>]*?)width="\d+" height="\d+" src="[^"]*"/,(_,a)=>a+'width="400" height="400" src="'+logo+'"');fs.writeFileSync(f,h);
 await b.close();
})();
