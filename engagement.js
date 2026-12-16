/* Suivi individuel V3. L'identité portée par les Forms reste gérée par validations.js. */
(()=>{
'use strict';
const TAB='wq3.current',OUT='wq3.pending',LOG='wq3.history';
const age=14*86400000;
function read(k,d,st=localStorage){try{return JSON.parse(st.getItem(k))??d}catch{return d}}
function put(k,v,st=localStorage){try{st.setItem(k,JSON.stringify(v));return true}catch{toast('Sauvegarde impossible. Exportez votre bilan avant de quitter.');return false}}
const cls=()=>CLASSES[state.profile.classe].label;
const retryAfter=new Map();
let s=read(TAB,null,sessionStorage),last=Date.now(),action=last,timer,busy=false,info='',idle=false;
const valid=()=>s&&s.name===state.profile.name&&s.cl===cls();
// Une séance démarrée en mode local ne bascule jamais automatiquement en ligne.
if(!valid()||Date.now()-s.start>8*3600000||s.destination!==(WQURL||'')){
 s=null;sessionStorage.removeItem(TAB)
}
const archived=()=>Object.values(read(LOG,{})).filter(p=>p.name===state.profile.name&&p.cl===cls()&&p.type==='solo');
const pending=()=>Object.values(read(OUT,{})).filter(p=>p.destination===WQURL&&Date.now()-p.start<age);
function paint(){
 const zone=$('wq3status');if(!zone)return;
 const count=pending().filter(p=>p.name===state.profile.name&&p.cl===cls()).length;
 zone.textContent=(valid()?'Séance de '+s.name+' · '+Math.floor(s.sec/60)+' min '+String(Math.floor(s.sec)%60).padStart(2,'0')+' s estimées · ':'')+(info||(WQURL?'Prêt pour le suivi privé.':'Bilan sur cet appareil.'))+(count?' · '+count+' séance(s) en attente':'')
}
async function send(){
 if(busy||!WQURL||!navigator.onLine)return;
 const packet=pending().filter(p=>(retryAfter.get(p.id)||0)<=Date.now()).sort((a,b)=>a.start-b.start)[0];if(!packet)return;
 busy=true;
 try{const {destination,...data}=packet;await wqSend(data);let q=read(OUT,{});if(q[packet.id]?.version===packet.version){delete q[packet.id];put(OUT,q)}retryAfter.delete(packet.id);if(!q[packet.id]&&packet.name===state.profile.name&&packet.cl===cls())info='Réception confirmée à '+new Date().toLocaleTimeString('fr-FR')}
 catch{retryAfter.set(packet.id,Date.now()+25000);if(packet.name===state.profile.name&&packet.cl===cls())info='Envoi non confirmé. Nouvelle tentative automatique.'}
 finally{busy=false;paint();if(pending().length)setTimeout(send,1700)}
}
function tick(){
 let now=Date.now();if(valid()&&!document.hidden&&now-action<90000&&now-last<4500){s.sec+=Math.max(0,now-last)/1000}
 last=now;paint()
}
function record(event,fast=false){
 if(!valid())return;
 tick();const mod=MODS.findIndex(x=>x.id===current);
 if(mod>=0&&!s.seen.includes(mod))s.seen.push(mod);
 const p={...s,event,version:++s.version,sec:Math.floor(s.sec),elapsed:Date.now()-s.start,checks:MODS.map(m=>m.steps.flatMap((_,i)=>state.checks[m.id]?.[i]?[i]:[])),done:MODS.flatMap((m,i)=>state.declared[m.id]&&m.steps.every((_,j)=>state.checks[m.id]?.[j])?[i]:[]),answers:Q.map((q,i)=>state.answers[i]||null)};
 put(TAB,s,sessionStorage);
 const history=read(LOG,{});history[p.id]={...p,acquired:metrics().questions};put(LOG,Object.fromEntries(Object.entries(history).slice(-100)));
 if(WQURL){const q=read(OUT,{});q[p.id]=p;put(OUT,Object.fromEntries(Object.entries(q).filter(([,v])=>Date.now()-v.start<age)));clearTimeout(timer);if(fast)send();else timer=setTimeout(send,2200)}
 paint()
}
function stop(){if(s){record('fin',true);s=null;sessionStorage.removeItem(TAB)}}
function start(){if(!validName(state.profile.name)){toast('Enregistrez votre prénom et votre classe.');return}
 last=action=Date.now();s={type:'solo',destination:WQURL,id:wqId(),cl:cls(),name:state.profile.name,sec:0,version:0,seen:[],start:last};info='';record('profil',true);render()}
const actionEvent=()=>{action=Date.now()};
['pointerdown','keydown','scroll','touchstart'].forEach(k=>document.addEventListener(k,actionEvent,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{last=Date.now();if(document.hidden)record('pause',true);else action=last});
window.addEventListener('pagehide',()=>record('pause',true));window.addEventListener('online',send);
setInterval(tick,1000);setInterval(()=>{if(valid()&&!document.hidden&&Date.now()-action<92000)record('activité');else send()},60000);
window.wqTrack=(event)=>{if(event==='module'||event==='quiz')record(event);if(event==='check'||event==='declare')record('pratique')};
const original=render;
function draw(){
 const n=Object.keys(CLASSES).indexOf(state.profile.classe),i=MODS.findIndex(m=>m.id===current);
 const href='jeu.html?classe='+n+(i>=0&&i!==11?'&m='+i:'');
 const b=document.createElement('section');b.className='panel wq3';
 b.innerHTML='<div class="row between"><div><small>MODE CLASSE · TNI</small><h2>Lexique Game</h2></div><a class="btn" href="'+href+'">Jouer en équipe →</a></div>'+(current==='home'?'<p>10, 20 ou 30 questions · Roulette des présents · Scores en direct</p><details><summary>Objectifs et règles de la séance</summary><p>Choisissez le bon outil pour un besoin scolaire ou professionnel, réalisez les manipulations dans Google et justifiez vos choix. Les missions sont libres. Les validations individuelles passent par les quatre Forms.</p><p>Pour le jeu, tous les îlots répondent sur ardoise et un îlot explique son choix. Un point par réponse exacte. Le score de l’équipe est ramené sur 20 pour chaque présent. Les absents ne sont pas notés. Les résultats du jeu restent distincts du travail individuel.</p></details>':'');
 if(current==='home')$('main').prepend(b);else $('main').append(b);
 const status=document.createElement('section');status.className='panel wq-status';
 status.innerHTML='<div class="row between"><b id="wq3status" role="status"></b><div class="row">'+(valid()?'<button class="btn secondary" id="wqstop">Terminer ma séance</button>':'')+'<button class="btn outline" id="history">Bilan de mes séances (.csv)</button><button class="btn outline" id="copywq">Copier pour Sheets</button></div></div><div id="copyInfo" role="status" class="notice"></div>';
 if(valid()||current==='home')b.after(status);
 paint();
 if($('wqstop'))$('wqstop').onclick=()=>{stop();info=WQURL?'Séance terminée · En attente de confirmation.':'Séance terminée.';go('home')};
 const outRows=()=>archived().map(p=>{const quiz=p.acquired??p.answers.filter((a,i)=>a&&a.length===Q[i].a.length&&a.every(k=>Q[i].a.includes(k))).length;return [p.id+'_'+cleanKey(p.name),p.cl,p.name,wqDate(p.start),'Séance',p.sec,p.seen.length,p.done.length,quiz,quiz+p.done.length*3,'','','','',p.seen.map(i=>MODS[i].title).join(' / '),'Étapes cochées · '+p.checks.flat().length+' · Fin '+wqDate(p.start+p.elapsed)+' · Dernières réponses (indices depuis 0) · '+p.answers.map((a,i)=>a?(i+1)+' : '+a.join('+'):'').filter(Boolean).join(' | ')]});
 if($('copywq'))$('copywq').onclick=()=>{
 if(valid())record('activité');
 wqCopy(outRows(),$('copyInfo'))
 };
 if($('history'))$('history').onclick=()=>{
 if(valid())record('activité');const rows=archived();if(!rows.length){toast('Aucune séance enregistrée pour ce profil.');return}
 wqCSV([sheetHeaders,...outRows()],'Workspace-Quest-'+state.profile.classe+'-'+state.profile.name);
 $('copyInfo').textContent='Remettez ce fichier CSV à votre enseignant par le canal privé indiqué en classe.';
 };
 if(current!=='home')return;
 const hint=document.createElement('p');hint.className='notice';
 hint.textContent=(WQURL?'En démarrant, vous transmettez à votre enseignant votre prénom, votre classe, les horaires, le temps actif estimé, les modules, les étapes et vos réponses aux quiz, y compris les acquis déjà enregistrés dans ce profil.':'Le suivi des séances est local pour le moment. Exportez votre bilan pour le remettre à votre enseignant.')+' Le temps s’arrête hors de cette page ou après 90 secondes sans action. Les manipulations dans Google se vérifient avec vos productions. Vous pouvez explorer librement sans démarrer de séance.';
 $('saveprofile').parentElement.before(hint);
 $('saveprofile').textContent=valid()?'Enregistrer mes informations':'Démarrer ma séance';
 $('saveprofile').onclick=()=>{
 const name=$('studentname').value.trim().replace(/ +/g,' '),surname=$('studentsurname').value.trim(),classe=$('studentclass').value,email=$('studentemail').value.trim();
 if(!validName(name)){toast('Saisissez un prénom valide. Pour un homonyme, ajoutez une initiale.');return}
 const same=state.profile.name===name&&state.profile.classe===classe&&(!state.profile.surname||!surname||state.profile.surname===surname);
 if(!same&&state.profile.name){
 stop();put(KEY+'.saved.'+state.profile.classe+'.'+cleanKey(state.profile.name),state);
 const prior=read(KEY+'.saved.'+classe+'.'+cleanKey(name),null);
 state=prior&&(!prior.profile?.surname||prior.profile.surname===surname)?prior:{checks:{},answers:{},declared:{},earned:{},settings:state.settings}
 }
 state.profile={name,surname,classe,email};save();if(!valid())start();else render()
 };
 $('reset').onclick=()=>{if(!confirm('Effacer ce profil et son historique local ? Les résultats déjà transmis restent chez votre enseignant.'))return;stop();
 for(let k of [LOG,OUT]){let ar=read(k,{});for(let p of archivedFor(ar))delete ar[p.id];put(k,ar)}
 function archivedFor(ar){return Object.values(ar).filter(p=>p.name===state.profile.name&&p.cl===cls())}
 localStorage.removeItem(KEY+'.saved.'+state.profile.classe+'.'+cleanKey(state.profile.name));localStorage.removeItem(KEY);location.reload()};
}
render=function(){original();draw()};render();send();
})();
