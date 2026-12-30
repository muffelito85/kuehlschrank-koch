// Anmeldung, Speichern und Abgleich über Supabase. Die Oberfläche steckt in app.js.
window.Daten=(()=>{
const C=window.KOCH_CONFIG,fam=C.familyId;let sb,ui,user=null,kanal=null,uhr=0;
// Je Bereich: offene Schreibvorgänge und ein Zähler, damit eine alte Antwort nie eine neue Eingabe überschreibt
const B={};let kette=Promise.resolve(),bekannt=new Map,geladen=false;
const zeile=i=>({id:i.id,family_id:fam,name:i.n,compartment:i.f,unsure:!!i.x,use_soon:!!i.b});
const holen={
 vorrat:async()=>{const r=await sb.from('kitchen_items').select('*').eq('family_id',fam).order('created_at').order('id').limit(1000);return[r,d=>{const l=d.map(z=>({id:z.id,n:z.name,f:z.compartment,x:z.unsure,b:z.use_soon}));bekannt=new Map(l.map(i=>[i.id,JSON.stringify(zeile(i))]));geladen=true;ui.status('');ui.vorrat(l)}]},
 dok:async()=>{const r=await sb.from('kitchen_docs').select('key,data').eq('family_id',fam);return[r,d=>d.forEach(z=>ui.dok(z.key,z.data))]},
 rezepte:async()=>{const r=await sb.from('kitchen_recipes').select('id,recipe,cooked_at,liked').eq('family_id',fam).order('cooked_at',{ascending:false}).limit(300);return[r,d=>ui.rezepte(d.map(z=>({id:z.id,r:z.recipe,am:z.cooked_at,gut:z.liked})))]}};
for(const k in holen)B[k]={offen:0,nr:0,letzte:''};
const lade=async k=>{const b=B[k],wer=user;if(!wer||b.offen)return;const nr=++b.nr;let r,f;try{[r,f]=await holen[k]()}catch(e){r={error:e}}
 if(user!==wer||nr!==b.nr||b.offen)return;
 if(r.error){if(!geladen)ui.status('Der gespeicherte Stand ist gerade nicht erreichbar. Ich versuche es weiter.');return}
 const s=JSON.stringify(r.data);if(s!==b.letzte){b.letzte=s;f(r.data)}};
const ladeAlles=()=>Promise.all(Object.keys(holen).map(lade));
// Schreibt der Reihe nach. Danach kommt immer der echte Stand vom Server, auch wenn etwas schiefging.
const schreibe=(k,f)=>{const b=B[k],wer=user;b.offen++;b.nr++;return kette=kette.then(async()=>{let ok=false;if(user===wer&&wer)try{const r=await f();if(r?.error)throw r.error;ok=true}catch{ui.toast('Das ließ sich nicht speichern. Bitte noch mal versuchen.')}
 b.offen--;b.letzte='';lade(k);return ok})};
const vorrat=items=>{const soll=new Map(items.map(i=>[i.id,zeile(i)])),neu=[...soll.values()].filter(z=>bekannt.get(z.id)!==JSON.stringify(z)),weg=[...bekannt.keys()].filter(i=>!soll.has(i));
 if(!neu.length&&!weg.length)return;bekannt=new Map([...soll].map(([i,z])=>[i,JSON.stringify(z)]));
 // Neues zuerst: Bricht die Verbindung ab, ist schlimmstenfalls etwas doppelt, aber nichts verloren
 return schreibe('vorrat',async()=>{if(neu.length){const r=await sb.from('kitchen_items').upsert(neu);if(r.error)return r}
  for(let i=0;i<weg.length;i+=100){const r=await sb.from('kitchen_items').delete().eq('family_id',fam).in('id',weg.slice(i,i+100));if(r.error)return r}})};
const dok=(key,data)=>{const x=JSON.parse(JSON.stringify(data));return schreibe('dok',()=>sb.from('kitchen_docs').upsert({family_id:fam,key,data:x}))};
const rezept=b=>schreibe('rezepte',()=>sb.from('kitchen_recipes').upsert({id:b.id,family_id:fam,recipe:b.r,cooked_at:b.am,liked:b.gut}));
const rezeptWeg=id=>schreibe('rezepte',()=>sb.from('kitchen_recipes').delete().eq('id',id).eq('family_id',fam));
const ki=async(body,signal)=>{const{data,error}=await sb.functions.invoke(C.aiFunction,{body,signal});if(!error)return data;
 if(signal.aborted)throw{code:'abbruch'};const r=error.context;if(!(r instanceof Response))throw{code:'offline'};
 const j=await r.json().catch(()=>null);throw{code:j?.code&&/^[a-z_]+$/.test(j.code)?j.code:r.status==404?'not_configured':r.status==401?'unauthorized':'busy'}};
const aus=t=>{user=null;clearInterval(uhr);if(kanal){sb.removeChannel(kanal);kanal=null}bekannt=new Map;geladen=false;for(const k in B){B[k].letzte='';B[k].nr++}ui.leer();ui.login(t||'')};
const rein=async()=>{const{data}=await sb.auth.getSession(),u=data.session?.user;if(!u){aus();return''}if(user)return'';
 const m=await sb.from('family_members').select('family_id').eq('family_id',fam).eq('user_id',u.id).maybeSingle();
 if(m.error){const t='Keine Verbindung. Bitte gleich noch mal versuchen.';aus(t);setTimeout(()=>{if(!user)rein()},8000);return t}
 if(!m.data){const t='Dieses Konto ist noch nicht für die Familie freigeschaltet.';aus(t);return t}
 if(user)return'';user=u.id;ui.login(null);
 kanal=sb.channel('koch-'+fam);for(const[t,k]of[['kitchen_items','vorrat'],['kitchen_docs','dok'],['kitchen_recipes','rezepte']])kanal.on('postgres_changes',{event:'*',schema:'public',table:t},()=>lade(k));kanal.subscribe();
 clearInterval(uhr);uhr=setInterval(()=>{if(!document.hidden)ladeAlles()},30000);ladeAlles();return''};
const anmelden=async(email,password)=>{const r=await sb.auth.signInWithPassword({email,password}).catch(error=>({error}));if(r.error)return/invalid login/i.test(r.error.message)?'E-Mail oder Passwort stimmt nicht.':/confirm/i.test(r.error.message)?'Bitte bestätige zuerst deine E-Mail-Adresse.':'Anmelden klappt gerade nicht. Bitte gleich noch mal versuchen.';return rein()};
// Nur dieses Gerät abmelden, nicht alle
const abmelden=async()=>{await kette;await sb.auth.signOut({scope:'local'}).catch(()=>{});aus('Du bist abgemeldet.')};
const start=u=>{ui=u;sb=window.supabase.createClient(C.url,C.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 sb.auth.onAuthStateChange(e=>{if(e=='SIGNED_OUT'&&user)setTimeout(()=>aus(),0)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)ladeAlles()});addEventListener('online',ladeAlles);
 if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});rein()};
async function bringLink(items){
 const {data,error}=await sb.functions.invoke('kitchen-bring',{body:{items}});
 if(error||typeof data?.token!=='string'||!/^[\w-]{40,1400}$/.test(data.token))throw Error('Import nicht verfügbar');
 const page=C.url.replace(/\/$/,'')+'/functions/v1/kitchen-bring/'+data.token;
 // Wie im Bring!-Widget enthält src die URL des Rezept-Parsers.
 const parser='https://api.getbring.com/rest/bringrecipes/parser?url='+page;
 const src=btoa(parser).replaceAll('+','-').replaceAll('/','_');
 const deep='https://deeplink.getbring.com/import?type=RECIPE&src='+src;
 const params=new URLSearchParams({pid:'importWidget',c:'kuehlschrank-koch',
  deep_link_value:deep,af_web_dp:deep,is_retargeting:'false',af_channel:'importRecipe'});
 return 'https://enjoy.getbring.com/ZAzR?'+params;
}
return{bringLink,start,anmelden,abmelden,vorrat,dok,rezept,rezeptWeg,ki}})();
