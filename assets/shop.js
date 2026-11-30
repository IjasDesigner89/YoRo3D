/* =====================================================================
   YoRo 3D shop — shared product catalog, illustrations and cart store.
   Used by index.html and products.html.
   ===================================================================== */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const shadow = (rx=30, cy=92) => `<ellipse cx="50" cy="${cy}" rx="${rx}" ry="4" fill="#000" opacity=".08"/>`;
  const FONT = 'font-family="Fredoka, sans-serif" font-weight="700" text-anchor="middle"';

  /* ---------- Product illustrations: art[key](mainColor, accentColor, customText) ---------- */
  const art = {
    /* ---- Home decor ---- */
    vase:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(24)}<path d="M36 10h28c0 10-8 14-8 22 0 10 18 18 18 36 0 14-10 22-24 22s-24-8-24-22c0-18 18-26 18-36 0-8-8-12-8-22z" fill="${c1}"/>${Array.from({length:9},(_,i)=>`<path d="M${30+(i%2)} ${40+i*6}h40" stroke="${c2}" stroke-width="1.2" opacity=".5"/>`).join('')}<path d="M40 22q4 30-6 60" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
    planter:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(28)}<path d="M38 44c-8-18 0-30 12-34 4 12-2 24-12 34zM62 44c8-18 0-30-12-34-4 12 2 24 12 34z" fill="#2ED3A0"/><path d="M50 46c0-14 2-26 0-36" stroke="#0E8F68" stroke-width="2"/><path d="M24 46h52l-8 44H32z" fill="${c1}"/><path d="M24 46h52v8H24z" fill="${c2}"/><circle cx="42" cy="66" r="3" fill="#1B1640"/><circle cx="58" cy="66" r="3" fill="#1B1640"/><path d="M45 74q5 5 10 0" stroke="#1B1640" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    hexshelf:(c1,c2)=>`<svg viewBox="0 0 100 100"><g fill="none" stroke="${c1}" stroke-width="5" stroke-linejoin="round"><path d="M30 10l16 9v18l-16 9-16-9V19z"/><path d="M62 28l16 9v18l-16 9-16-9V37z"/><path d="M30 46l16 9v18l-16 9-16-9V55z"/></g><path d="M56 56c0-8 4-12 6-14 2 2 6 6 6 14z" fill="#2ED3A0"/><rect x="24" y="64" width="12" height="12" rx="2" fill="${c2}"/><circle cx="30" cy="28" r="5" fill="${c2}"/></svg>`,
    dragon:(c1,c2)=>`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="90" rx="34" ry="5" fill="#000" opacity=".08"/><path d="M28 86c-6-14 0-30 14-34-6-10-2-22 8-26 4 6 2 10 0 12 10 0 18 8 16 18 8 2 14 10 12 20-2 8-10 10-14 10z" fill="${c1}"/><path d="M50 52c-14-4-24-14-26-30 10 4 18 6 24 4M60 50c10-8 24-10 32-4-8 0-16 4-20 12" fill="${c2}"/><circle cx="54" cy="30" r="3" fill="#1B1640"/><path d="M40 78q10 6 22 0" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none"/></svg>`,
    cat:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(34,90)}<path d="M72 84c14 0 16-16 6-18" stroke="${c1}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M26 88c-4-26 8-40 24-40s28 14 24 40z" fill="${c1}"/><path d="M30 34l2-20 12 12h12l12-12 2 20c2 16-10 24-20 24S28 50 30 34z" fill="${c1}"/><path d="M42 36q3 3 6 0M52 36q3 3 6 0" stroke="#1B1640" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M48 42h4l-2 2z" fill="${c2}"/><circle cx="38" cy="42" r="3" fill="${c2}" opacity=".6"/><circle cx="62" cy="42" r="3" fill="${c2}" opacity=".6"/></svg>`,

    /* ---- Kitchen gadgets ---- */
    spice:(c1,c2)=>{const jars=["#FF9A62","#FFD23F","#2ED3A0","#FF4F9A","#8FA2FF","#E0652A"];
      return `<svg viewBox="0 0 100 100">${shadow(38,95)}`+[36,62,88].map((y,r)=>[24,44,64].map((x,k)=>`<rect x="${x}" y="${y-18}" width="12" height="18" rx="3" fill="${jars[(r*3+k)%6]}"/><rect x="${x}" y="${y-21}" width="12" height="4" rx="2" fill="${c2}"/>`).join('')+`<rect x="14" y="${y}" width="72" height="5" rx="2.5" fill="${c1}"/>`).join('')+`<rect x="14" y="10" width="5" height="83" rx="2.5" fill="${c1}"/><rect x="81" y="10" width="5" height="83" rx="2.5" fill="${c1}"/></svg>`;},
    clips:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(30)}<path d="M28 44h44l6 44H22z" fill="#FFD23F"/><path d="M30 20h40l2 26H28z" fill="#FFE27A"/><rect x="34" y="62" width="32" height="6" rx="3" fill="#FF6B6B"/><rect x="40" y="72" width="20" height="4" rx="2" fill="#FF6B6B" opacity=".6"/><rect x="14" y="34" width="72" height="9" rx="4.5" fill="${c1}"/><rect x="14" y="43" width="72" height="7" rx="3.5" fill="${c2}"/><circle cx="79" cy="42" r="4" fill="#fff"/></svg>`,
    juicer:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(38,93)}<circle cx="22" cy="28" r="12" fill="#FFD23F"/><circle cx="22" cy="28" r="8" fill="#FFF4CC"/><path d="M22 20v16M14 28h16" stroke="#FFD23F" stroke-width="1.5"/><path d="M12 62h76q-2 26-38 26T12 62z" fill="${c1}"/><path d="M86 64l9-5" stroke="${c1}" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="62" rx="38" ry="9" fill="${c2}"/><path d="M34 62C36 40 44 24 50 18c6 6 14 22 16 44z" fill="${c1}"/><path d="M50 21v41M43 32l2 30M57 32l-2 30" stroke="${c2}" stroke-width="2" opacity=".7"/></svg>`,
    utensil:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(26)}<g transform="rotate(-12 36 44)"><rect x="30" y="6" width="12" height="20" rx="4" fill="#FF9A62"/><rect x="34" y="24" width="4" height="28" fill="#8A5A3B"/></g><ellipse cx="53" cy="13" rx="7" ry="10" fill="#C9CCD9"/><rect x="51" y="20" width="4" height="30" fill="#C9CCD9"/><g transform="rotate(12 72 44)" fill="none" stroke="#C9CCD9" stroke-width="2.5"><path d="M72 40c-9-10-7-26 0-30 7 4 9 20 0 30"/><path d="M72 40c-4-10-3-22 0-28 3 6 4 18 0 28"/></g><path d="M26 44h48l-4 46H30z" fill="${c1}"/><rect x="25" y="42" width="50" height="7" rx="3.5" fill="${c2}"/><circle cx="40" cy="82" r="2.5" fill="${c2}"/><circle cx="50" cy="82" r="2.5" fill="${c2}"/><circle cx="60" cy="82" r="2.5" fill="${c2}"/></svg>`,
    cutters:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(34)}<path d="M34 10l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="none" stroke="${c1}" stroke-width="4" stroke-linejoin="round"/><path d="M70 50c-12-8-18-14-18-22 0-6 5-10 10-10 4 0 7 2 8 5 1-3 4-5 8-5 5 0 10 4 10 10 0 8-6 14-18 22z" fill="none" stroke="${c2}" stroke-width="4" stroke-linejoin="round"/><circle cx="34" cy="74" r="15" fill="#D9A066"/><circle cx="29" cy="70" r="2" fill="#fff"/><circle cx="38" cy="68" r="2" fill="#FF4F9A"/><circle cx="36" cy="79" r="2" fill="#fff"/><circle cx="28" cy="79" r="2" fill="#2ED3A0"/><path d="M72 58l14 26H58z" fill="none" stroke="${c1}" stroke-width="4" stroke-linejoin="round"/></svg>`,

    /* ---- Office organizers ---- */
    organizer:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(36,90)}<rect x="16" y="40" width="68" height="46" rx="10" fill="${c1}"/><rect x="24" y="22" width="8" height="30" rx="3" fill="#FFD23F" transform="rotate(-10 28 37)"/><rect x="36" y="18" width="6" height="32" rx="3" fill="#FF4F9A" transform="rotate(6 39 34)"/><rect x="58" y="30" width="18" height="20" rx="3" fill="#fff"/><path d="M48 40v46" stroke="${c2}" stroke-width="3"/></svg>`,
    stand:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(34,90)}<path d="M20 86h60v-8H20z" fill="${c2}"/><path d="M30 78 56 20h10L44 78z" fill="${c1}"/><rect x="50" y="14" width="26" height="46" rx="5" fill="#1B1640" transform="rotate(22 63 37)"/><rect x="53" y="18" width="20" height="36" rx="3" fill="#8FA2FF" transform="rotate(22 63 37)"/></svg>`,
    pencup:(c1,c2)=>{const hx=(x,y)=>`<path d="M${x-5} ${y}l2.5-4.3h5l2.5 4.3-2.5 4.3h-5z" fill="none" stroke="${c2}" stroke-width="1.6"/>`;let h="";
      for(let r=0;r<4;r++){for(let x=33+(r%2?6:0);x<=69;x+=12){h+=hx(x,47+r*11);}}
      return `<svg viewBox="0 0 100 100">${shadow(30)}<rect x="32" y="8" width="6" height="40" rx="3" fill="#3D5AFE" transform="rotate(-10 35 44)"/><rect x="47" y="4" width="6" height="44" rx="3" fill="#FF4F9A"/><path d="M47 4l3-4 3 4z" fill="#1B1640"/><rect x="62" y="12" width="6" height="36" rx="3" fill="#2ED3A0" transform="rotate(10 65 44)"/><rect x="26" y="38" width="48" height="52" rx="6" fill="${c1}"/>${h}</svg>`;},
    cableclip:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(40,86)}<rect x="6" y="56" width="88" height="14" rx="4" fill="#E8DCC8"/><path d="M6 46c30 0 50 1 88 1" stroke="#1B1640" stroke-width="3" fill="none"/><path d="M6 49c30 0 50 1 88 1" stroke="#FF4F9A" stroke-width="3" fill="none"/><path d="M6 52c30 0 50 0 88 0" stroke="#3D5AFE" stroke-width="3" fill="none"/>${[20,40,60,80].map(x=>`<path d="M${x-7} 56v-14a7 7 0 0 1 14 0v14z" fill="${c1}"/><rect x="${x-9}" y="53" width="18" height="5" rx="2.5" fill="${c2}"/>`).join('')}</svg>`,

    /* ---- Light fixtures ---- */
    lamp:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(22)}<circle cx="50" cy="46" r="34" fill="${c2}" opacity=".5"/><path d="M30 20h40l8 40H22z" fill="${c1}"/>${Array.from({length:6},(_,i)=>`<path d="M${28-i} ${26+i*6}h${44+i*2}" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>`).join('')}<rect x="46" y="60" width="8" height="24" fill="#1B1640"/><rect x="34" y="84" width="32" height="6" rx="3" fill="#1B1640"/></svg>`,
    pendant:(c1,c2)=>{let rim="M16 70";for(let i=0;i<8;i++)rim+=" q4.25 6 8.5 0";
      return `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="86" rx="36" ry="10" fill="${c2}" opacity=".35"/><path d="M50 0v28" stroke="#1B1640" stroke-width="2"/><rect x="45" y="26" width="10" height="8" rx="2" fill="#1B1640"/><path d="M50 32c-18 0-30 18-34 38h68C80 50 68 32 50 32z" fill="${c1}"/><path d="${rim}z" fill="${c1}"/>${[44,52,60].map(y=>`<path d="M${50-(y-30)*1.05} ${y}h${(y-30)*2.1}" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>`).join('')}<circle cx="50" cy="73" r="6" fill="#FFF4CC"/></svg>`;},
    nightlight:(c1,c2)=>`<svg viewBox="0 0 100 100">${shadow(32,93)}<circle cx="50" cy="44" r="40" fill="${c2}" opacity=".35"/><rect x="24" y="12" width="52" height="64" rx="6" fill="${c1}"/><path d="M24 64l14-20 10 12 10-18 18 26v6a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6z" fill="#000" opacity=".18"/><circle cx="62" cy="28" r="6" fill="#000" opacity=".12"/><rect x="20" y="74" width="60" height="14" rx="5" fill="#1B1640"/></svg>`,
    sconce:(c1,c2)=>`<svg viewBox="0 0 100 100"><path d="M30 72 8 100h84L70 72z" fill="${c2}" opacity=".35"/><rect x="42" y="8" width="16" height="30" rx="6" fill="#B8B4D0"/><path d="M50 34v10" stroke="#1B1640" stroke-width="4"/><path d="M50 42l22 10v20l-22 10-22-10V52z" fill="${c1}"/><path d="M50 42l22 10-22 10-22-10z" fill="#fff" opacity=".28"/><path d="M50 62v20" stroke="#000" stroke-opacity=".08" stroke-width="2"/></svg>`,

    /* ---- Custom keychains (t = customer's text) ---- */
    keychain:(c1,c2,t="ALEX")=>`<svg viewBox="0 0 100 100">${shadow(30,90)}<circle cx="26" cy="26" r="12" fill="none" stroke="#B8B4D0" stroke-width="4"/><g transform="rotate(14 53 51)"><rect x="22" y="34" width="62" height="34" rx="12" fill="${c1}"/><circle cx="32" cy="40" r="4" fill="#fff"/><text x="57" y="${t.length>6?57:59}" ${FONT} font-size="${t.length>8?9:t.length>6?11:15}" fill="${c2}">${esc(t)}</text></g></svg>`,
    initial:(c1,c2,t="A")=>`<svg viewBox="0 0 100 100">${shadow(28,92)}<circle cx="30" cy="18" r="10" fill="none" stroke="#B8B4D0" stroke-width="4"/><path d="M36 25l8 8" stroke="#B8B4D0" stroke-width="3"/><circle cx="46" cy="34" r="5" fill="${c1}"/><text x="56" y="88" ${FONT} font-size="64" fill="${c1}" stroke="${c2}" stroke-width="2" paint-order="stroke">${esc(t||"A")}</text></svg>`,
    pettag:(c1,c2,t="MAX")=>`<svg viewBox="0 0 100 100">${shadow(32,88)}<circle cx="50" cy="24" r="9" fill="none" stroke="#B8B4D0" stroke-width="3.5"/><g fill="${c1}"><circle cx="20" cy="44" r="11"/><circle cx="20" cy="66" r="11"/><circle cx="80" cy="44" r="11"/><circle cx="80" cy="66" r="11"/><rect x="18" y="40" width="64" height="30" rx="6"/></g><circle cx="50" cy="36" r="3" fill="#fff"/><text x="50" y="${t.length>5?60:62}" ${FONT} font-size="${t.length>6?10:t.length>4?12:15}" fill="${c2}">${esc(t)}</text></svg>`,
    logotag:(c1,c2,t="ACME")=>`<svg viewBox="0 0 100 100">${shadow(28,94)}<circle cx="50" cy="14" r="9" fill="none" stroke="#B8B4D0" stroke-width="3.5"/><circle cx="50" cy="56" r="32" fill="${c1}"/><circle cx="50" cy="56" r="26" fill="none" stroke="${c2}" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="50" cy="27" r="3" fill="#fff"/><path d="M50 36l4.5 9 10 1.5-7.2 7 1.7 10-9-4.7-9 4.7 1.7-10-7.2-7 10-1.5z" fill="${c2}"/><text x="50" y="78" ${FONT} font-size="${t.length>8?7:9}" fill="${c2}">${esc(t)}</text></svg>`
  };

  /* ---------- Categories ---------- */
  const categories = {
    all:"All products",
    decor:"Home Decor Items",
    kitchen:"Kitchen Gadgets",
    office:"Office Organizers",
    lighting:"Light Fixtures",
    keychains:"Custom Keychains"
  };
  const catMeta = {
    decor:    {blurb:"Vases, planters, wall shelves & statement pieces", bg:"#FFE7DA", rep:"vase"},
    kitchen:  {blurb:"Spice racks, bag clips & clever cooking helpers",  bg:"#FFF4CC", rep:"spice"},
    office:   {blurb:"Stands, pen cups & organizers for a tidy desk",   bg:"#E1E6FF", rep:"organizer"},
    lighting: {blurb:"Lamps, pendant shades, sconces & night lights",    bg:"#1B1640", rep:"pendant", dark:true},
    keychains:{blurb:"Personalised with any name, initial or logo",      bg:"#FFE1EE", rep:"keychain"}
  };

  /* ---------- Catalog ---------- */
  const products = [
    /* Home Decor Items */
    {id:"vase",      c:"decor", n:"Spiral Vase",            m:"22 cm · watertight",           mat:"PETG",     p:28, a:"vase",     c2:"#E0652A", bg:"#FFE7DA", r:4.8, rv:198, stock:"In stock",
      colors:[["Sunset","#FF9A62"],["Cobalt","#3D5AFE"],["Mint","#2ED3A0"]]},
    {id:"planter",   c:"decor", n:"Happy Pot Planter",      m:"12 cm · self-watering",        mat:"PLA",      p:19, a:"planter",  c2:"#F0B800", bg:"#FFF4CC", tag:"New", r:4.9, rv:86, stock:"In stock",
      colors:[["Sunny","#FFD23F"],["Bubblegum","#FF8FBF"],["Cloud","#F2F0FA"]]},
    {id:"hexshelf",  c:"decor", n:"Hex Wall Shelf (3)",     m:"Wall-mounted · screws incl.",  mat:"PETG",     p:45, a:"hexshelf", c2:"#FF4F9A", bg:"#E1E6FF", r:4.6, rv:58, stock:"Only 2 left",
      colors:[["Cobalt","#3D5AFE"],["Charcoal","#3B3561"],["Wood","#B07A4A"]]},
    {id:"dragon",    c:"decor", n:"Silk Dragon Statue",     m:"14 cm · hand-finished",        mat:"Silk PLA", p:34, was:42, a:"dragon", c2:"#FF8FBF", bg:"#EDE6FF", tag:"Bestseller", r:4.9, rv:412, stock:"In stock",
      colors:[["Amethyst","#7B4BFF"],["Lagoon","#19B9C4"],["Gold","#E2A93B"]]},
    {id:"cat",       c:"decor", n:"Lazy Cat Figurine",      m:"9 cm · shelf buddy",           mat:"PLA",      p:18, was:22, a:"cat", c2:"#FF4F9A", bg:"#FFF4CC", r:4.9, rv:287, stock:"In stock",
      colors:[["Ginger","#FF9A62"],["Midnight","#3B3561"],["Snow","#F2F0FA"]]},

    /* Kitchen Gadgets */
    {id:"spice",     c:"kitchen", n:"3-Tier Spice Rack",    m:"Holds 9 standard jars",        mat:"PETG",     p:32, a:"spice",    c2:"#1B1640", bg:"#FFF4CC", tag:"Bestseller", r:4.8, rv:264, stock:"In stock",
      colors:[["Cloud","#F2F0FA"],["Sage","#9BC4A8"],["Charcoal","#3B3561"]]},
    {id:"clips",     c:"kitchen", n:"Bag Clip Set (6)",     m:"Strong spring hinge",          mat:"PLA",      p:12, a:"clips",    c2:"#2A44D9", bg:"#E1E6FF", r:4.9, rv:531, stock:"In stock",
      colors:[["Cobalt","#3D5AFE"],["Coral","#FF6B6B"],["Mint","#2ED3A0"]]},
    {id:"juicer",    c:"kitchen", n:"Citrus Juicer",        m:"With pour spout · 400 ml",     mat:"PETG",     p:14, a:"juicer",   c2:"#FFE27A", bg:"#FFF4CC", tag:"New", r:4.6, rv:47, stock:"In stock",
      colors:[["Lemon","#FFD23F"],["Lime","#7ED957"],["Cloud","#F2F0FA"]]},
    {id:"utensil",   c:"kitchen", n:"Utensil Holder",       m:"15 cm · drainage holes",       mat:"PETG",     p:22, a:"utensil",  c2:"#1B1640", bg:"#D9F8EE", r:4.7, rv:112, stock:"In stock",
      colors:[["Mint","#2ED3A0"],["Terracotta","#E0652A"],["Cloud","#F2F0FA"]]},
    {id:"cutters",   c:"kitchen", n:"Cookie Cutter Set (5)", m:"Star, heart, tree & more",    mat:"PLA",      p:16, was:19, a:"cutters", c2:"#FF4F9A", bg:"#FFE1EE", tag:"Seasonal", r:4.9, rv:205, stock:"In stock",
      colors:[["Cobalt","#3D5AFE"],["Red","#FF4F4F"],["Green","#2ED3A0"]]},

    /* Office Organizers */
    {id:"organizer", c:"office", n:"Desk Tidy Organizer",   m:"Modular · stackable",          mat:"PLA",      p:22, was:26, a:"organizer", c2:"#0E8F68", bg:"#D9F8EE", r:4.6, rv:121, stock:"In stock",
      colors:[["Mint","#2ED3A0"],["Lilac","#B48BFF"],["Graphite","#4B4670"]]},
    {id:"stand",     c:"office", n:"Tilt Phone Stand",      m:"Fits all phones",              mat:"PLA",      p:15, a:"stand",    c2:"#2A44D9", bg:"#E1E6FF", r:4.7, rv:340, stock:"In stock",
      colors:[["Cobalt","#3D5AFE"],["Coral","#FF6B6B"],["Graphite","#4B4670"]]},
    {id:"tablet",    c:"office", n:"Tablet Stand XL",       m:"Up to 13\" tablets",           mat:"PETG",     p:24, a:"stand",    c2:"#1B1640", bg:"#FFE7DA", r:4.7, rv:96, stock:"In stock",
      colors:[["Sunset","#FF9A62"],["Graphite","#4B4670"]]},
    {id:"pencup",    c:"office", n:"Honeycomb Pen Cup",     m:"10 cm · weighted base",        mat:"PLA",      p:14, a:"pencup",   c2:"#FFFFFF", bg:"#FFF4CC", tag:"New", r:4.8, rv:64, stock:"In stock",
      colors:[["Honey","#F0B800"],["Cobalt","#3D5AFE"],["Graphite","#4B4670"]]},
    {id:"cableclip", c:"office", n:"Cable Clip Pack (10)",  m:"Adhesive back · 3 cables each", mat:"TPU",     p:11, a:"cableclip", c2:"#1B1640", bg:"#EEEDF5", r:4.7, rv:389, stock:"In stock",
      colors:[["Cloud","#F2F0FA"],["Black","#2B2B33"],["Pink","#FF4F9A"]]},

    /* Light Fixtures */
    {id:"lamp",      c:"lighting", n:"Layer Moon Lamp",     m:"Warm LED · USB-C",             mat:"PLA",      p:39, a:"lamp",     c2:"#FFD23F", bg:"#1B1640", r:4.8, rv:233, stock:"Made to order · 3–5 days",
      colors:[["Moon white","#FFFFFF"],["Peach","#FFC7A8"]]},
    {id:"pendant",   c:"lighting", n:"Wave Pendant Shade",  m:"30 cm · E27 cord kit incl.",   mat:"PETG",     p:54, a:"pendant",  c2:"#FFD23F", bg:"#2A2357", tag:"Designer pick", r:4.9, rv:71, stock:"Made to order · 3–5 days",
      colors:[["Ivory","#F6EFE3"],["Blush","#FFB0C8"],["Sage","#9BC4A8"]]},
    {id:"nightlight",c:"lighting", n:"Lithophane Night Light", m:"Mountain scene · warm LED", mat:"PLA",      p:29, a:"nightlight", c2:"#FFD23F", bg:"#1B1640", r:4.8, rv:142, stock:"In stock",
      colors:[["Warm white","#FFF1D6"],["Cool white","#EAF2FF"]]},
    {id:"sconce",    c:"lighting", n:"Hex Wall Sconce",     m:"Plug-in · LED bulb incl.",     mat:"PETG",     p:35, was:40, a:"sconce", c2:"#FFD23F", bg:"#2A2357", r:4.7, rv:58, stock:"Only 3 left",
      colors:[["Cloud","#F2F0FA"],["Terracotta","#E0652A"],["Charcoal","#5A5480"]]},

    /* Custom Keychains */
    {id:"keychain",  c:"keychains", n:"Custom Name Keychain", m:"Your name, 2-color print",   mat:"PLA",      p:9,  a:"keychain", c2:"#FFFFFF", bg:"#FFE1EE", tag:"Personalised", r:5.0, rv:918, stock:"Ships in 24 h",
      colors:[["Pink","#FF4F9A"],["Cobalt","#3D5AFE"],["Black","#1B1640"]], custom:{label:"Name to print", max:10, ph:"ALEX"}},
    {id:"initial",   c:"keychains", n:"Initial Letter Keychain", m:"Chunky 5 cm letter",      mat:"PLA",      p:7,  a:"initial",  c2:"#FFFFFF", bg:"#E8E4FF", r:4.9, rv:305, stock:"Ships in 24 h",
      colors:[["Lilac","#7B4BFF"],["Mint","#2ED3A0"],["Sunny","#FFB800"]], custom:{label:"Letter", max:1, ph:"A"}},
    {id:"pettag",    c:"keychains", n:"Pet ID Tag",           m:"Name on front · lightweight", mat:"PLA",      p:8,  a:"pettag",   c2:"#FFFFFF", bg:"#D9F8EE", tag:"New", r:4.8, rv:122, stock:"Ships in 24 h",
      colors:[["Mint","#2ED3A0"],["Coral","#FF6B6B"],["Cobalt","#3D5AFE"]], custom:{label:"Pet's name", max:8, ph:"MAX"}},
    {id:"logotag",   c:"keychains", n:"Brand Keychains (10 pack)", m:"Your brand name or logo", mat:"PLA",    p:39, was:45, a:"logotag", c2:"#FFFFFF", bg:"#E1E6FF", tag:"For teams", r:4.9, rv:84, stock:"Ships in 3 days",
      colors:[["Cobalt","#3D5AFE"],["Black","#1B1640"],["Red","#FF4F4F"]], custom:{label:"Brand name", max:12, ph:"ACME"}},
  ];
  const byId = Object.fromEntries(products.map(p=>[p.id,p]));
  const priceFor = (p,color) => p.p + ((p.colorUp && p.colorUp[color]) || 0);
  const colorHex = (p,name) => (p.colors.find(c=>c[0]===name)||p.colors[0])[1];
  /** Render a product's illustration in a chosen color (and custom text, if any). */
  const draw = (p, color, text) => art[p.a](colorHex(p, color || p.colors[0][0]), p.c2, ...(p.custom ? [text || p.custom.ph] : []));

  /* ---------- Cart store (persists in localStorage, syncs across pages/tabs) ---------- */
  const KEY = "plyform-cart-v1";
  const FREE_SHIP = 50, SHIP_COST = 4.99;
  const PROMOS = { PLY10: 0.10 };
  let state = load();
  const subs = new Set();
  const same = (i, id, color, text) => i.id===id && i.color===color && (i.text||"")===(text||"");

  function load(){
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.items)) return s; } catch(e){}
    return { items: [], promo: "" };
  }
  function save(){
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){}
    subs.forEach(fn=>fn(Cart));
  }
  addEventListener("storage", e=>{ if(e.key===KEY){ state = load(); subs.forEach(fn=>fn(Cart)); } });

  const Cart = {
    get items(){ return state.items.filter(i=>byId[i.id]).map(i=>({...i, product:byId[i.id], price:priceFor(byId[i.id], i.color)})); },
    get promo(){ return state.promo; },
    add(id, color, qty=1, text=""){
      const p = byId[id]; if(!p) return;
      color = color || p.colors[0][0];
      text = p.custom ? String(text||"").slice(0, p.custom.max) : "";
      const row = state.items.find(i=>same(i,id,color,text));
      if (row) row.qty = Math.min(99, row.qty + qty); else state.items.push({id, color, qty, ...(text?{text}:{})});
      save();
    },
    setQty(id, color, qty, text=""){
      const row = state.items.find(i=>same(i,id,color,text)); if(!row) return;
      if (qty <= 0) state.items = state.items.filter(i=>i!==row); else row.qty = Math.min(99, qty);
      save();
    },
    remove(id, color, text=""){ state.items = state.items.filter(i=>!same(i,id,color,text)); save(); },
    clear(){ state.items = []; save(); },
    applyPromo(code){
      code = (code||"").trim().toUpperCase();
      if (!PROMOS[code]) return false;
      state.promo = code; save(); return true;
    },
    removePromo(){ state.promo = ""; save(); },
    get count(){ return state.items.reduce((s,i)=>s+i.qty,0); },
    totals(){
      const subtotal = this.items.reduce((s,i)=>s+i.price*i.qty,0);
      const discount = state.promo ? subtotal*PROMOS[state.promo] : 0;
      const afterDiscount = subtotal - discount;
      const shipping = subtotal === 0 || afterDiscount >= FREE_SHIP ? 0 : SHIP_COST;
      return { subtotal, discount, shipping, total: afterDiscount + shipping, toFree: Math.max(0, FREE_SHIP - afterDiscount), freeAt: FREE_SHIP };
    },
    subscribe(fn){ subs.add(fn); fn(Cart); return ()=>subs.delete(fn); }
  };

  const money = n => "$" + n.toFixed(2).replace(/\.00$/, "");

  window.Shop = { art, draw, products, categories, catMeta, byId, priceFor, colorHex, Cart, money, esc };
})();
