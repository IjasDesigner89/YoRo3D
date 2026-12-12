/*!
 * YoRo 3D FAQ Chatbot
 * Answers ONLY from the approved answers below. No server or API key needed.
 * Embed on any website:  <script src="faq-chatbot.js" defer></script>
 * To change an answer, edit the APPROVED_FAQ list and re-upload this file.
 */
(function () {
  "use strict";

  var CONFIG = {
    title: "YoRo 3D Help",
    subtitle: "Ask me about prints, orders and services",
    color: "#5b3df5",
    welcome: "Hi there! 👋 I'm the YoRo 3D helper. Ask me about our shop, custom printing, materials, shipping or pricing.",
    fallback: "I cannot find it in our FAQ. Please contact us at hello@yoro3d.example or book a free 15-minute call on our website.",
    suggestions: ["How does custom printing work?", "Which materials do you use?", "How fast do you ship?", "Do you do bulk orders?"]
  };

  // ---- Approved answers (from the YoRo 3D website) ----
  // keys: words or phrases that point to this answer. Longer phrases score higher.
  var APPROVED_FAQ = [
    { q: "What is YoRo 3D?",
      keys: ["yoro", "about", "who are you", "studio", "company", "what do you do"],
      a: "YoRo 3D is an independent 3D print studio. You can shop ready-to-ship 3D printed models, or send us your file and we'll design, print and finish it for you. Same-week delivery, any color you like." },
    { q: "How does custom printing work?",
      keys: ["custom", "how it works", "how does it work", "upload", "my file", "stl", "obj", "3mf", "print my", "process", "steps"],
      a: "It takes 4 steps: (1) Upload a 3D file (.STL, .OBJ or .3MF) or describe your idea. (2) Get a quote and pick material, color, finish and quantity. (3) We print, clean and check it by hand, and send you photos before it ships. (4) It's packed plastic-free and shipped tracked, usually within 48 hours." },
    { q: "I don't have a 3D file. Can you design it?",
      keys: ["no file", "don't have a file", "design", "modeling", "modelling", "model it", "sketch", "photo", "idea", "cad"],
      a: "Yes! Send us a sketch, photo or idea. Our designers model it in CAD and send previews for you to approve. 3D modeling and design starts from $45." },
    { q: "Which materials do you use?",
      keys: ["material", "materials", "pla", "petg", "resin", "tpu", "nylon", "carbon", "filament", "sla", "fdm"],
      a: "We print in PLA (everyday, matte), PETG (tough, good outdoors), Resin (ultra-detail), TPU (flexible) and Nylon CF (engineering grade). We use FDM and high-detail resin (SLA) printers, with 30+ materials and colors." },
    { q: "What colors are available?",
      keys: ["color", "colour", "colors", "colours", "red", "blue", "green", "black", "white", "yellow", "pink", "purple", "orange", "grey", "gray", "gold", "silver"],
      a: "Any color you like! We have 30+ materials and colors, and you can pick your color when you order or get a quote." },
    { q: "How big can you print?",
      keys: ["size", "big", "large", "build volume", "dimension", "maximum", "detail", "precision", "layer height", "resolution"],
      a: "Our build volume goes up to 50 × 50 × 50 cm, with layer heights down to 0.025 mm for fine detail." },
    { q: "How much does it cost?",
      keys: ["price", "cost", "how much", "pricing", "quote", "estimate", "charge", "rate"],
      a: "Use the Instant quote calculator on our homepage: pick material, size, finish and quantity to see an estimate. You'll get an exact price after we check your file, usually within an hour. As a guide: rapid prototyping from $25, painting and finishing from $15, 3D modeling and design from $45." },
    { q: "How fast will I get my order?",
      keys: ["fast", "how long", "delivery", "deliver", "turnaround", "when will", "ship", "shipping time", "days", "quick"],
      a: "Most orders ship tracked within about 48 hours (our average turnaround is 48h), with same-week delivery. Custom name keychains ship in 24 hours, and rapid prototypes go from CAD to your hands in 24–48 hours." },
    { q: "How much is shipping?",
      keys: ["shipping", "shipping cost", "shipping fee", "free shipping", "shipping free", "free", "delivery charge", "postage"],
      a: "Shipping is free on orders over $50. Below that, shipping is $4.99. All orders ship tracked in plastic-free packaging." },
    { q: "Do you have a discount code?",
      keys: ["discount", "coupon", "promo", "code", "offer", "sale", "ply10", "newsletter", "discount code"],
      a: "Yes! Use code PLY10 for 10% off in the cart. You can also join our newsletter to get new model drops and 10% off your first order." },
    { q: "What can I buy in the shop?",
      keys: ["shop", "products", "buy", "catalog", "models", "home decor", "kitchen", "office", "lighting", "lamp", "keychain", "vase", "planter"],
      a: "Our shop has 850+ ready-to-ship models in Home Decor, Kitchen Gadgets, Office Organizers, Light Fixtures and Custom Keychains. Every piece is printed to order, sanded and quality checked by hand. Browse them on the Products page, or visit our Etsy store." },
    { q: "Can I get a custom name keychain?",
      keys: ["keychain", "name keychain", "personalised", "personalized", "gift"],
      a: "Yes! Custom name keychains are 2-color prints with your name, and they ship in 24 hours. Find them in the Custom Keychains category of our shop." },
    { q: "Do you do bulk or batch orders?",
      keys: ["bulk", "batch", "wholesale", "production", "1000", "merch", "volume", "many units", "large order"],
      a: "Yes. We run small-batch production from 10 to 1,000 units for your product, merch or Etsy shop, with volume pricing (up to 40% off). Use the Bulk Order button at the top of the site to request a quote." },
    { q: "Do you do prototyping?",
      keys: ["prototype", "prototyping", "prototypes", "startup", "enclosure", "test fit"],
      a: "Yes. Rapid prototyping lets you test fit, form and function fast, going from CAD to a part in your hands in 24–48 hours. It starts from $25." },
    { q: "Do you paint or finish prints?",
      keys: ["paint", "painting", "finish", "finishing", "sanding", "primer", "smoothing", "cosplay", "prop"],
      a: "Yes. We offer sanding, priming, hand painting and smoothing for display-ready pieces and cosplay props. Painting and finishing starts from $15." },
    { q: "What is your return policy?",
      keys: ["return", "returns", "refund policy", "exchange"],
      a: "We offer 30-day returns, and checkout is secure. For help with a specific order, please email hello@yoro3d.example." },
    { q: "Where else can I find you?",
      keys: ["etsy", "amazon", "ebay", "shopify", "printables", "instagram", "tiktok", "social"],
      a: "You can also find us on Etsy, Amazon, eBay, Shopify and Printables, and follow us on Instagram and TikTok." },
    { q: "Can I talk to someone?",
      keys: ["call", "book", "talk", "meeting", "consult", "speak", "human", "person"],
      a: "Yes! Book a free 15-minute video call from our homepage. We'll talk through your idea, materials, timeline and budget. No pressure, no sales pitch." },
    { q: "How can I contact you?",
      keys: ["contact", "email", "mail", "reach", "hours", "open", "support"],
      a: "Email us at hello@yoro3d.example. We're available Monday to Friday, 9:00–18:00." },
    { q: "Is it eco-friendly?",
      keys: ["eco", "plastic-free", "packaging", "renewable", "green", "sustainable", "environment"],
      a: "Yes. We print with renewable energy and ship in plastic-free packaging." }
  ];

  // Personal or account questions always go to the team.
  var PERSONAL = ["my payment", "my account", "my order", "my refund", "my login", "my password", "my parcel", "my package", "invoice", "track my", "where is my"];
  var STOP = "a an the is are am i me do does can could will would should to of for in on at it this that and or my you your we our with about be have has what how".split(" ");

  function norm(s) { return (" " + s.toLowerCase().replace(/[^a-z0-9+\- ]+/g, " ").replace(/\s+/g, " ") + " "); }
  function stem(w) { return w.replace(/(ing|es|s)$/, ""); }
  function words(s) {
    return norm(s).trim().split(" ").filter(function (w) { return w && STOP.indexOf(w) < 0; }).map(stem);
  }

  function findAnswer(text) {
    var t = norm(text);
    if (t.trim().length < 2) return null;
    for (var p = 0; p < PERSONAL.length; p++) if (t.indexOf(" " + PERSONAL[p]) >= 0) return null;
    if (/^ *(hi|hello|hey|namaste|good (morning|evening|afternoon)) *$/.test(t)) return { a: "Hello! 😊 Ask me anything about YoRo 3D." };
    if (/^ *(thanks|thank you|thx|ok|okay|great) *$/.test(t)) return { a: "You're welcome! Feel free to ask anything else." };
    var tw = words(text), best = null, bestScore = 0;
    APPROVED_FAQ.forEach(function (item) {
      var score = 0;
      item.keys.forEach(function (k) {
        var nk = norm(k);
        if (k.indexOf(" ") > 0 || k.indexOf("-") > 0) { if (t.indexOf(nk) >= 0) score += 3; }
        else { var sk = stem(k); if (tw.some(function (w) { return w === sk || (sk.length >= 4 && w.indexOf(sk) === 0); })) score += 2; }
      });
      words(item.q).forEach(function (w) { if (tw.indexOf(w) >= 0) score += 1; });
      if (score > bestScore) { bestScore = score; best = item; }
    });
    return bestScore >= 2 ? best : null;
  }

  function linkify(s) {
    var esc = s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return esc.replace(/(https?:\/\/[^\s)]+[^\s).,])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  }

  function mount() {
    if (document.getElementById("faqbot-root")) return;
    var c = CONFIG.color;
    var css = "#faqbot-root{position:fixed;right:20px;bottom:20px;z-index:70;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}" +
      "#faqbot-btn{width:60px;height:60px;border-radius:50%;border:0;background:" + c + ";color:#fff;font-size:28px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}" +
      "#faqbot-panel{display:none;flex-direction:column;position:absolute;right:0;bottom:76px;width:360px;max-width:calc(100vw - 40px);height:520px;max-height:calc(100vh - 120px);background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.25)}" +
      "#faqbot-root.open #faqbot-panel{display:flex}" +
      "#faqbot-head{background:" + c + ";color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}" +
      "#faqbot-head b{display:block;font-size:16px}#faqbot-head small{opacity:.85}" +
      "#faqbot-close{background:none;border:0;color:#fff;font-size:22px;cursor:pointer}" +
      "#faqbot-msgs{flex:1;overflow-y:auto;padding:14px;background:#f7f7fb}" +
      ".faqbot-m{max-width:85%;padding:10px 12px;border-radius:14px;margin:6px 0;font-size:14px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}" +
      ".faqbot-bot{background:#fff;color:#222;border:1px solid #e6e6ef;border-bottom-left-radius:4px}" +
      ".faqbot-user{background:" + c + ";color:#fff;margin-left:auto;border-bottom-right-radius:4px}" +
      ".faqbot-bot a{color:" + c + "}" +
      "#faqbot-sugg{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 8px;background:#f7f7fb}" +
      "#faqbot-sugg button{border:1px solid " + c + ";color:" + c + ";background:#fff;border-radius:999px;padding:5px 10px;font-size:12px;cursor:pointer}" +
      "#faqbot-form{display:flex;border-top:1px solid #eee}" +
      "#faqbot-in{flex:1;border:0;padding:14px;font-size:14px;outline:none}" +
      "#faqbot-send{border:0;background:" + c + ";color:#fff;padding:0 18px;cursor:pointer;font-size:14px}";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    var root = document.createElement("div"); root.id = "faqbot-root";
    root.innerHTML =
      '<div id="faqbot-panel" role="dialog" aria-label="' + CONFIG.title + '">' +
        '<div id="faqbot-head"><div><b>' + CONFIG.title + '</b><small>' + CONFIG.subtitle + '</small></div>' +
        '<button id="faqbot-close" aria-label="Close chat">×</button></div>' +
        '<div id="faqbot-msgs" aria-live="polite"></div><div id="faqbot-sugg"></div>' +
        '<form id="faqbot-form"><input id="faqbot-in" autocomplete="off" placeholder="Type your question..." aria-label="Your question">' +
        '<button id="faqbot-send" type="submit">Send</button></form>' +
      '</div><button id="faqbot-btn" aria-label="Open FAQ chat">💬</button>';
    document.body.appendChild(root);

    var msgs = root.querySelector("#faqbot-msgs"), input = root.querySelector("#faqbot-in"), sugg = root.querySelector("#faqbot-sugg");
    function add(text, who) {
      var d = document.createElement("div"); d.className = "faqbot-m faqbot-" + who;
      d.innerHTML = linkify(text); msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
    }
    function ask(q) {
      q = (q || "").trim(); if (!q) return;
      add(q, "user"); sugg.style.display = "none";
      var hit = findAnswer(q);
      setTimeout(function () { add(hit ? hit.a : CONFIG.fallback, "bot"); }, 350);
    }
    CONFIG.suggestions.forEach(function (s) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = s;
      b.onclick = function () { ask(s); }; sugg.appendChild(b);
    });
    add(CONFIG.welcome, "bot");
    root.querySelector("#faqbot-btn").onclick = function () { root.classList.toggle("open"); if (root.classList.contains("open")) input.focus(); };
    root.querySelector("#faqbot-close").onclick = function () { root.classList.remove("open"); };
    root.querySelector("#faqbot-form").onsubmit = function (e) { e.preventDefault(); ask(input.value); input.value = ""; };
  }

  window.FAQBot = { findAnswer: findAnswer, fallback: CONFIG.fallback };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
