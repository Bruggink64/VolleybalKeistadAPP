// Maakt historie-data.js (Clubhistorie) uit de openbare JSON-API van de Nevobo.
// Gebruik: node tools/historie.mjs            (elk jaar in juni, als het seizoen klaar is)
// De Nevobo geeft van oude seizoenen alleen nog de eigen regel (plek, gespeeld, punten, status), niet meer de hele stand
// en ook niet de naam van de poule. De klasse komt daarom uit de poulecode, bijv. "regio-west-d2i-11" = Dames 2e klasse I.
// Het script stopt als het een code niet kent, zodat er nooit stil een team ontbreekt.
import fs from 'fs';
import {CLUB} from './club.mjs';
const API='https://api.nevobo.nl',EERSTE=2015; // verder terug heeft de Nevobo geen gegevens
const alle=async u=>{const o=[];while(u){const r=await fetch(API+u,{headers:{Accept:'application/ld+json'}});if(!r.ok)throw new Error(r.status+' '+u);const d=await r.json();o.push(...d['hydra:member']);u=d['hydra:view']&&d['hydra:view']['hydra:next'];}return o;};

const NIV={sup:['Superdivisie',10],top:['Topdivisie',9],1:['Eerste divisie',8],2:['Tweede divisie',7],3:['Derde divisie',6]};
const JK={t:['Topklasse',6],h:['Hoofdklasse',5],1:['1e klasse',4],2:['2e klasse',3],3:['3e klasse',2],4:['4e klasse',1]};
// poulecode -> {k klasse, l niveau, h helft}; null = telt niet mee (promotiewedstrijden)
export function klasse(code){
 let m;const L=x=>x?' '+x.toUpperCase():'';
 if(/^(pd|cm6f)/.test(code))return null;
 if(m=/^s[hd]$/.exec(code))return {k:NIV.sup[0],l:10,h:0};
 if(m=/^t[hd]([a-z]?)$/.exec(code))return {k:NIV.top[0]+L(m[1]),l:9,h:0};
 if(m=/^([123])([a-z])[hd]$/.exec(code))return {k:NIV[m[1]][0]+L(m[2]),l:NIV[m[1]][1],h:0};
 if(m=/^[hd]p([a-z])$/.exec(code))return {k:'Promotieklasse'+L(m[1]),l:5,h:0};
 if(m=/^[hd]([1-4])([a-z])$/.exec(code))return {k:m[1]+'e klasse'+L(m[2]),l:5-m[1],h:0};
 if(m=/^[mjx][abc]([th1-4])([a-z])([12])$/.exec(code))return {k:JK[m[1]][0]+L(m[2]),l:JK[m[1]][1],h:+m[3]};
 if(m=/^ca([2-6])(\d)([a-z])([12])$/.exec(code))return {k:'Niveau '+m[1]+', '+m[2]+'e klasse'+L(m[3]),l:0,h:+m[4]};
 if(m=/^([1-3])zv([12])$/.exec(code))return {k:['Eerste','Tweede','Derde'][m[1]-1]+' divisie',l:0,h:+m[2]};
 return undefined;
}
const STATUS={promotie:'P',promotiewedstrijden:'PD',degradatie:'D',degradatiewedstrijden:'DD',handhaving:'H'};
const nu=new Date(),laatste=nu.getMonth()>=5?nu.getFullYear()-1:nu.getFullYear()-2,uit=[],onbekend=[];
for(let y=laatste;y>=EERSTE;y--){
 const s=y+'-'+(y+1);
 for(const m of await alle('/competitie/pouleindelingen?vereniging=/relatiebeheer/verenigingen/'+CLUB.code.toLowerCase()+'&seizoen=/seizoenen/'+s)){
  const [regio,comp,poule]=m.poule.split('/').slice(3),t=(/([A-Z]{1,2}\d? \d+)$/.exec(m.omschrijving||'')||[])[1];
  if(!t||!m.positie||!m.gespeeld||/beker|toernooi|regiokampioenschap/.test(comp)||regio==='kampioenschappen')continue;
  const code=poule.slice(regio.length+1).replace(/-\d+$/,''),k=klasse(code);
  if(k===null)continue;if(!k){onbekend.push(s+' '+t+' '+m.poule);continue;}
  const st=m.buitenMededinging&&m.buitenMededinging.waarde?'BM':m.kampioen?'K':STATUS[(m.status&&m.status.waarde)||'']||'';
  uit.push({s,h:k.h,t,k:k.k,l:k.l,p:m.positie,g:m.gespeeld,n:m.punten,st,b:[m.setsVoor,m.setsTegen,m.puntenVoor,m.puntenTegen]});
 }
 console.log(s,uit.filter(x=>x.s===s).length);
}
if(onbekend.length){console.error('onbekende poulecode:\n'+onbekend.join('\n'));process.exit(1);}
const volg=['DS','HS','MA','JA','MB','JB','MC','JC','XC','N6','N5','N4','N3','N2','XZ'],w=t=>{const [a,n]=t.split(' ');return (volg.indexOf(a)<0?99:volg.indexOf(a))*100+ +n;};
uit.sort((a,b)=>b.s.localeCompare(a.s)||w(a.t)-w(b.t)||b.h-a.h);
fs.writeFileSync(new URL('../historie-data.js',import.meta.url),'// historie-data.js – eindstanden van '+CLUB.naam+', gemaakt door tools/historie.mjs uit de API van de Nevobo. Niet met de hand wijzigen.\n'
 +'// s seizoen, h helft (0 = hele seizoen), t team, k klasse, l niveau voor de ladder, p plek, g gespeeld, n punten,\n'
 +'// st K kampioen, P promotie, PD promotiewedstrijden, H handhaving, D degradatie, DD degradatiewedstrijden, BM buiten mededinging, b sets en ballen voor/tegen\n'
 +'window.VVWHIST=[\n'+uit.map(x=>JSON.stringify(x)).join(',\n')+'\n];\n');
console.log(uit.length,'eindstanden',[...new Set(uit.map(x=>x.t.split(' ')[0]))].join(' '));
