{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),cp=o=>JSON.parse(JSON.stringify(o)),uid=()=>crypto.randomUUID();
const FACH={milch:'Milch und Käse',wurst:'Wurst, Fleisch und Eier',glas:'Gläser, Saucen und Getränke',gemuese:'Gemüse und Obst',vorrat:'Vorratsregal',obst:'Obstkorb'};
const GER=['Herd','Backofen','Heißluftfritteuse','Mikrowelle','Mixer','Grill','OptiGrill','Slow Cooker','Waffeleisen','Thermomix'];
const ART={schnell:'Schnell',gut:'Richtig gut',fast:'Fast alles da'};
const g=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${SCH+s}</svg>`;
const L='stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round" fill="none"',SCH='<ellipse cx="32" cy="61" rx="23" ry="3" fill="#0a3a2e" opacity=".22"/>';
const glas=(c,d)=>`<path d="M14 24q0-6 5-6h26q5 0 5 6v31q0 6-6 6H20q-6 0-6-6z" fill="${c}"/><path d="M40 18h5q5 0 5 6v31q0 6-6 6h-7q5-20 3-43z" fill="${d}"/><path d="M14 31h36v18H14z" fill="#fff6e0"/><path d="M40 31h10v18H40z" fill="#ead9b5"/><path d="M20 37h16M20 43h10" stroke="${d}" stroke-width="3" stroke-linecap="round"/><rect x="15" y="8" width="34" height="11" rx="3" fill="#d8433a"/><path d="M40 8h6q3 0 3 3v5q0 3-3 3h-6z" fill="#a52c25"/><path d="M19 23v5" ${L}/>`;
const becher=(c,d)=>`<path d="M10 25h44l-5 32q-1 4-5 4H20q-4 0-5-4z" fill="#fff"/><path d="M42 25h12l-5 32q-1 4-5 4h-5z" fill="#d9e4e8"/><path d="M12 34h40l-2.600 17H14.600z" fill="${c}"/><path d="M41 34h11l-2.600 17H39.500z" fill="${d}"/><circle cx="26" cy="42.500" r="5" fill="#fff"/><rect x="7" y="17" width="50" height="9" rx="4" fill="${c}"/><path d="M13 20h20" ${L}/>`;
const flasche=(c,d,k)=>`<path d="M25 14h14v7q9 5 9 15v20q0 5-5 5H21q-5 0-5-5V36q0-10 9-15z" fill="${c}"/><path d="M37 14h2v7q9 5 9 15v20q0 5-5 5h-6q4-22 0-47z" fill="${d}"/><rect x="24" y="3" width="16" height="12" rx="3" fill="${k}"/><path d="M16 36h32v15H16z" fill="#ffe9ad"/><path d="M39 36h9v15h-9z" fill="#eccb78"/><circle cx="29" cy="43.500" r="4.500" fill="${c}"/><path d="M21 32q0-5 4-8" ${L}/>`;
const kugel=(c,d,x='')=>`<circle cx="32" cy="38" r="23" fill="${c}"/><path d="M44 18a23 23 0 0 1-22 41q26-6 22-41z" fill="${d}"/><path d="M16 35q1-8 8-12" ${L}/>${x}`;
const tuete=(c,d)=>`<path d="M14 12h36l3 45q0 4-4 4H15q-4 0-4-4z" fill="${c}"/><path d="M40 12h10l3 45q0 4-4 4h-9q3-25 0-49z" fill="${d}"/><path d="M13 6h38v8H13z" fill="${d}"/><rect x="18" y="26" width="22" height="22" rx="11" fill="#fff6e0"/>`;
const ICON=[
[/apfelmark|apfelmus/i,glas('#d9c06a','#a98f3c')],[/rotes pesto|tomatensauce|pastasauce|tomatensoße|pastasoße|sauer-sauce|salsa/i,glas('#d9562c','#a83a17')],[/brühe|bouillon/i,glas('#b5702c','#83490f')],
[/\btee\b|tee$/i,'<path d="M8 22h48v38H8z" fill="#5da63f"/><path d="M46 22h10v38H46z" fill="#3f7d28"/><path d="M8 22l6-9h48l-6 9z" fill="#83c462"/><rect x="14" y="30" width="26" height="22" rx="4" fill="#fff6e0"/><path d="M20 38h12v4q0 5-6 5t-6-5zM32 39q5 0 4 3t-5 2" fill="none" stroke="#3f7d28" stroke-width="2.500"/>'],
[/mango/i,'<path d="M7 42Q5 20 28 15q22-4 29 15 5 20-15 27-30 8-35-15z" fill="#f2a32c"/><path d="M42 15q12 3 15 15 5 20-15 27-12 3-20 1 34-8 20-43z" fill="#dd5a35"/><path d="M15 36q2-9 11-13" '+L+'/><path d="M30 15q0-5 4-9" stroke="#6b431f" stroke-width="4" stroke-linecap="round" fill="none"/>'],
[/maracuja|passionsfrucht/i,'<circle cx="24" cy="36" r="20" fill="#5a2f55"/><path d="M11 32q2-9 10-11" '+L+'/><circle cx="43" cy="43" r="18" fill="#6d3a66"/><circle cx="43" cy="43" r="14.500" fill="#fbe9d3"/><circle cx="43" cy="43" r="11" fill="#f5b321"/><g fill="#33201a"><circle cx="39" cy="39" r="2"/><circle cx="46" cy="38" r="2"/><circle cx="48" cy="45" r="2"/><circle cx="41" cy="47" r="2"/></g>'],
[/ingwer/i,'<path d="M5 48q0-10 13-11 1-15 11-16 9 0 8 12 5 0 7-6 3-8 11-5 8 5 2 16-6 10-18 11-4 10-16 11Q6 60 5 48z" fill="#dcb277"/><path d="M22 28q5 3 11 1M12 42q3 6 2 12M44 32q4 4 9 4" stroke="#a97a3d" stroke-width="2.500" stroke-linecap="round" fill="none"/>'],
[/litschi|lychee/i,'<circle cx="21" cy="42" r="17" fill="#b8434c"/><circle cx="45" cy="44" r="15" fill="#9c323d"/><g fill="#e58a8a"><circle cx="15" cy="37" r="2"/><circle cx="23" cy="34" r="2"/><circle cx="19" cy="44" r="2"/><circle cx="27" cy="43" r="2"/><circle cx="22" cy="52" r="2"/><circle cx="42" cy="39" r="2"/><circle cx="50" cy="41" r="2"/><circle cx="45" cy="49" r="2"/></g><path d="M21 25q1-9 9-13" stroke="#6b431f" stroke-width="4" stroke-linecap="round" fill="none"/>'],
[/popcorn|grieß|oats|stärke|oblaten/i,tuete('#e98a5a','#c0622f')],
[/marmelade|konfitüre|gelee/i,glas('#8e1537','#650b25')],
[/saure gurke|gewürzgurke|gurken im|essiggurke|cornichon|pesto|oliven(?!öl)|kapern/i,glas('#7fa53a','#587a22')],
[/honig/i,glas('#f0a01e','#c67a0a')],[/nutella|nuss.?nougat|schoko/i,glas('#5b2f1a','#3d1d0e')],
[/ketchup|tomatenmark|bbq|chili.?sauce|sriracha/i,flasche('#d42d1f','#a31c12','#3f9a3c')],
[/senf/i,flasche('#f2b41c','#c98c08','#d42d1f')],[/mayo|remoulade|dressing|aioli/i,flasche('#f6eed6','#dccfa9','#3b82c4')],[/\böl\b|olivenöl/i,flasche('#b7b52c','#8a8a18','#3a3f1a')],
[/gurke|zucchini/i,'<path d="M4 46q2-6 9-4 20 0 34-14 6-5 11-1 5 5 0 11Q42 60 16 58 4 57 4 46z" fill="#3f9440"/><path d="M58 27q5 5 0 11Q42 60 16 58q-9-1-11-6 32 3 53-25z" fill="#2b7030"/><path d="M14 47q18-1 33-13" stroke="#93d470" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 6" fill="none"/>'],
[/paprika/i,'<path d="M13 25q-7 16 5 31 6 7 14 3 8 4 14-3 12-15 5-31-7-9-19-2-12-7-19 2z" fill="#e3372a"/><path d="M44 19q5 1 7 6 7 16-5 31-5 6-12 4 16-14 10-41z" fill="#b01f16"/><path d="M32 24q-4 16 0 34" stroke="#b01f16" stroke-width="2.500" fill="none"/><path d="M18 29q-3 9 1 17" '+L+'/><path d="M22 23q10-7 20 0-5 5-10 1-5 4-10-1z" fill="#3f9440"/><path d="M32 22q-1-9 6-13" stroke="#3f9440" stroke-width="6" fill="none" stroke-linecap="round"/>'],
[/halber apfel/i,'<path d="M32 22q-10-7-19 1-8 12 3 28 7 9 16 5 9 4 16-5 11-16 3-28-9-8-19-1z" fill="#d23a2e"/><path d="M32 26q-9-5-15 1-6 10 3 23 5 7 12 3 7 4 12-3 9-13 3-23-6-6-15-1z" fill="#fff3cf"/><path d="M32 30q-7 9 0 18 7-9 0-18z" fill="#f0dca0"/><ellipse cx="30" cy="39" rx="1.800" ry="4" fill="#5d3315"/><ellipse cx="35" cy="39" rx="1.800" ry="4" fill="#5d3315"/><path d="M32 22q0-7 4-11" stroke="#6b431f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 14q8-9 16-5-6 10-16 5z" fill="#5fb04b"/>'],
[/apfel|äpfel/i,'<path d="M32 23q-11-8-20 1-8 13 4 29 7 9 16 5 9 4 16-5 12-16 4-29-9-9-20-1z" fill="#d23a2e"/><path d="M45 20q4 1 7 4 8 13-4 29-6 8-14 6 17-14 11-39z" fill="#a3221a"/><path d="M17 29q-3 8 1 16" '+L+'/><path d="M32 23q0-8 4-12" stroke="#6b431f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 15q8-9 16-5-6 10-16 5z" fill="#5fb04b"/>'],
[/birne/i,'<path d="M32 13q9 0 11 13 2 7 8 14 5 20-19 21-24-1-19-21 6-7 8-14 2-13 11-13z" fill="#c9cf45"/><path d="M38 15q4 4 5 11 2 7 8 14 5 20-17 21 17-14 4-46z" fill="#9da328"/><path d="M20 42q-2 6 1 10" '+L+'/><path d="M32 14q0-6 4-9" stroke="#6b431f" stroke-width="4" fill="none" stroke-linecap="round"/>'],
[/traube/i,'<path d="M32 18V6" stroke="#6b431f" stroke-width="4" stroke-linecap="round"/><g fill="#7a3f94"><circle cx="18" cy="23" r="8"/><circle cx="32" cy="22" r="8"/><circle cx="46" cy="23" r="8"/><circle cx="25" cy="35" r="8"/><circle cx="39" cy="35" r="8"/></g><g fill="#5d2b75"><circle cx="32" cy="46" r="8"/><circle cx="33" cy="55" r="6"/></g><path d="M15 21l2-2M29 20l2-2M22 33l2-2" '+L+'/>'],
[/avocado/i,'<path d="M32 6q11 0 15 17 9 12 5 24-6 14-20 14T12 47q-4-12 5-24Q21 6 32 6z" fill="#3f6b2c"/><path d="M32 12q8 0 11 14 7 10 4 20-4 10-15 10T17 46q-3-10 4-20 3-14 11-14z" fill="#dbe88a"/><circle cx="32" cy="42" r="9" fill="#8a5426"/><path d="M27 40q1-3 4-4" '+L+'/>'],
[/kiwi/i,'<circle cx="32" cy="38" r="23" fill="#80592f"/><circle cx="32" cy="38" r="19" fill="#93c83e"/><circle cx="32" cy="38" r="6" fill="#f1f5cf"/><circle cx="32" cy="38" r="10" fill="none" stroke="#2a2a10" stroke-width="3" stroke-dasharray="2 5"/>'],
[/banane/i,'<path d="M12 16q4 28 38 28 8 0 8 5-10 12-28 10Q4 54 6 17z" fill="#ffd23d"/><path d="M8 30q8 24 49 20-10 11-27 9Q9 55 8 30z" fill="#e5ac17"/><path d="M5 11h8v7H6z" fill="#6b431f"/>'],
[/salat|kohl|brokkoli|spinat|kräuter|petersilie|schnittlauch|rucola|basilikum/i,'<path d="M9 40q-6-10 4-16 1-11 12-10 8-9 16 0 12-1 12 10 9 7 3 17 0 20-24 20T9 40z" fill="#5da63f"/><path d="M16 43q-3-9 6-13 2-8 10-8t10 8q9 4 6 13-2 14-16 14T16 43z" fill="#9ad465"/><path d="M32 57V27M32 46q-9-2-11-10M32 46q9-2 11-10" stroke="#e6f7cf" stroke-width="3" fill="none" stroke-linecap="round"/>'],
[/möhre|karotte/i,'<path d="M20 24q12-7 24 0-2 27-12 37-10-10-12-37z" fill="#f58c26"/><path d="M38 21q4 1 6 3-2 27-12 37 6-20 6-40z" fill="#cf6a0d"/><path d="M25 32h8M27 42h6" stroke="#ffc386" stroke-width="3" stroke-linecap="round"/><path d="M32 22V5M31 22L20 8M33 22L44 8" stroke="#4fa03e" stroke-width="6" stroke-linecap="round"/>'],
[/tomate/i,kugel('#e8402e','#b7271a','<path d="M32 18l-10-3 6 6-5 5 9-3 9 3-5-5 6-6z" fill="#3f9440"/>')],[/zitrone|limette/i,kugel('#ffdc3a','#e0b012')],[/orange|mandarine|clementine|kaki/i,kugel('#f98b22','#d1660a','<circle cx="33" cy="17" r="3" fill="#3f7a2e"/>')],
[/zwiebel|knoblauch|schalotte/i,'<path d="M32 6q1 12 14 18 11 7 9 19-3 17-23 17T9 43q-2-12 9-19Q31 18 32 6z" fill="#d79a4b"/><path d="M34 14q3 6 12 10 11 7 9 19-2 13-16 16 12-20-5-45z" fill="#ab6e27"/><path d="M27 23q-13 12-6 32" '+L+'/>'],
[/kartoffel/i,'<path d="M8 42q-2-16 16-20 22-6 31 9 5 16-9 25-15 7-28 2-9-4-10-16z" fill="#d8ab62"/><path d="M50 26q3 2 5 5 5 16-9 25-12 6-24 3 31-4 28-33z" fill="#b58540"/><g fill="#8d632b"><circle cx="22" cy="36" r="2"/><circle cx="34" cy="31" r="2"/><circle cx="30" cy="46" r="2"/></g>'],
[/pilz|champignon/i,'<path d="M24 36h16l3 20q-11 8-22 0z" fill="#f4e6cf"/><path d="M6 38Q6 13 32 13t26 25q-26 8-52 0z" fill="#c69a6b"/><path d="M42 15q16 6 16 23-7 2-14 3 6-14-2-26z" fill="#9d7247"/>'],
[/^eier|\beier?\b/i,'<g fill="#eec39a"><ellipse cx="17" cy="38" rx="9" ry="14"/><ellipse cx="47" cy="38" rx="9" ry="14"/></g><ellipse cx="32" cy="36" rx="10" ry="15" fill="#fbe3c8"/><path d="M27 29q1-4 4-5" '+L+'/><path d="M3 43q7 5 14 0 8 5 15 0 7 5 15 0 7 5 14 0l-4 15q-1 3-4 3H11q-3 0-4-3z" fill="#a9988a"/><path d="M5 52h54l-2 6q-1 3-4 3H11q-3 0-4-3z" fill="#86766a"/>'],
[/butter|margarine|streichfett/i,'<path d="M5 30h54l-4 27q-1 4-4 4H13q-4 0-4-4z" fill="#2f74bd"/><path d="M46 30h13l-4 27q-1 4-4 4h-8z" fill="#1f5590"/><rect x="3" y="22" width="58" height="9" rx="4" fill="#ffe27a"/><rect x="17" y="38" width="28" height="13" rx="6" fill="#ffe27a"/><path d="M9 25h22" '+L+'/>'],
[/sour|schmand|quark/i,becher('#3b82c4','#24619b')],[/joghurt|pudding/i,becher('#e2688f','#b9446b')],[/cream|creme|crème|sahne|frischkäse/i,becher('#4ba05a','#2f7a3e')],
[/käse|gouda|feta|mozzarella|parmesan/i,'<path d="M3 37L42 15q18 5 19 22v20q0 4-4 4H7q-4 0-4-4z" fill="#ffd34a"/><path d="M3 37h58v20q0 4-4 4H7q-4 0-4-4z" fill="#f7b521"/><g fill="#d18f0a"><circle cx="18" cy="49" r="5.500"/><circle cx="41" cy="46" r="4"/><circle cx="50" cy="56" r="2.500"/><ellipse cx="41" cy="27" rx="5" ry="2.500"/></g><path d="M8 40h48" '+L+'/>'],
[/schinken|wurst|speck|salami|fleisch|hack|bacon|aufschnitt|hähnchen|hühn|pute/i,'<path d="M4 52q-2-9 7-10 8 7 18 0t18 0q12-3 13 9-2 10-13 9-9-4-18 0t-18 0q-6 1-7-8z" fill="#c9483e"/><path d="M7 38q-3-11 7-13 8 7 18 0t17 0q11-1 9 12-3 10-12 8-8-5-16 0t-16 0q-5 1-7-7z" fill="#ee8d83"/><path d="M12 34q10 6 20 0t20 0" stroke="#ffe3dc" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M10 53q10 5 20 0t22 0" stroke="#ffc5ba" stroke-width="4" stroke-linecap="round" fill="none"/>'],
[/fisch|lachs/i,'<path d="M4 40q20-24 42-3l14-11v30L46 45Q24 62 4 40z" fill="#f58f74"/><path d="M4 40q24 9 42 1l14-11v26L46 45Q24 62 4 40z" fill="#d9674c"/><circle cx="16" cy="37" r="2.500" fill="#2a1210"/>'],
[/brot|toast|brötchen|wrap|tortilla|fladen/i,'<path d="M9 29q-7-15 12-16h24q18 1 10 16v28q0 4-4 4H13q-4 0-4-4z" fill="#c07a35"/><path d="M15 29q-5-10 7-10h20q12 0 7 10v23q0 3-3 3H18q-3 0-3-3z" fill="#f6d9a0"/>'],
[/nudel|pasta|spaghetti|penne|reis|mehl|zucker|haferflocken|linsen|couscous|müsli/i,tuete('#f0b43c','#c98a17')],
[/dose|mais|bohnen|kichererbsen|thunfisch|konserve/i,'<path d="M11 15h42v41q-21 10-42 0z" fill="#dfe6e8"/><path d="M11 24h42v24q-21 9-42 0z" fill="#d8433a"/><path d="M42 15h11v41q-5 3-11 4z" fill="#0003"/><ellipse cx="32" cy="15" rx="21" ry="6" fill="#f4f8f9"/><circle cx="29" cy="38" r="7" fill="#ffe9ad"/>'],
[/milch|saft|drink/i,'<path d="M14 24l7-15h22l7 15v33q0 4-4 4H18q-4 0-4-4z" fill="#fff"/><path d="M40 24l3-15 7 15v33q0 4-4 4h-6z" fill="#cbd9e0"/><path d="M14 34h26v18H14zM19 5h26v6H19z" fill="#3b82c4"/><path d="M40 34h10v18H40z" fill="#24619b"/>'],
[/wasser|flasche|limo|cola|bier|wein/i,flasche('#3f8f63','#286a46','#d42d1f')]];
const GLAS=glas('#d9562c','#a83a17'),DOSE='<path d="M7 27h50l-3 30q0 4-4 4H14q-4 0-4-4z" fill="#a9dbe6"/><path d="M45 27h12l-3 30q0 4-4 4h-8z" fill="#7dbccb"/><rect x="4" y="19" width="56" height="10" rx="4" fill="#57a84f"/><path d="M15 34v16" '+L+'/>';
const MILA=`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M30 120q-2-28 12-36h36q14 8 12 36z" fill="#4a2917"/><path d="M33 98q27 13 54 0v9q-27 12-54 0z" fill="#d22f1e"/><circle cx="60" cy="110" r="6" fill="#ffc933"/><path d="M60 14q31 0 34 32 1 18-10 32-9 12-24 12T36 78Q25 64 26 46q3-32 34-32z" fill="#6a3d23"/><path d="M36 24Q17 20 12 42q-4 21 7 31 9 3 13-9 1-18 12-33zM84 24q19-4 24 18 4 21-7 31-9 3-13-9-1-18-12-33z" fill="#472613"/><path d="M60 46q8 0 11 10 11 5 9 16-3 14-20 14T40 72q-2-11 9-16 3-10 11-10z" fill="#80502f"/><path d="M52 78h16v9q0 9-8 9t-8-9z" fill="#ee7f86"/><path d="M60 79v9" stroke="#c9565f" stroke-width="2"/><path d="M60 66v8q-3 7-13 4M60 74q3 7 13 4" stroke="#33190c" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M49 58q11-6 22 0 1 8-11 11-12-3-11-11z" fill="#2c1710"/><path d="M54 59q3-2 6-1" stroke="#fff" stroke-opacity=".6" stroke-width="2.500" stroke-linecap="round"/><g><ellipse cx="44" cy="48" rx="6" ry="6.500" fill="#b8752c"/><ellipse cx="76" cy="48" rx="6" ry="6.500" fill="#b8752c"/><circle cx="44.500" cy="48.500" r="4.300" fill="#1d0d06"/><circle cx="75.500" cy="48.500" r="4.300" fill="#1d0d06"/><circle cx="46" cy="46.500" r="1.700" fill="#fff"/><circle cx="77" cy="46.500" r="1.700" fill="#fff"/></g><path d="M37 38q6-4 11-1M83 38q-6-4-11-1" stroke="#80502f" stroke-width="3.500" stroke-linecap="round" fill="none"/></svg>`;
const icon=i=>g((ICON.find(a=>a[0].test(i.n))||[0,i.f=='glas'?GLAS:DOSE])[1]),bek=n=>ICON.some(a=>a[0].test(n)),bilder=r=>{const o=[],m=new Set;for(const z of r.zutaten){const k=ICON.find(a=>a[0].test(z.name));if(k&&!m.has(k)&&!/\böl\b|zucker|mehl/i.test(z.name)){m.add(k);o.push(icon({n:z.name}))}}if(!o.length)o.push(icon({n:'Kräuter'}));return o.slice(0,3).join('')};
const TELLER='<svg class="teller" viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="104" cy="110" rx="94" ry="92" fill="#000" opacity=".16"/><circle cx="100" cy="100" r="92" fill="#fff"/><circle cx="100" cy="100" r="92" fill="none" stroke="#e6dccb" stroke-width="3"/><circle cx="100" cy="100" r="66" fill="#f5efe4"/><path d="M46 76a60 60 0 0 1 40-34" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/></svg>',KF={schnell:'#ffc933',gut:'#e2503c',fast:'#6fb84c'};
const DEF={pers:2,allergie:'',nicht:'',gern:'',basis:'Salz, Pfeffer, Öl, Zucker, Mehl, Gewürze',ger:['Herd','Backofen']};
const S={tab:'kochen',zeit:30,wunsch:'',v:{items:[]},p:{...DEF},r:{gerichte:[]},buch:[],koch:null};
let ctl=null,ready=false;

