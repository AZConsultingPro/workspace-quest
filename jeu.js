'use strict';
const $=s=>document.getElementById(s), stage=$('stage'), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),colors=['#2360ca','#db6c1b','#058369','#ab46b0','#d93661','#5e55b5','#10859e','#9e5d37','#43611c','#452d7d','#546473','#d4a045'];
const btn=(id,label,style='')=>'<button type="button" class="'+style+'" id="'+id+'">'+label+'</button>',on=(id,f)=>{if($(id))$(id).onclick=f};
const memory='wq3.game';let g=null,pool=[],timer,audio,muted=true,notes=[],sending=false;
try{g=JSON.parse(sessionStorage.getItem(memory))}catch{}
const saveGame=()=>{try{if(g)sessionStorage.setItem(memory,JSON.stringify(g));else sessionStorage.removeItem(memory)}catch{}};
const initial=g?.cls??Math.max(0,Number(new URLSearchParams(location.search).get('classe'))||0);
const teamName=i=>'Îlot '+(i+1),score=t=>t.bits.reduce((a,b)=>a+b,0),mark=t=>(score(t)*20/g.n).toLocaleString('fr-FR',{maximumFractionDigits:2});
function tune(kind){if(muted||!audio)return;
 const seq={intro:[392,494,587,784,740,587,494,587,784],win:[523,659,784,1047,784,880,988,1047,1319],ding:[784,1047],end:[523,392]}[kind];
 seq.forEach((f,i)=>{let o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.14;o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.12,t+.018);v.gain.exponentialRampToValueAtTime(.0001,t+.4);o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.41)})
}
on('sound',()=>{audio??=new AudioContext();muted=!muted;if(!muted){audio.resume();tune('intro')}else audio.suspend();$('sound').textContent=muted?'♫ Son désactivé':'♫ Son activé';$('sound').setAttribute('aria-pressed',String(!muted))});
function screen(html){clearInterval(timer);stage.innerHTML=html;scrollTo(0,0)}
function setup(){
 let cls=g?.cls??initial,theme=Number(new URLSearchParams(location.search).get('m'));
 screen(`<section class="dark"><div class="eyebrow">01 / Préparer la partie · Mode enseignant</div><h1>Quel outil pour quelle mission ?</h1><p>Chaque îlot écrit sa réponse avant la fin du temps. Au signal, tous montrent leur choix. L’îlot tiré au sort le justifie. Après la correction, le professeur attribue les points.</p><div class="row">${btn('demo','Essayer avec 3 îlots fictifs','primary')}${btn('guide','Règles et notation')}</div>
 <div id="rules" class="off"><p class="line">QCU = un choix. QCM = toutes les bonnes lettres, sans erreur. 1 point par îlot pour une réponse juste, 0 sinon. Pas de malus. Le professeur peut ajuster les points avant validation. Exemple : 8/10 donne 16/20 à chaque membre présent. Les absents ne sont pas comptés.</p><p>Le mode ciblé porte sur une mission. Le mode cumulatif va de la première mission à celle choisie. En mode général, les questions sont réparties entre les missions. Le chronomètre est indicatif.</p><p>Aucun code pour les élèves. ${WQURL?'Le professeur utilise son code en fin de partie pour envoyer les scores au tableau privé.':'Le suivi est local. Le professeur peut exporter les scores en fin de partie.'} En démonstration, aucun envoi. Le jeu reste dans cet onglet jusqu’à sa fermeture ou une nouvelle partie.</p></div></section>
 <div class="cols"><section class="box"><div class="eyebrow">Parcours</div><h2>Choisir les questions</h2>
 <label>Classe<select id="cls">${WQclasses.map((c,i)=>'<option value="'+i+'" '+(i===cls?'selected':'')+'>'+c+'</option>').join('')}</select></label>
 <label>Mode<select id="scope"><option value="all">Général · les 12 missions</option><option value="one">Ciblé · une mission</option><option value="mix">Cumulatif · de 1 à…</option></select></label>
 <label id="target">Mission<select id="topic">${topics.map((m,i)=>'<option value="'+i+'">'+(i+1)+' · '+m+'</option>').join('')}</select></label>
 <div class="cols"><label>Questions<select id="n"><option>10</option><option>20</option><option>30</option></select></label><label>Secondes par question<input type="number" id="duration" value="40" min="5" max="300"></label></div>
 <details><summary>Repères pour les élèves</summary><p>Les lettres sont mélangées. Écrivez sur votre ardoise et préparez une justification. Le professeur déclenche chaque question et affiche le corrigé.</p></details></section>
 <section class="box"><div class="eyebrow">Présences</div><h2>Composer les îlots</h2><label>Prénoms de la classe<textarea id="names" rows="3" placeholder="Un prénom par ligne, ou séparés par des virgules"></textarea></label>
 <div class="fine">Prénoms uniquement. Pour deux homonymes, ajoutez une initiale distincte. Un repère facultatif comme « Lou | A » ou « Sam | B » équilibre les groupes.</div>
 <div class="row line">${btn('list','Actualiser la liste')}${btn('all','Tous')}${btn('none','Aucun')}<b id="total"></b></div><div class="row" id="presence"></div>
 <div class="cols line"><label>Répartition<select id="assign"><option value="auto">Roulette</option><option value="manual">Manuelle ou derniers îlots</option></select></label><label>Îlots<input id="count" type="number" value="2" min="2" max="12"></label></div>
 <div id="feedback" role="alert"></div>${btn('generate','Préparer les équipes →','primary')}</section></div>
 <details class="box"><summary>Enseignant · regrouper les bilans CSV</summary><p>Sur votre ordinateur, sélectionnez les fichiers « Workspace-Quest-classe-prénom » ou « Lexique-Game » reçus. Ils sont traités dans cet onglet. Fermez-le après le transfert. Évitez de projeter cette étape.</p>
 <input id="imports" type="file" accept=".csv" multiple><button id="collect" class="primary" disabled>Copier les lignes pour Sheets</button><div class="notice" role="status" id="importinfo">Aucun fichier sélectionné.</div></details>`);
 let result=[];
 $('imports').onchange=async e=>{
 const files=[...e.target.files];result=[];$('collect').disabled=true;
 try{for(let file of files){result.push(...parseSheetData(await file.text()))}
 $('importinfo').textContent=files.length+' fichier(s) · '+result.length+' ligne(s). En cas de doublon, le dernier dépôt est conservé.';$('collect').disabled=!result.length}
 catch(err){result=[];$('importinfo').textContent='Vérifiez les fichiers. '+err.message+'. Seuls les bilans de séances ou de parties au format V3 sont acceptés.'}
 };
 on('collect',()=>wqCopy(result,$('importinfo')));
 const update=()=>$('target').hidden=$('scope').value==='all';
 if(location.search.includes('m=')&&topics[theme]){$('scope').value='one';$('topic').value=theme}
 if(g&&!g.demo){$('scope').value=g.mode;$('topic').value=g.m;$('n').value=g.n;$('duration').value=g.duration;$('count').value=g.teams.length;$('assign').value=g.manual?'manual':'auto'}
 $('scope').onchange=update;update();
 const tally=()=>$('total').textContent=stage.querySelectorAll('#presence input:checked').length+' présents';
 function list(){
 const before=new Set([...stage.querySelectorAll('#presence input:not(:checked)')].map(e=>pool[e.value]?.name));
 const seen=new Set();pool=[];$('feedback').textContent='';
 for(let item of $('names').value.split(/[;,\n]/).filter(t=>t.trim())){let [name,tag='']=item.split('|').map(s=>s.trim().replace(/ +/g,' '));
 if(!validName(name)||seen.has(cleanKey(name))){$('feedback').textContent='Prénom invalide ou en double. Vérifiez les initiales.';return false}
 seen.add(cleanKey(name));pool.push({name,tag})}
 $('presence').innerHTML=pool.map((o,i)=>'<label class="chip"><input type="checkbox" '+(before.has(o.name)?'':'checked')+' value="'+i+'">'+esc(o.name)+'</label>').join('');tally();return true
 }
 function reloadNames(){$('presence').innerHTML='';$('names').value=sessionStorage.getItem('wq3.roster.'+$('cls').value)||'';list()}
 reloadNames();$('cls').onchange=reloadNames;$('names').onchange=list;$('presence').onchange=tally;on('list',list);
 for(let id of ['all','none'])on(id,()=>{if(!list())return;stage.querySelectorAll('#presence input').forEach(e=>e.checked=id==='all');tally()});
 on('guide',()=>$('rules').classList.toggle('off'));
 function build(demo){
 const count=demo?3:+$('count').value,cls=+$('cls').value,mode=$('scope').value,m=+$('topic').value,n=+$('n').value,duration=+$('duration').value,manual=!demo&&$('assign').value==='manual';
 if(!demo&&!list())return;
 let people=demo?['Ambre','Corail','Jade','Indigo','Rose','Sable'].map(name=>({name,tag:''})):[...stage.querySelectorAll('#presence input:checked')].map(e=>pool[e.value]);
 if(!Number.isInteger(duration)||duration<5||duration>300||!Number.isInteger(count)||count<2||count>12||people.length<count||people.length>50){$('feedback').textContent='Prévoyez 2 à 12 îlots, au moins un présent par îlot, 50 présents maximum et 5 à 300 secondes.';return}
 if(!demo)sessionStorage.setItem('wq3.roster.'+cls,$('names').value);
 const teams=Array.from({length:count},()=>({names:[],bits:[]}));let round=0;
 for(let p of manual?people:mix(people).sort((a,b)=>a.tag.localeCompare(b.tag)))teams[round++%count].names.push(p.name);
 g={id:wqId(),start:Date.now(),cls,mode,m,n,duration,manual,demo,teams,deck:deckFor(mode,m,n),step:'teams',r:0,turn:-1,theme:mode==='all'?'Général':(mode==='one'?'Ciblé · ':'Cumulatif · 1 à ')+(m+1)+' '+topics[m]};
 if(manual){g.turn=0;let previous=JSON.parse(sessionStorage.getItem('wq3.groups.'+cls)||'null');
 if(previous?.length===count&&previous.flat().slice().sort().join('|')===people.map(p=>p.name).sort().join('|'))previous.forEach((names,i)=>g.teams[i].names=names)}
 saveGame();teamsPage();if(!manual)spin()
 }
 on('generate',()=>build(false));on('demo',()=>build(true))
}
function topLine(){return '<div class="row line"><span class="pill">'+(g.demo?'Démonstration · aucun envoi':WQclasses[g.cls])+'</span><b>'+g.theme+'</b><span>'+g.n+' questions · '+g.duration+' s</span></div>'}
function teamsPage(){
 screen(topLine()+`<section class="dark"><div class="bar"><div class="dial" id="dial"></div><div><div class="eyebrow">02 / Les équipes</div><h1 id="chosen">${g.turn<0?'Tirage des îlots':teamName(g.turn)+' ouvre la discussion'}</h1>Chaque équipe répond à toutes les questions.</div>${btn('spin','Tirer le premier îlot')}</div></section>
 <div class="teams">${g.teams.map((t,i)=>'<div class="team" style="--t:'+colors[i]+'"><h2>'+teamName(i)+'</h2>'+t.names.map((name,j)=>'<div class="bar">'+esc(name)+'<select aria-label="Îlot de '+esc(name)+'" data-p="'+i+','+j+'">'+g.teams.map((_,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+teamName(k)+'</option>').join('')+'</select></div>').join('')+'</div>').join('')}</div>
 <section class="box line"><p>Modifiez les îlots avec les menus à côté des prénoms. Chaque îlot doit avoir au moins un membre.</p><div class="row">${btn('start','Lancer la première question','primary')}${btn('back','Modifier les réglages')}</div></section>`);
 $('start').disabled=g.turn<0||g.teams.some(t=>!t.names.length);
 for(let el of stage.querySelectorAll('[data-p]'))el.onchange=()=>{let [i,j]=el.dataset.p.split(',');g.teams[el.value].names.push(...g.teams[i].names.splice(j,1));saveGame();teamsPage()};
 on('spin',spin);on('back',()=>{sessionStorage.removeItem(memory);setup()});on('start',()=>{if(!g.demo)sessionStorage.setItem('wq3.groups.'+g.cls,JSON.stringify(g.teams.map(t=>t.names)));g.start=Date.now();ask()})
}
function spin(){
 const el=$('dial');el.classList.remove('spin');void el.offsetWidth;el.classList.add('spin');$('start').disabled=$('spin').disabled=true;
 let end=Date.now()+1280;tune('intro');timer=setInterval(()=>{let i=Math.floor(Math.random()*g.teams.length);$('chosen').textContent=teamName(i)+'…';if(Date.now()>=end){clearInterval(timer);g.turn=i;saveGame();teamsPage()}},90)
}
function scores(){return '<div class="row line">'+g.teams.map((t,i)=>'<span class="score '+(i===(g.turn+g.r)%g.teams.length?'focus':'')+'" style="--t:'+colors[i]+'">'+teamName(i)+' <strong>'+score(t)+'</strong></span>').join('')+'</div>'}
function ask(){g.step='ask';g.deadline=Date.now()+g.duration*1000;g.paused=null;g.award=[];saveGame();question()}
function question(){
 let q=g.deck[g.r],reveal=g.step==='reveal',lead=(g.turn+g.r)%g.teams.length;
 screen(topLine()+scores()+`<section class="dark"><div class="bar"><b>Question ${g.r+1} / ${g.n} · ${topics[q.m]} · ${q.multi?'QCM · plusieurs réponses':'QCU · une réponse'}</b><span class="clock" id="clock"></span></div>
 <div class="track"><div id="gauge"></div></div><h1>${esc(q.question)}</h1>
 <div class="bar"><span>${teamName(lead)} justifie son choix · Tous les îlots répondent</span><div class="row">${reveal?'':btn('pause',g.paused===null?'Pause':'Reprendre')+btn('show','Afficher la correction','primary')}</div></div></section>
 <div class="answers">${q.choices.map(([t,ok],i)=>'<div class="answer '+(reveal&&ok?'ok':'')+'"><b>'+'ABCD'[i]+'</b>'+esc(t)+(reveal&&ok?' ✓':'')+'</div>').join('')}</div>
 ${reveal?`<div class="box line"><p><b>Pourquoi ?</b> ${esc(q.why)}</p><p>Cochez les îlots qui ont donné la réponse complète. Chaque coche vaut un point.</p><div class="row">${g.teams.map((t,i)=>'<label class="earn"><input type="checkbox" data-pt="'+i+'" '+(g.award.includes(i)?'checked':'')+'> '+teamName(i)+' +1</label>').join('')}</div><div class="row line">${btn('yes','Tous')}${btn('no','Aucun')}${btn('next',g.r===g.n-1?'Valider et afficher le podium':'Valider et passer à la suite →','primary')}</div></div>`:''}
 <div class="row line">${btn('exit','Quitter la partie')}${btn('full','Plein écran')}</div>`);
 on('full',async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{toastGame('Utilisez le plein écran du navigateur.')}});
 on('exit',()=>{if(confirm('Quitter la partie sans envoyer de score ?')){g=null;saveGame();setup()}});
 function tick(){let s=Math.max(0,Math.ceil((g.paused??(g.deadline-Date.now()))/1000));$('clock').textContent=reveal?'Corrigé':s?s+' s':'Temps écoulé';$('gauge').style.width=(reveal?100:s*100/g.duration)+'%';if(!s&&!reveal){clearInterval(timer);$('pause').disabled=true;tune('end')}}
 if(!reveal)timer=setInterval(tick,250);tick();
 on('pause',()=>{if(g.paused===null)g.paused=Math.max(0,g.deadline-Date.now());else{g.deadline=Date.now()+g.paused;g.paused=null}saveGame();question()});
 on('show',()=>{g.step='reveal';tune('ding');saveGame();question()});
 const boxes=[...stage.querySelectorAll('[data-pt]')],change=()=>{g.award=boxes.filter(e=>e.checked).map(e=>+e.dataset.pt);saveGame()};
 boxes.forEach(e=>e.onchange=change);
 for(let id of ['yes','no'])on(id,()=>{boxes.forEach(e=>e.checked=id==='yes');change()});
 on('next',()=>{if(!g.award.length&&!confirm('Aucun point pour cette question ?'))return;g.teams.forEach((t,i)=>t.bits.push(+g.award.includes(i)));if(++g.r<g.n)ask();else{g.step='end';saveGame();tune('win');finish()}})
}
function toastGame(t){let p=document.createElement('p');p.className='notice';p.textContent=t;stage.append(p)}
function finish(){
 const ranked=g.teams.map((t,i)=>({...t,i})).sort((a,b)=>score(b)-score(a)),rank=t=>ranked.filter(x=>score(x)>score(t)).length+1;
 screen(topLine()+`<section class="dark"><div class="eyebrow">03 / Résultats</div><h1>Bravo à ${ranked.filter(t=>rank(t)===1).map(t=>teamName(t.i)).join(' et ')} !</h1><p>Chaque membre présent conserve le score de son îlot, ramené sur 20.</p></section><div class="podium">${[ranked[1],ranked[0],ranked[2]].filter(Boolean).map(t=>'<div class="'+(rank(t)===1?'first':'')+'">N° '+rank(t)+' · '+teamName(t.i)+'<strong>'+score(t)+' / '+g.n+'</strong>'+mark(t)+' /20</div>').join('')}</div>
 <section class="box"><h2>Classement complet</h2>${ranked.map(t=>'<p class="bar"><b>'+rank(t)+' · '+teamName(t.i)+'</b><span>'+t.names.map(esc).join(', ')+'</span><strong>'+mark(t)+' /20</strong></p>').join('')}
 <details><summary>Revoir les corrections et les points attribués</summary>${g.deck.map((q,i)=>'<div class="notice"><b>'+(i+1)+'. '+esc(q.question)+'</b><br>'+esc(q.why)+'<br>Point obtenu par '+(g.teams.map((t,k)=>t.bits[i]?teamName(k):'').filter(Boolean).join(', ')||'aucun îlot')+'</div>').join('')}</details></section>
 <section class="box"><h2>Suivi enseignant</h2>${g.demo?'Démonstration sans transmission.':g.sent?'<p>✓ Réception confirmée dans le suivi privé.</p>':WQURL?'<p>Vérifiez les présences et les scores. Seul le professeur peut valider l’envoi des résultats des équipes.</p><details><summary>Où trouver le code enseignant ?</summary><p>Coupez la projection avant d’ouvrir votre classeur de suivi privé. Le code se trouve dans l’onglet « Réglages V3 », cellule B2. Ne saisissez jamais votre mot de passe Google ici.</p></details><label>Code enseignant<input type="password" maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false" id="pin"></label>'+btn('push','Envoyer les scores au suivi privé','primary'):'<p>Envoi automatique non activé. Copiez le résultat dans « Dépôts V3 » du classeur privé ou conservez le CSV.</p>'}
 <p id="feedback" role="status"></p><div class="row line">${g.demo?'':btn('copier','Copier pour Sheets','primary')}${btn('csv','Exporter le bilan CSV')}${btn('new','Nouvelle partie')}</div></section>`);
 on('push',async()=>{if(sending||g.demo||g.sent||!WQURL)return;if(!$('pin').value.trim()){$('feedback').textContent='Renseignez le code enseignant.';return}
 let code=$('pin').value.trim();$('pin').value='';sending=true;$('new').disabled=$('push').disabled=true;$('feedback').textContent='Envoi en cours…';
 try{await wqSend({type:'game',id:g.id,cl:WQclasses[g.cls],start:g.start,n:g.n,theme:g.theme,teams:g.teams,code});g.sent=true;saveGame();finish()}catch(e){$('feedback').textContent=e.message+' Vous pouvez réessayer sans doublon ou exporter le bilan.';$('new').disabled=$('push').disabled=false}finally{sending=false}});
 if(!g.demo&&!g.sent&&WQURL&&$('pin'))$('pin').onkeydown=e=>{if(e.key==='Enter'&&!e.repeat){e.preventDefault();$('push').onclick()}};
 const outRows=()=>g.teams.flatMap((t,i)=>t.names.map(name=>[g.id+'_'+cleanKey(name),WQclasses[g.cls],name,wqDate(g.start),'Jeu','','','','','',score(t),g.n,String(20*score(t)/g.n).replace('.',','),teamName(i),g.theme,'Points par question · '+t.bits.join(' ')]));
 on('copier',()=>wqCopy(outRows(),$('feedback')));
 on('csv',()=>wqCSV(g.demo?[['Démonstration','Îlot','Score','Sur'],...ranked.map(t=>['Fictif',teamName(t.i),score(t),g.n])]:[sheetHeaders,...outRows()],'Lexique-Game-'+g.id.slice(0,8)));
 on('new',()=>{if(!g.demo&&!g.sent&&!confirm('Avez-vous copié ou exporté le bilan avant de quitter cette partie ?'))return;sessionStorage.removeItem(memory);setup()})
}
if(g?.step==='end')finish();else if(g?.step==='teams'){teamsPage();if(g.turn<0)spin()}else if(g)question();else setup();
