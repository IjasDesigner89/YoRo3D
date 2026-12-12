/*!
 * AI Agent Domination FAQ Chatbot
 * Answers ONLY from the approved answers below. No server or API key needed.
 * Embed on any website:  <script src="faq-chatbot.js" defer></script>
 * To change an answer, edit the APPROVED_FAQ list and re-upload this file.
 */
(function () {
  "use strict";

  var CONFIG = {
    title: "AI Agent Domination Help",
    subtitle: "Ask me about the program",
    color: "#6d28d9",
    welcome: "Hi there! 👋 I can answer questions about the AI Agent Domination program by Coach Shweta Gupta. What would you like to know?",
    fallback: "I cannot find it in our FAQ. Please contact us on our Whatsapp number mentioned in the website",
    suggestions: ["Can beginners join?", "Do I need coding?", "What is the schedule?", "What are the bonuses?"]
  };

  // ---- Approved answers (from the program details PDF) ----
  // keys: words or phrases that point to this answer. Longer phrases score higher.
  var APPROVED_FAQ = [
    { q: "What is AI Agent Domination?",
      keys: ["program", "course", "about", "ai agent domination", "domination", "overview", "details"],
      a: "AI Agent Domination is a 3-month, no-code program by Coach Shweta Gupta. It has live and recorded sessions where you learn to build secure AI agents, upskill your career and explore income opportunities. You get 15+ AI agent projects and modules, 200+ hours of learning, and 1 year of access and support." },
    { q: "Can beginners join?",
      keys: ["beginner", "new to ai", "fresher", "no experience", "start from scratch", "basic", "newbie"],
      a: "Yes! The program is hands-on and beginner-friendly, with step-by-step guidance in every session." },
    { q: "Do I need to know coding?",
      keys: ["coding", "code", "programming", "programmer", "technical background", "no-code", "low-code", "developer"],
      a: "No coding is needed. You build with no-code and low-code tools, and the coach guides you all the way." },
    { q: "What if I miss a live session?",
      keys: ["miss", "missed", "missed class", "missed session", "recording", "recorded", "replay", "absent", "can't attend", "cannot attend"],
      a: "No worries. Every session is recorded, so you can watch it later and bring your questions to the next doubt-clearing session." },
    { q: "Can I join while working full-time?",
      keys: ["full-time", "full time", "working", "job", "busy", "work hours", "weekend"],
      a: "Yes. There are two live sessions a week (Tuesday and Saturday), and recordings help you catch up at your own pace." },
    { q: "Is earning money guaranteed?",
      keys: ["guarantee", "guaranteed", "earn", "earning", "income", "money", "make money", "result"],
      a: "No, earnings are not guaranteed. Results depend on your effort, skills and market demand, and individual results vary. The program does teach you how to build AI solutions for businesses, freelancing, pricing and AI consulting." },
    { q: "Are there any extra costs?",
      keys: ["extra cost", "additional cost", "hidden", "tool cost", "subscription", "pay extra", "extra"],
      a: "n8n access is included for 3 months. For any other tool costs, please ask us on WhatsApp." },
    { q: "What is the weekly schedule?",
      keys: ["schedule", "timing", "time", "when", "tuesday", "saturday", "live", "ist", "uae", "weekly"],
      a: "Tuesday: account setup and doubt clearing at 6:30 PM IST (5:00 PM UAE). Saturday: live project building at 4:00 PM IST (2:30 PM UAE). Recordings and community support are available any time during your 1-year access." },
    { q: "How long do I get access?",
      keys: ["access", "how long", "duration", "validity", "months", "year", "lifetime", "expire"],
      a: "The program runs for 3 months, and you get 1 year of program access and support, plus 3 months of n8n access. There are 200+ hours of live and recorded learning." },
    { q: "What will I build and learn?",
      keys: ["learn", "build", "project", "agents", "modules", "curriculum", "syllabus", "topics", "what you get", "included", "include", "rag", "voice", "whatsapp bot", "telegram"],
      a: "You build 15+ AI agent projects, including: an Intelligent Custom Agent (with a database), a Business Analyst Agent, a Content Automation Agent (text, image and video for LinkedIn and YouTube), a Telegram and WhatsApp Automation Agent, a Voice Calling Agent, a LinkedIn Lead / Hiring Manager Agent, a RAG FAQ Agent and an Intelligent Email Sorter. You also learn Claude essentials, prompt and context engineering, debugging, MCP servers, vibe coding and deployment, security, and AI monetization like finding your first client and remote AI jobs." },
    { q: "Which tools will I use?",
      keys: ["tool", "tools", "n8n", "claude", "copilot", "software", "platform", "kloudbean", "mcp"],
      a: "You learn with n8n, Claude, Microsoft Copilot Studio and other relevant tools, plus MCP servers and vibe coding. n8n access is included for 3 months." },
    { q: "What are the bonuses?",
      keys: ["bonus", "bonuses", "free", "prompts", "json", "template", "workshop", "offer"],
      a: "If you enrol during the workshop, you get 4 bonuses: (1) n8n application access for 3 months, (2) Deploy & Monetize Your Apps with Kloudbean, plus GenAI & Prompt Engineering, (3) a Completion Certificate & Agentathon, and (4) 4,000 prompts plus JSON templates of all workflows and full guides." },
    { q: "Do I get a certificate?",
      keys: ["certificate", "certification", "certified", "agentathon"],
      a: "Yes. You can earn a completion certificate and take part in the Agentathon (this is one of the bonuses when you enrol during the workshop)." },
    { q: "Who is the coach?",
      keys: ["coach", "shweta", "gupta", "trainer", "teacher", "mentor", "instructor", "who teaches"],
      a: "Your coach is Shweta Gupta, an AI Agents Coach with 15+ years of enterprise technology experience (Huawei, Tata Technologies, Cisco, Technia Sweden). She has trained 5,000+ professionals, delivered 300+ live sessions, and is recognised as a Top 5 Female AI Agents Coach in India. She is also an Amazon bestselling author of \"LinkedIn Mastery for Professionals\"." },
    { q: "Who is this program for?",
      keys: ["who is it for", "who is this for", "who can join", "eligible", "eligibility", "suitable", "for me", "professional", "freelancer", "entrepreneur", "business owner", "hr", "marketing", "finance", "manager", "analyst"],
      a: "It is for working professionals (IT, project managers, HR, finance, marketing, operations, business analysts, developers) who want to upskill, and for freelancers, consultants, business owners, aspiring AI entrepreneurs and side-income seekers. It is best if you are ready to practice." },
    { q: "How do I get my doubts cleared?",
      keys: ["doubt", "doubts", "question", "stuck", "help", "support", "error", "troubleshoot", "community"],
      a: "Doubts are cleared every Tuesday and Saturday in live sessions. You also get troubleshooting support and a supportive community during your 1-year access." },
    { q: "What are the two paths?",
      keys: ["path", "career", "upskill", "upskilling", "monetization", "monetize", "freelancing", "consulting", "opportunit"],
      a: "One program, two paths using the same AI skills. Path 1, Career Upskilling: learn AI automation, build practical agents and boost productivity at work. Path 2, AI Monetization: build AI solutions for businesses, explore freelancing and consulting, and learn solution pricing. Attend at least 5 live sessions and build along, and you can start building your own agents with confidence." },
    { q: "How do I enrol?",
      keys: ["enrol", "enroll", "enrolment", "enrollment", "register", "sign up", "signup", "join", "admission", "buy"],
      a: "You can enrol here: https://coachshwetagupta.com/enrol. For any questions, message us on WhatsApp." },
    { q: "How can I contact you?",
      keys: ["contact", "whatsapp", "phone", "number", "call", "reach", "talk"],
      a: "You can reach us on WhatsApp at +91 77386 33354." }
  ];

  // Personal or account questions always go to the team.
  var PERSONAL = ["my payment", "my account", "my order", "refund", "my login", "my password", "my certificate status", "invoice", "my batch", "my access"];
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
    if (/^ *(hi|hello|hey|namaste|good (morning|evening|afternoon)) *$/.test(t)) return { a: "Hello! 😊 Ask me anything about the AI Agent Domination program." };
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