// Speichern
const saveV=()=>{Daten.vorrat(S.v.items);drawV()},saveP=()=>{Daten.dok('vorlieben',S.p);drawP();drawV()};
// Macht nur die eigene Änderung rückgängig. Was inzwischen auf dem anderen Handy dazukam, bleibt.
const zurueck=(alt,neu)=>()=>{const a=new Map(alt.map(i=>[i.id,i])),n=new Set(neu.map(i=>i.id)),jetzt=S.v.items.filter(i=>a.has(i.id)||!n.has(i.id)),da=new Set(jetzt.map(i=>i.id));S.v={items:[...jetzt,...alt.filter(i=>!n.has(i.id)&&!da.has(i.id))]};saveV()};
let tt;const toast=(t,undo)=>{$('msg').hidden=false;$('msg').firstChild.textContent=t;const b=$('msg').lastChild;b.hidden=!undo;b.onclick=()=>{undo();$('msg').hidden=true};clearTimeout(tt);tt=setTimeout(()=>$('msg').hidden=true,undo?9000:5000)};

// Zeichnen
const drawTab=()=>{for(const b of $('tabs').children){const on=b.dataset.tab==S.tab;on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');$('v-'+b.dataset.tab).hidden=!on}};
let gez=0,nr=0;const auf6={};
let markieren=false;
$('markieren').onclick=()=>{markieren=!markieren;if(markieren)toast('Tippe auf alles, was weg muss.');drawV()};
const drawV=()=>{const it=S.v.items;nr=0;const neu=ready&&it.length&&gez!==1;if(neu){gez=1;$('innen').classList.add('neu');$('holz').classList.add('neu');setTimeout(()=>{$('innen').classList.remove('neu');$('holz').classList.remove('neu')},2200)}
 const fach=([f,t])=>{const al=it.filter(i=>i.f==f),kurz=(f=='vorrat'||f=='obst')&&al.length>9&&!auf6[f],l=kurz?al.slice(0,6):al;return `<div class="fach ${f=='gemuese'?'lade':f=='vorrat'?'holz':f=='obst'?'holz korb':''}"><h3>${t}</h3><button data-neu="${f}" aria-label="${t}: Zutat hinzufügen">+ Dazu</button><div class="regal">${l.length?l.map(i=>`<button class="ding ${i.x?'x':''} ${i.b?'b':''}" data-id="${esc(i.id)}" style="--i:${nr++}" aria-label="${esc(i.n)}${i.x?', unsicher erkannt':''}${i.b?', bald verbrauchen':''}">${icon(i)}<span><em>${esc(i.n)}</em></span></button>`).join(''):`<p>${ready?'Noch leer':'Wird geladen …'}</p>`}</div>${al.length>9&&(f=='vorrat'||f=='obst')?`<button class="mehr" data-mehr="${f}">${kurz?`Alle ${al.length} zeigen`:'Weniger zeigen'}</button>`:''}</div>`},F=Object.entries(FACH);$('innen').innerHTML=F.slice(0,4).map(fach).join('');$('holz').innerHTML=F.slice(4).map(fach).join('');
 // Bewusst feste Liste, nicht von der KI: nur eindeutig frische, unverarbeitete Sachen
 const H=[[/^(halber |frische |salat)?gurken?$/i,'Gurke in Scheiben'],[/^(halber |roter |grüner )?(apfel|äpfel)$/i,'Apfel ohne Kerne und Gehäuse'],[/^(möhren?|karotten?)$/i,'Möhre'],[/^bananen?$/i,'ein Stück Banane']].filter(h=>it.some(i=>!i.x&&h[0].test(i.n.trim()))).map(h=>h[1]);
 const N=[...it.map(i=>i.n),...S.p.basis.split(',').map(t=>t.trim())].filter((n,k,a)=>/traube|rosine|schoko|kakao|birkenzucker|xylit|zwiebel|schalotte|knoblauch|lauch|avocado|macadamia/i.test(n)&&a.indexOf(n)==k);$('hund').hidden=!H.length&&!N.length;$('hund').innerHTML=MILA+'<span>'+(H.length?'Für Mila fällt auch was ab: '+esc(H.join(', '))+'. Pur und nur ein bisschen.':'')+(N.length?' Nichts für Mila: '+esc(N.join(', '))+'.':'')+'</span>';
 const reste=it.filter(i=>i.b).map(i=>i.n);
 $('reste').hidden=!reste.length;
 $('reste').textContent='Muss weg: '+reste.join(', ');
 $('markieren').hidden=!it.length;
 $('markieren').setAttribute('aria-pressed',markieren);
 $('markieren').textContent=markieren?'Markieren beenden':'Muss weg markieren';
 $('zufall').disabled=$('los').disabled=!it.length||!!ctl};
const drawP=()=>{$('pers').textContent=S.p.pers;for(const k of['allergie','nicht','gern','basis'])if(document.activeElement!==$(k))$(k).value=S.p[k]||'';
 if(!$('geraete').children.length)$('geraete').innerHTML=GER.map(x=>`<button data-g="${x}">${x}</button>`).join('');for(const b of $('geraete').children)b.setAttribute('aria-pressed',S.p.ger.includes(b.dataset.g))};
const drawZ=()=>{for(const b of $('zeit').children)b.setAttribute('aria-pressed',+b.dataset.z==S.zeit)};
const fehlt=r=>r.zutaten.filter(z=>!z.da);
const drawR=()=>{$('karten').className=S.r.gerichte.length?'karten':'';$('karten').innerHTML=S.r.gerichte.map((r,i)=>{const f=fehlt(r);if($('nur').checked&&f.length)return '';return `<article class="karte"><div class="bild" style="--k:${KF[r.art]||KF.gut}">${TELLER}<b>${ART[r.art]||'Vorschlag'}</b><b>${r.min} Min.</b><div class="auf">${bilder(r)}</div></div><h3>${esc(r.titel)}</h3><p>${esc(r.warum)}</p><p class="fehl">${f.length?'<b>Fehlt:</b> '+f.map(z=>esc(z.name)).join(', '):'<b>Alles da.</b>'}</p>${f.length?`<button data-kauf="${i}">Fehlendes für Bring!</button>`:''}<button class="go" data-auf="${i}">Rezept ansehen</button></article>`}).join('')};
const drawB=()=>{const l=[...S.buch].sort((a,b)=>b.am<a.am?-1:1);$('buch').innerHTML=l.map(b=>`<li><div><b>${esc(b.r.titel)}</b><br><span class="note">${new Date(b.am).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})}${b.gut==null?'':b.gut?', gern wieder':', eher nicht nochmal'}</span></div><button data-buch="${esc(b.id)}">Ansehen</button><button data-bweg="${esc(b.id)}" aria-label="${esc(b.r.titel)} löschen">Löschen</button></li>`).join('')||`<li><div class="leer">${MILA}<p>Noch nichts gekocht. Nach dem letzten Schritt kommt das Rezept hierher.</p></div></li>`};
const all=()=>{$('l-mila').innerHTML=MILA;drawTab();drawV();drawP();drawZ();drawR();drawB();$('wunsch').value=S.wunsch};

// KI
const ERR={unauthorized:'Bitte melde dich neu an.',limit:'Das Monatslimit für die KI ist erreicht. Ab dem nächsten Monat geht es weiter, alles andere klappt wie gewohnt.',credit:'Das KI-Guthaben ist aufgebraucht. Lade es auf platform.claude.com wieder auf.',not_configured:'Die KI ist noch nicht fertig eingerichtet. Zutaten kannst du von Hand eintragen.',image:'Mit diesem Bild klappt es nicht. Nimm bitte ein normales JPG- oder PNG-Foto.',incomplete:'Die Antwort war unvollständig. Bitte noch mal versuchen.',refused:'Dazu wollte die KI nichts sagen. Versuch es mit einem anderen Wunsch oder Foto.',busy:'Die KI ist gerade nicht erreichbar. Versuch es gleich noch mal.',offline:'Keine Verbindung. Schau kurz nach dem Internet.'};
const ask=async(txt,anfrage)=>{if(ctl)return null;
 ctl=new AbortController();const c=ctl,t0=Date.now(),sh=()=>$('busytxt').textContent=txt+' '+Math.round((Date.now()-t0)/1000)+' s';$('busy').hidden=false;$('fotos').hidden=true;sh();const iv=setInterval(sh,1000);drawV();$('los').textContent='Moment …';
 try{const x=await anfrage();if(c.signal.aborted)return null;return await Daten.ki(x,c.signal)}catch(e){if(!c.signal.aborted)toast(ERR[e.code]||'Da ist etwas schiefgegangen. Bitte noch mal versuchen.');return null}
 finally{clearInterval(iv);ctl=null;$('busy').hidden=true;$('fotos').hidden=false;$('los').textContent='Gerichte finden';drawV()}};
// Fotos verkleinern. Hohe Fotos in zwei überlappende Hälften teilen, sonst gehen kleine Etiketten verloren
const jpg=async(b,y,h)=>{const k=Math.min(1,1500/Math.max(b.width,h)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(b,0,y,b.width,h,0,0,c.width,c.height);const u=c.toDataURL('image/jpeg',.86);if(!u.startsWith('data:image/jpeg'))throw 0;return u.slice(u.indexOf(',')+1)};
const teile=async(f,teilen)=>{let b;try{b=await createImageBitmap(f);const{width:w,height:h}=b;return teilen&&h>=w*1.3&&h>=1400?[await jpg(b,0,h*.55),await jpg(b,h*.45,h*.55)]:[await jpg(b,0,h)]}catch{throw{code:'image'}}finally{b?.close()}};
const foto=async(files,dazu)=>{files=files.slice(0,6);if(!files.length||ctl||!ready)return;
 const a=await ask('Ich schaue mir das Foto an …',async()=>{const bilder=[];for(const f of files)bilder.push(...await teile(f,files.length<=3));return{kind:'photo',fach:dazu,bilder,bekannt:dazu?[...S.v.items.filter(i=>i.f==dazu).map(i=>i.n),...S.p.basis.split(',').map(t=>t.trim())]:[]}});
 if(!a)return;const neu=(Array.isArray(a.zutaten)?a.zutaten:[]).filter(z=>z&&z.name).slice(0,60).map(z=>({id:uid(),n:String(z.name).slice(0,60),f:dazu||(FACH[z.fach]?z.fach:'vorrat'),x:z.sicher===false,b:z.bald===true}));
 if(!neu.length)return toast(dazu?'Auf dem Foto ist nichts Neues, das nicht schon in der Liste steht.':'Auf dem Foto habe ich keine Lebensmittel erkannt.');
 const alt=S.v.items,bleibt=dazu?S.v.items:S.v.items.filter(i=>i.f=='vorrat'||i.f=='obst'),da=new Set(bleibt.map(i=>i.n.toLowerCase()));gez=0;S.v={items:[...bleibt,...neu.filter(i=>!da.has(i.n.toLowerCase()))]};saveV();
 toast(neu.length+' Lebensmittel erkannt. Schau kurz drüber.',zurueck(alt,S.v.items))};
const norm=a=>(Array.isArray(a?.gerichte)?a.gerichte:[]).slice(0,3).map(r=>({art:ART[r.art]?r.art:'gut',titel:String(r.titel||'Gericht').slice(0,90),min:Math.round(+r.minuten)||30,warum:String(r.warum||''),pers:S.p.pers,zutaten:(Array.isArray(r.zutaten)?r.zutaten:[]).map(z=>({name:String(z.name||''),menge:String(z.menge||''),da:z.da!==false})),schritte:(Array.isArray(r.schritte)?r.schritte:[]).map(s=>({t:String(s.text||s),m:Math.max(0,Math.min(600,+s.timer||0))})),hinweis:String(r.hinweis||'')})).filter(r=>r.schritte.length);
const vorschlag=async(zufall=false)=>{
 const nur=$('nur').checked;
 const lieblinge=S.buch.filter(b=>b.gut).slice(0,2).map(b=>b.r.titel).join(', ');
 const wunsch=[S.wunsch,nur?'Nur sichere Vorräte und Basiszutaten, kein Einkauf.':'',
 lieblinge?'Ähnlich wie: '+lieblinge:''].filter(Boolean).join(' ').slice(0,200);
 const p=S.p,letzte=[...S.buch].sort((a,b)=>b.am<a.am?-1:1),l=S.v.items;
 const a=await ask('Ich denke mir was aus …',async()=>({kind:'recipes',da:l.filter(i=>!i.x).map(i=>i.n),unsicher:nur?[]:l.filter(i=>i.x).map(i=>i.n),bald:l.filter(i=>i.b&&(!nur||!i.x)).map(i=>i.n),vorlieben:p,zeit:S.zeit,wunsch,zuletzt:letzte.slice(0,10).map(b=>b.r.titel),schlecht:letzte.filter(b=>b.gut===false).slice(0,10).map(b=>b.r.titel)}));
 if(!a)return;
 const r=norm(a).filter(r=>!nur||!fehlt(r).length);
 if(nur&&!r.length)return toast('Kein passendes Rezept. Prüfe deine Vorräte oder erlaube fehlende Zutaten.');
 if(!r.length)return toast('Da kam kein brauchbares Rezept zurück. Bitte noch mal versuchen.');S.r={gerichte:r};Daten.dok('vorschlaege',S.r);drawR();
 if(zufall)return auf(r[Math.floor(Math.random()*r.length)]);
 $('karten').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};

// Dialoge
const D=$('dlg'),zeig=(h,voll)=>{D.className=voll?'voll':'';D.innerHTML=h;if(!D.open)D.showModal()};
const zutat=(id,f)=>{const i=S.v.items.find(x=>x.id==id)||{n:'',f,x:false,b:false};zeig(`<form id="zf"><h2>${id?'Zutat ändern':'Zutat dazu'}</h2><label class="f">Name<input type="text" id="z-n" maxlength="60" required value="${esc(i.n)}"></label><label class="f">Fach<select id="z-f">${Object.entries(FACH).map(([k,t])=>`<option value="${k}" ${k==i.f?'selected':''}>${t}</option>`).join('')}</select></label><label class="reihe"><input type="checkbox" id="z-b" ${i.b?'checked':''}>Muss weg</label><button class="go">${id?(i.x?'Stimmt so':'Speichern'):'Dazu'}</button>${id?'<button type="button" id="z-w">Ist nicht da</button>':''}<button type="button" data-zu>Schließen</button></form>`);
 $('zf').onsubmit=e=>{e.preventDefault();const n=$('z-n').value.trim();if(!n)return;const o={id:id||uid(),n,f:$('z-f').value,x:false,b:$('z-b').checked};S.v={items:id?S.v.items.map(x=>x.id==id?o:x):[...S.v.items,o]};D.close();saveV()};
 if(id)$('z-w').onclick=()=>{const alt=S.v.items;S.v={items:alt.filter(x=>x.id!=id)};D.close();saveV();toast(i.n+' ist raus.',zurueck(alt,S.v.items))}};
let T=null,ac=null;
const uhr=()=>{const b=$('timer');if(!T){return}const s=Math.ceil((T.end-Date.now())/1000);if(s<=0){T=null;toast('Zeit ist um!');try{for(let k=0;k<4;k++){const o=ac.createOscillator(),v=ac.createGain();o.connect(v);v.connect(ac.destination);v.gain.value=.2;o.frequency.value=880;o.start(ac.currentTime+k*.4);o.stop(ac.currentTime+k*.4+.2)}}catch{}if(S.koch?.s>=0&&D.open)koch();return}if(b)b.textContent=`Noch ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')} (stoppen)`};
setInterval(uhr,500);
const brauch=(r,t)=>{const l=r.zutaten.filter(z=>{const w=z.name.toLowerCase().split(/[ ,(]/).filter(w=>w.length>2)[0];return w&&t.toLowerCase().includes(w)&&bek(z.name)}).slice(0,4);return l.length?`<div class="brauch">${l.map(z=>`<span>${icon({n:z.name})}${esc(z.menge)} ${esc(z.name)}</span>`).join('')}</div>`:''};
const koch=()=>{const{r,s}=S.koch,n=r.schritte.length;
 if(s<0){const f=fehlt(r);zeig(`<div class="stapel"><div class="kopfz"><h2>${esc(r.titel)}</h2><button data-zu>Schließen</button></div><p>${esc(r.warum)}</p><div><h3 style="margin-bottom:6px">Für ${r.pers} ${r.pers==1?'Person':'Personen'}, ${r.min} Min.</h3>${r.zutaten.map(z=>`<div class="menge"><span>${bek(z.name)?icon({n:z.name}):''}${esc(z.name)}${z.da?'':' <b style="color:var(--hell)">fehlt</b>'}</span><b>${esc(z.menge)}</b></div>`).join('')}</div>${r.hinweis?`<p>${esc(r.hinweis)}</p>`:''}${f.length?'<button id="k-kauf">Fehlendes für Bring!</button>':''}<button class="go gross" id="k-los">Los, kochen</button></div>`,1);if(f.length)$('k-kauf').onclick=()=>kauf(r);$('k-los').onclick=()=>geh(0)}
 else if(s<n){const x=r.schritte[s];zeig(`<div class="koch"><div class="stapel"><div class="kopfz"><b>Schritt ${s+1} von ${n}</b><button data-zu>Schließen</button></div><div class="fort"><i style="width:${(s+1)/n*100}%"></i></div></div><div class="stapel" style="align-content:center">${brauch(r,x.t)}<p class="txt">${esc(x.t)}</p>${T||x.m?`<button id="timer" style="justify-self:start">${T?'':`Timer: ${x.m} Min. starten`}</button>`:''}</div><div class="fuss"><button class="gross" id="k-z">Zurück</button><button class="go gross" id="k-w">${s+1<n?'Weiter':'Fertig'}</button></div></div>`,1);uhr();$('k-z').onclick=()=>geh(s-1);$('k-w').onclick=()=>geh(s+1);const t=$('timer');if(t)t.onclick=()=>{if(T)T=null;else if(x.m){try{ac=ac||new AudioContext();ac.resume()}catch{}T={end:Date.now()+x.m*6e4}}koch()}}
 else{const l=S.v.items,name=n=>n.trim().toLocaleLowerCase('de').replace(/\s+/g,' '),wort=new Set(r.zutaten.map(z=>name(z.name))),b=l.filter(i=>wort.has(name(i.n)));zeig(`<form class="stapel" id="ff"><h2>Guten Appetit!</h2>${b.length?`<b>Was ist jetzt leer?</b><div>${b.map(i=>`<label class="reihe" style="min-height:44px"><input type="checkbox" name="leer" value="${esc(i.id)}">${esc(i.n)}</label>`).join('')}</div>`:''}<b>Hat es geschmeckt?</b><div class="fuss reihe"><button class="go" value="1">Gern wieder</button><button value="0">Eher nicht nochmal</button></div><button type="button" id="k-z">Zurück zum letzten Schritt</button><button type="button" data-zu>Schließen, ohne zu speichern</button></form>`);$('k-z').onclick=()=>geh(n-1);
  $('ff').onsubmit=e=>{e.preventDefault();const weg=new Set([...e.target.querySelectorAll(':checked')].map(c=>c.value)),id=uid(),o={r:cp(r),am:new Date().toISOString(),gut:e.submitter?.value!='0'};S.buch=[...S.buch,{id,...o}];Daten.rezept({id,...o});if(weg.size){S.v={items:S.v.items.filter(i=>!weg.has(i.id))};saveV()}T=null;D.close();drawB();toast('Steht jetzt im Kochbuch.')}}};
let sperre, anfrageLaeuft=false;
const kocht=()=>D.open&&!document.hidden&&S.koch?.s>=0&&S.koch.s<S.koch.r.schritte.length;
async function wach(){
 if(!kocht()){
  sperre?.release().catch(()=>{});
  sperre=null;
  return;
 }
 if(!navigator.wakeLock||anfrageLaeuft||(sperre&&!sperre.released))return;
 anfrageLaeuft=true;
 try{
  sperre=await navigator.wakeLock.request('screen');
  if(!kocht())wach();
 }catch{}finally{anfrageLaeuft=false}
}
D.addEventListener('close',wach);
document.addEventListener('visibilitychange',wach);
const geh=s=>{S.koch.s=s;koch();wach()},auf=r=>{S.koch={r:cp(r),s:-1};koch()};
const bring=$('bring');
let linkTimer;
bring.addEventListener('close',()=>clearTimeout(linkTimer));
const kauf=r=>{
 const zeilen=fehlt(r).map(z=>[z.name,z.menge].filter(Boolean).join(' '));
 const feld=$('bring-text'), meldung=$('bring-status');
 feld.value=zeilen.join('\n');
 meldung.textContent='';
 const start=$('bring-start');
 const items=fehlt(r).map(z=>[z.menge,z.name].filter(Boolean).join(' ').trim());
 const vorbereiten=async()=>{
  start.disabled=true;
  start.textContent='Link wird vorbereitet …';
  try{
   const url=await Daten.bringLink(items);
   if(!bring.open||start.onclick!==vorbereiten)return;
   start.textContent='In Bring! öffnen';
   start.onclick=()=>window.open(url,'_blank','noopener,noreferrer');
   linkTimer=setTimeout(()=>{
    start.textContent='Link erneuern';
    start.onclick=vorbereiten;
   },540000);
  }catch{
   if(start.onclick!==vorbereiten)return;
   start.textContent='Import erneut versuchen';
   meldung.textContent='Import nicht verfügbar. Du kannst die Zutaten kopieren.';
  }finally{
   if(bring.open)start.disabled=false;
  }
 };
 start.onclick=vorbereiten;
 const kopiere=async wert=>{
  try{
   await navigator.clipboard.writeText(wert);
   meldung.textContent='Kopiert. Jetzt in Bring! einfügen.';
  }catch{
   feld.focus();
   const start=feld.value.indexOf(wert);
   feld.setSelectionRange(start,start+wert.length);
   meldung.textContent='Bitte den markierten Text manuell kopieren.';
  }
 };
 $('bring-alle').onclick=()=>kopiere(feld.value);
 $('bring-einzeln').replaceChildren(...zeilen.map(wert=>{
  const taste=document.createElement('button');
  taste.type='button';
  taste.textContent=wert;
  taste.onclick=()=>kopiere(wert);
  return taste;
 }));
 bring.showModal();
 vorbereiten();
};
D.addEventListener('close',()=>{S.koch=null});
D.addEventListener('click',e=>{if(e.target.closest('[data-zu]'))D.close()});

// Bedienung
const zuTab=t=>{S.tab=['kochen','kochbuch','vorlieben'].includes(t)?t:'kochen';drawTab()};
$('tabs').onclick=e=>{const t=e.target.closest('button')?.dataset.tab;if(t){location.hash=t;zuTab(t);scrollTo(0,0)}};
addEventListener('hashchange',()=>zuTab(location.hash.slice(1)));
$('innen').onclick=$('holz').onclick=e=>{const b=e.target.closest('button');if(!b||!ready)return;if(b.dataset.mehr){auf6[b.dataset.mehr]=!auf6[b.dataset.mehr];drawV();return}if(markieren&&b.dataset.id){
 S.v.items=S.v.items.map(i=>i.id===b.dataset.id?{...i,b:!i.b}:i);
 saveV();return;
}b.dataset.id?zutat(b.dataset.id):zutat('',b.dataset.neu)};
for(const[i,d]of[['f-neu',''],['f-dazu','vorrat'],['f-obst','obst']])$(i).onchange=e=>{const f=[...e.target.files];e.target.value='';foto(f,d)};
$('stop').onclick=()=>ctl?.abort();$('los').onclick=()=>vorschlag();
$('nur').onchange=drawR;
$('zufall').onclick=()=>vorschlag(true);
$('tage').onclick=e=>{
 if(e.target.tagName!=='BUTTON')return;
 const tage=parseInt(e.target.textContent,10);
 const plan=$('plan');
 plan.replaceChildren();
 const titel=new Set();
 const auswahl=[...S.r.gerichte,...S.buch.filter(b=>b.gut).map(b=>b.r)];
 for(const r of auswahl){
  const key=r.titel.trim().toLowerCase();
  if(titel.has(key))continue;
  titel.add(key);
  const taste=document.createElement('button');
  taste.textContent='Tag '+titel.size+' · '+r.titel;
  taste.onclick=()=>auf(r);
  plan.append(taste);
  if(titel.size===tage)return;
 }
 plan.append('Für weitere Tage fehlen noch Vorschläge oder Favoriten.');
};
$('p-').onclick=()=>{if(S.p.pers>1){S.p={...S.p,pers:S.p.pers-1};saveP()}};$('p+').onclick=()=>{if(S.p.pers<12){S.p={...S.p,pers:S.p.pers+1};saveP()}};
$('zeit').onclick=e=>{if(e.target.dataset.z){S.zeit=+e.target.dataset.z;drawZ()}};$('wunsch').oninput=e=>S.wunsch=e.target.value;
$('karten').onclick=e=>{const d=e.target.dataset;if(d.auf)auf(S.r.gerichte[d.auf]);if(d.kauf)kauf(S.r.gerichte[d.kauf])};
$('buch').onclick=e=>{const d=e.target.dataset;const b=S.buch.find(x=>x.id==(d.buch||d.bweg));if(!b)return;if(d.buch)auf(b.r);if(d.bweg){S.buch=S.buch.filter(x=>x!=b);Daten.rezeptWeg(b.id);drawB();toast('Rezept gelöscht.',()=>{S.buch=[...S.buch,b];Daten.rezept(b);drawB()})}};
for(const k of['allergie','nicht','gern','basis'])$(k).onchange=e=>{S.p={...S.p,[k]:e.target.value.trim()};saveP();toast('Gemerkt.')};
$('geraete').onclick=e=>{const x=e.target.dataset.g;if(x){S.p={...S.p,ger:S.p.ger.includes(x)?S.p.ger.filter(y=>y!=x):[...S.p.ger,x]};saveP()}};

// Start
const status=t=>{$('status').hidden=!t;$('status').textContent=t||''};
const zeigLogin=t=>{const an=t==null;$('login').hidden=an;$('app').hidden=!an;$('tabs').parentElement.hidden=!an;if(!an){ctl?.abort();bring.close();D.close();T=null;$('l-t').textContent=t}};
$('l-f').onsubmit=async e=>{e.preventDefault();$('l-b').disabled=true;$('l-t').textContent='Moment …';const t=await Daten.anmelden($('l-m').value.trim(),$('l-p').value);$('l-b').disabled=false;if(t)$('l-t').textContent=t;else $('l-p').value=''};
$('ab').onclick=()=>Daten.abmelden();
if(location.hash)zuTab(location.hash.slice(1));all();
Daten.start({
 toast,status,
 login:zeigLogin,
 leer:()=>{markieren=false;$('plan').replaceChildren();$('nur').checked=false;ready=false;gez=0;Object.assign(S,{v:{items:[]},p:{...DEF},r:{gerichte:[]},buch:[],koch:null});all()},
 vorrat:l=>{const neu=!ready;ready=true;if(neu||JSON.stringify(l)!=JSON.stringify(S.v.items)){S.v={items:l};drawV()}},
 dok:(k,x)=>{if(k=='vorlieben'){S.p={...DEF,...x};drawP();drawV()}else{S.r={gerichte:x.gerichte||[]};drawR()}},
 rezepte:l=>{S.buch=l;drawB()}});
}
