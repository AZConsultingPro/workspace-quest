const WQURL='';
const WQclasses=['2EPC · CAP','1MCVA · Bac Pro','2nde Pro','BTS 1 MOS'];
const wqId=()=>crypto.randomUUID();
const cleanKey=t=>t.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ +/g,' ');
const validName=t=>/^[\p{L}][\p{L}\p{M} ’'.-]{0,38}$/u.test(t);
async function wqSend(p){
 if(!WQURL)throw Error('Collecte non activée. Conservez votre export.');
 let c=new AbortController(),timeout=setTimeout(()=>c.abort(),45000);
 try{
 const r=await fetch(WQURL,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...p,app:'wq3'}),signal:c.signal,keepalive:true});
 if(!r.ok)throw Error('Service indisponible');
 const a=await r.json();if(!a.ok||a.id!==p.id)throw Error('Envoi refusé. Vérifiez les informations et le code du jeu, le cas échéant.');
 }finally{clearTimeout(timeout)}
}
function wqCSV(rows,name){
 let csv='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v??'').replace(/^(?=\s*[=+@-])/,"'").replaceAll('"','""')+'"').join(';')).join('\r\n');
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function wqDate(t){
 let d=new Date(t),z=n=>String(n).padStart(2,'0');
 return z(d.getDate())+'/'+z(d.getMonth()+1)+'/'+d.getFullYear()+' '+z(d.getHours())+':'+z(d.getMinutes())+':'+z(d.getSeconds())
}
async function wqCopy(rows,el){
 if(!rows.length){el.textContent='Aucune séance à copier pour ce profil.';return}
 const text=rows.map(r=>r.map(v=>String(v??'').replace(/[\r\n\t]/g,' ').replace(/^(?=\s*[+@=-])/,"'")).join('\t')).join('\n');
 try{await navigator.clipboard.writeText(text);el.textContent=rows.length+' ligne(s) copiée(s). Enseignant · collez en colonne A à la première ligne vide de « Dépôts V3 ». Le bilan se met à jour automatiquement.'}
 catch{el.textContent='Copiez les lignes sélectionnées avec Ctrl+C.';let box=document.createElement('textarea');box.value=text;el.append(box);box.select()}
}
