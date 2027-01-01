// =====================================================================
//  iscoob — الملف الوحيد الذي تحتاج تعديله هو data.js
//  لإضافة عمل جديد: انسخ سطراً/كتلة { ... } من نفس القسم والصقها داخل القائمة (لا تنس الفاصلة ,)
//  img / thumb  = مسار الصورة، مثال: "img/site1.webp"  (ضع الصور في مجلد img)
//  link         = رابط المشروع أو الفيديو  ("" = يخفي الزر)
//  src (فيديو)  = ملف فيديو يشتغل داخل الصفحة، مثال: "img/video1.mp4"
//  cover        = لونا الخلفية عندما لا توجد صورة
// =====================================================================
/* ================= EDIT HERE ================= */
globalThis.ME = {
  name: "iscoob",
  // *كلمة* بين نجمتين تصبح بخط مائل مميّز
  tagline: "Websites that look *professional* and bring you *clients*.",
  badge: "Available for freelance work • ",
  stats: [["$299", "2-page website"], ["6–10", "Days delivery"], ["1:1", "Direct with me"]],
  rail: [["◈", "Websites"], ["▣", "Stores"], ["✦", "Landing pages"]],
  available: "Available for freelance work",      // "" hides the green badge
  roles: ["build websites.", "build online stores.", "build web apps."],
  bio: "Web developer building fast, modern and responsive websites for businesses and creators.",
  contactText: "Tell me about your idea, your deadline and your budget. I reply fast.",
  // keywords in the scrolling strip
  strip: ["Websites", "Web apps", "Online stores", "Restaurant sites", "Landing pages", "Responsive design"],
  // العروض
  offersText: "Delivery in 6 to 10 days.",
  plans: [
    { title: "2-page website", price: "$299", items: ["2 pages", "Responsive on phone and computer", "Delivery in 6 to 10 days"] },
    { title: "2 pages + domain name", price: "$350", items: ["2 pages", "Domain name included", "SEO included", "Responsive on phone and computer", "Delivery in 6 to 10 days"], best: true }
  ],
  // معلوماتي
  aboutText: "I’m a web developer. I work with you directly, from the first idea to the finished website.",
  skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Node.js"],
  // [title, text] — shown in "how it works"
  steps: [
    ["Brief", "You tell me what you need, your style and your deadline."],
    ["Plan", "I send a clear offer: scope, price and delivery date."],
    ["Create", "I work and share previews so you can give feedback."],
    ["Deliver", "Final files, revisions included, ready to use."]
  ],

  /* ---- Each item: img/thumb = picture path or data URL ("" = colored placeholder). link = "" hides the button. ---- */
  webText: "Real websites I built. Click any preview to open the live site.",
  // ملاحظة: إذا وضعت link فقط تظهر واجهة الموقع الحية تلقائياً. وإذا أردت صورة بدلها ضع img: "img/site.webp"
  // type: "Luxury" (فخم) أو "Simple" (بسيط)
  web: [
    {
    title: "Kallangur Fish & Chips",
        type: "Simple",
    tag: "Restaurant",
    desc: "Modern fish and chips restaurant website featuring interactive food displays, menu highlights and easy online ordering.",
    img: "",
    link: "https://abdorahim41.github.io/kallangur-fish-and-chips/",
    cover: ["#00b8d9", "#172d42"],
    icon: "🍟"
    },
    {
        title: "Le Food’Éric",
        type: "Luxury",
        tag: "Restaurant",
        desc: "Pizza truck website with a mobile-first menu and ordering by call, SMS or Telegram.",
        img: "",
        link: "https://abdorahim41.github.io/food-eric/",
        cover: ["#f2d78f", "#b3362b"],
        icon: "🍕"
    },
    {
        title: "Fish ’n’ Chip",
        type: "Simple",
        tag: "Restaurant",
        desc: "Fish & chips restaurant website with a clean menu and fast ordering.",
        img: "",
        link: "https://abdorahim41.github.io/fish-n-chip/",
        cover: ["#00e5ff", "#263a4d"],
        icon: "🍟"
    },
    {
        title: "Armenian Garden",
        type: "Luxury",
        tag: "Restaurant",
        desc: "Armenian restaurant website featuring its menu, food photography, location and contact information.",
        img: "",
        link: "https://abdorahim41.github.io/armeniangarden/index.html",
        cover: ["#c94b3c", "#3b2525"],
        icon: "🍽️"
    },
    {
        title: "Case Phone",
        type: "Simple",
        tag: "Online store",
        desc: "Online store for phone cases and accessories, with cash on delivery and orders via Telegram.",
        img: "",
        link: "https://abdorahim41.github.io/case_phone/",
        cover: ["#7c5cff", "#ff4fd8"],
        icon: "📱"
    },
    {
        title: "Narcis Candles",
        type: "Luxury",
        tag: "Online store",
        desc: "Website for handmade scented and decorative candles, with delivery across Albania.",
        img: "",
        link: "https://abdorahim41.github.io/narcis_candles/",
        cover: ["#e8b98a", "#4a2c2a"],
        icon: "🕯️"
    }
       // لإضافة موقع جديد: انسخ سطراً كاملاً من الأعلى والصقه هنا (بعد فاصلة) وغيّر title / desc / link
  ],

  // contact buttons: [label, url] — empty url hides the button
  contact: [["✉️ Email me", "mailto:abdorahim736@gmail.com"], ["✈️ Telegram", "https://t.me/abdo_rahim41"], ["📸 Instagram", "https://www.instagram.com/a._b41/"]]
};
/* ================= END ================= */
