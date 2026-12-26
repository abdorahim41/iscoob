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
  tagline: "Websites that *convert*, videos that *hook*, designs that *stay*.",
  badge: "Available for freelance work • ",
  stats: [["03", "Core services"], ["100%", "Custom made"], ["1:1", "Direct with me"]],
  rail: [["◈", "Websites"], ["▶", "Video"], ["✦", "Design"]],
  available: "Available for freelance work",      // "" hides the green badge
  roles: ["build websites.", "edit videos.", "design visuals."],
  bio: "Freelancer helping brands and creators look professional online: websites that convert, videos that hold attention, designs that get noticed.",
  contactText: "Tell me about your idea, your deadline and your budget. I reply fast.",
  // keywords in the scrolling strip
  strip: ["Websites", "Web apps", "Video editing", "Reels & Shorts", "Thumbnails", "Logos", "Social media posts", "Branding"],
  // [icon, title, text, link-to-section]
  services: [
    ["🌐", "Websites & Web Apps", "Fast, responsive sites for businesses and creators, built to be easy to update.", "#web"],
    ["🎬", "Video Editing", "Clean cuts, sound, subtitles and effects for YouTube, Reels, ads and more.", "#video"],
    ["🎨", "Graphic Design", "Logos, posters, social media posts and thumbnails with a consistent look.", "#design"]
  ],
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
  web: [
    {
    title: "Kallangur Fish & Chips",
    tag: "Restaurant",
    desc: "Modern fish and chips restaurant website featuring interactive food displays, menu highlights and easy online ordering.",
    stack: ["HTML", "CSS", "JavaScript"],
    img: "",
    link: "https://abdorahim41.github.io/kallangur-fish-and-chips/",
    cover: ["#00b8d9", "#172d42"],
    icon: "🍟"
    },
    {
        title: "Le Food’Éric",
        tag: "Restaurant",
        desc: "Pizza truck website with a mobile-first menu and ordering by call, SMS or Telegram.",
        stack: ["HTML", "CSS", "JavaScript"],
        img: "",
        link: "https://abdorahim41.github.io/food-eric/",
        cover: ["#f2d78f", "#b3362b"],
        icon: "🍕"
    },
    {
        title: "Fish ’n’ Chip",
        tag: "Restaurant",
        desc: "Fish & chips restaurant website with a clean menu and fast ordering.",
        stack: ["HTML", "CSS", "JavaScript"],
        img: "",
        link: "https://abdorahim41.github.io/fish-n-chip/",
        cover: ["#00e5ff", "#263a4d"],
        icon: "🍟"
    },
    {
        title: "Armenian Garden",
        tag: "Restaurant",
        desc: "Armenian restaurant website featuring its menu, food photography, location and contact information.",
        stack: ["HTML", "CSS", "JavaScript"],
        img: "",
        link: "https://abdorahim41.github.io/armeniangarden/index.html",
        cover: ["#c94b3c", "#3b2525"],
        icon: "🍽️"
    },
    {
        title: "Case Phone",
        tag: "Online store",
        desc: "Online store for phone cases and accessories, with cash on delivery and orders via Telegram.",
        stack: ["HTML", "CSS", "JavaScript"],
        img: "",
        link: "https://abdorahim41.github.io/case_phone/",
        cover: ["#7c5cff", "#ff4fd8"],
        icon: "📱"
    }
       // لإضافة موقع جديد: انسخ سطراً كاملاً من الأعلى والصقه هنا (بعد فاصلة) وغيّر title / desc / link
  ],

  /* ---- Video: src = video file (plays on the page) OR link = YouTube/Drive/Instagram URL (opens on click). thumb = cover image. ---- */
  videoText: "Short and long edits. Click a video to watch it.",
  // ===== أضف فيديو جديد: انسخ سطراً من الأسفل والصقه داخل القائمة =====
  //  title = اسم الفيديو | tag = النوع (Reel, YouTube, Ad...) | desc = وصف قصير
  //  src   = ملف فيديو داخل مجلد img يشتغل في الصفحة، مثال: "img/video1.mp4"
  //  link  = رابط يوتيوب/انستغرام/درايف (يفتح عند الضغط). رابط يوتيوب يأخذ الصورة المصغرة تلقائياً
  //  thumb = صورة الغلاف (اختيارية)
  video: [
    { title: "Video title", tag: "Reel", desc: "What you edited: cuts, subtitles, sound, effects.", thumb: "", src: "", link: "", cover: ["#ff4fd8", "#ff9a3c"] },
   // { title: "Video title", tag: "YouTube", desc: "What you edited: cuts, subtitles, sound, effects.", thumb: "", src: "", link: "", cover: ["#7c5cff", "#ff4fd8"] },
    //{ title: "Video title", tag: "Ad", desc: "What you edited: cuts, subtitles, sound, effects.", thumb: "", src: "", link: "", cover: ["#00e5ff", "#7c5cff"] }
  ],

  /* ---- Design: tag becomes a filter button (Logo, Poster, Social…). ---- */
  // ===== أضف تصميم جديد: انسخ سطراً والصقه داخل القائمة =====
  //  title = اسم التصميم | tag = النوع (يصبح زر فلترة تلقائياً: Logo, Poster, Social...)
  //  img   = مسار الصورة داخل مجلد img، مثال: "img/logo1.webp" (فارغ = مربع ملوّن مؤقت)
  designText: "Logos, posters, social media posts and more. Tap an image to enlarge it.",
  design: [
    { title: "Logo design", tag: "Logo", img: "", cover: ["#7c5cff", "#00e5ff"], icon: "✦" },
   // { title: "Social media post", tag: "Social", img: "", cover: ["#ff4fd8", "#ff9a3c"], icon: "📱" },
   // { title: "Poster", tag: "Poster", img: "", cover: ["#2dd4a0", "#0b3d5c"], icon: "🖼️" },
    //{ title: "Thumbnail", tag: "Social", img: "", cover: ["#ff9a3c", "#b3362b"], icon: "▶" },
   // { title: "Brand identity", tag: "Logo", img: "", cover: ["#00e5ff", "#263a4d"], icon: "🎨" },
    //{ title: "Flyer", tag: "Poster", img: "", cover: ["#f2d78f", "#7c5cff"], icon: "📄" }
  ],

  // contact buttons: [label, url] — empty url hides the button
  contact: [["✉️ Email me", "mailto:abdorahim736@gmail.com"], ["✈️ Telegram", "https://t.me/abdo_rahim41"], ["📸 Instagram", "https://www.instagram.com/a._b41/"]]
};
/* ================= END ================= */
