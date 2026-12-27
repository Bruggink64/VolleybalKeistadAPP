// club-config.js – alles wat bij de club hoort op één plek. Laadt als allereerste script (index.html), vóór alle andere.
// De app van AVV Keistad (Amersfoort) heeft een eigen Firebase-project (fb). Maak je fb leeg, dan staan inloggen,
// Beheer, ideeën sturen en ranglijsten online uit. App-mail en AI-hulp zijn niet ingesteld (mail, recaptcha, meedenk leeg). Programma, uitslagen en standen komen rechtstreeks van de Nevobo.
// Zet hier nooit een e-mailadres of een geheime sleutel neer: iedereen kan dit bestand lezen.
(function(){
'use strict';
const C=window.CLUB={
 code:'CKL7S2R',                       // verenigingscode bij de Nevobo
 naam:'AVV Keistad',kort:'Keistad',voluit:'Volleybalvereniging Keistad',site:'avvkeistad.nl',
 // thuishallen: id bij de Nevobo, korte naam, en hoe de naam in het programma eruitziet. De eerste is het vertrekpunt bij uitwedstrijden.
 hallen:[
  {id:'/accommodatie/sporthallen/sportcomplex-amerena',naam:'Amerena',herken:/amerena/i},
  {id:'/accommodatie/sporthallen/nieuwland',naam:'Nieuwland',herken:/nieuwland/i}],
 // de drie vlakken van de banner op Home: links, midden, rechts (bestanden in img/). Leeg = de eigen tekening. De foto's komen van
 // avvkeistad.nl en worden gebruikt met akkoord van de club.
 banner:[
  {src:'heren1.webp',alt:'Teamfoto van Heren 1',stand:'50% 40%'},
  {src:'dames1.webp',alt:'Teamfoto van Dames 1',stand:'50% 40%'},
  {src:'jubileum.webp',alt:'Trui met 25 jaar AVV Keistad en de Lange Jan',stand:'40% 50%'}],
 bannerFoto:'Foto Heren 1: Melanie Barbie Fotografie. Andere foto\'s: avvkeistad.nl',
 // eigen Firebase-project (Projectinstellingen > Jouw apps). apiKey en projectId zijn openbaar; de regels in tools/firestore.rules beveiligen.
 fb:{apiKey:'AIzaSyCp4aMTCnzXrM4hyyRj98Fsb_M3O5d97V0',projectId:'keistad-volleybalapp',appId:'1:185419155428:web:a18e84c762d132b43b29f1',recaptcha:''},
 vrij:true,                            // trainingen en Net-duik ook zonder inloggen. Op false: trainingen alleen voor trainers
 vapid:'BBGLQMHhmi4MBOv6nxWPzBIT7Rx_7kTRcAvuSSVCkc_PR4sdNATzSQt7wRJZkka7AauDVR5oW3lEKFMIABpSCxQ',                            // openbare sleutel voor pushmeldingen
 mail:'',wekker:'https://keistad-wekker.yannick-bruggink.workers.dev/nu',web3forms:'',       // eigen diensten voor mail en directe meldingen
 meedenk:'',                           // adres van de AI-meedenker (tools/meedenker); leeg = de knop Idee? opent het gewone formulier
 taken:true,                           // op true zodra de meldingen-taken draaien en tools/firestore.rules is gepubliceerd: Wie van ons? en Net-duik-duel
 repo:'Bruggink64/VolleybalKeistadAPP',
 host:'bruggink64.github.io'
};
C.online=!!(C.fb.apiKey&&C.fb.projectId);
C.hal=w=>C.hallen.find(h=>h.herken.test(w&&w.zaal||''))||null;

// ---- eigen opslag ----
// Deze app staat op hetzelfde webadres als andere apps van dezelfde maker en deelt daardoor de opslag van de browser.
// Alle sleutels krijgen hier 'ksd:' ervoor, zodat de apps elkaars gegevens nooit lezen of overschrijven.
const VOOR='ksd:',P=window.Storage&&Storage.prototype;
C.sleutel=k=>k==null?k:VOOR+k;
if(P&&!P.__ksd){
 const g=P.getItem,s=P.setItem,r=P.removeItem;
 P.getItem=function(k){return g.call(this,VOOR+k);};
 P.setItem=function(k,v){return s.call(this,VOOR+k,v);};
 P.removeItem=function(k){return r.call(this,VOOR+k);};
 P.clear=function(){for(let i=this.length-1;i>=0;i--){const k=this.key(i);if(k&&k.indexOf(VOOR)===0)r.call(this,k);}};
 Object.defineProperty(P,'__ksd',{value:1});
}
// ---- vangnet ----
// Zonder eigen database gaat er niets naar Firebase, wat een onderdeel van de app ook probeert.
if(!C.online&&window.fetch){
 const echt=window.fetch,DICHT=/^https:\/\/(firestore|identitytoolkit|securetoken|firebaseinstallations|firebaseappcheck|firebasevertexai|fcmregistrations)\.googleapis\.com\//;
 window.fetch=function(u,o){const a=typeof u==='string'?u:u&&u.url||String(u);
  return DICHT.test(a)?Promise.reject(Object.assign(new Error('nog geen database'),{code:'proef'})):echt.call(window,u,o);};
}
})();
