import { createClient } from 'npm:@supabase/supabase-js@2.121.0';

const family = '11111111-1111-4111-8111-111111111111';
const headers = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'authorization, apikey, x-client-info, content-type',
  'access-control-allow-methods': 'POST, GET, OPTIONS',
  'cache-control': 'private, no-store',
  'x-robots-tag': 'noindex, nofollow',
  'referrer-policy': 'no-referrer',
  'content-security-policy': "default-src 'none'",
};
const url = Deno.env.get('SUPABASE_URL')!;
const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const enc = new TextEncoder();
const key = (async () => {
  const base = await crypto.subtle.importKey('raw', enc.encode(service), 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'HKDF', hash:'SHA-256', salt:enc.encode(url),
    info:enc.encode('kitchen-bring-v1')}, base, {name:'AES-GCM',length:256}, false, ['encrypt','decrypt']);
})();
function reply(status:number) {
  return new Response(null,{status,headers});
}
async function issue(items:string[]) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const body = enc.encode(JSON.stringify({items, until:Date.now()+600000}));
  if (body.length > 950) return reply(413);
  const bytes = await crypto.subtle.encrypt({name:'AES-GCM',iv},await key,body);
  const token = btoa(String.fromCharCode(...iv,...new Uint8Array(bytes)))
    .replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  return Response.json({token},{headers});
}
async function read(token:string) {
  if (!/^[\w-]{40,1400}$/.test(token)) return reply(404);
  try {
    const bytes = Uint8Array.from(atob(token.replaceAll('-','+').replaceAll('_','/')), c=>c.charCodeAt(0));
    const data = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},await key,bytes.slice(12));
    const {items,until} = JSON.parse(new TextDecoder().decode(data));
    if (Date.now() >= until) return reply(410);
    const recipe = JSON.stringify({'@context':'https://schema.org','@type':'Recipe',
      name:'Fehlende Zutaten',recipeYield:'1 Portion',recipeIngredient:items})
      .replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026');
    const page = '<!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" lang="de"><head>'+
      '<title>Fehlende Zutaten</title><script type="application/ld+json">'+recipe+
      '</script></head><body><h1>Fehlende Zutaten</h1></body></html>';
    return new Response(page,{headers:{...headers,'content-type':'application/xhtml+xml; charset=utf-8'}});
  } catch { return reply(404); }
}
Deno.serve(async req=>{
  if (req.method==='OPTIONS') return reply(204);
  if (req.method==='GET' || req.method==='HEAD') return read(new URL(req.url).pathname.split('/').pop() || '');
  if (req.method!=='POST') return reply(405);
  const jwt = req.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1];
  if (!jwt) return reply(401);
  const sb = createClient(url, service, {auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error} = await sb.auth.getUser(jwt);
  if (error || !data.user) return reply(401);
  const member = await sb.from('family_members').select('user_id')
    .eq('family_id',family).eq('user_id',data.user.id).maybeSingle();
  if (member.error || !member.data) return reply(403);
  if (Number(req.headers.get('content-length'))>8192) return reply(413);
  const body = await req.json().catch(()=>null);
  const items = body?.items;
  if (!Array.isArray(items) || !items.length || items.length>30 ||
    !items.every(x=>typeof x==='string' && x.trim() && x.length<=160 && !/[\x00-\x1f]/.test(x))) return reply(400);
  return issue(items);
});
