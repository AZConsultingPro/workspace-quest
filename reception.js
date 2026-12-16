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
