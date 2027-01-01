/* app.js — يبني الصفحة من data.js ويشغّل الحركة. لا تحتاج لمسه عادةً */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/</g, "&lt;"), bg = c => `style="background:linear-gradient(135deg,${c[0]},${c[1]})"`;
const pad = i => String(i + 1).padStart(2, "0"), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const D = { name: "iscoob", tagline: "", badge: "Available • ", stats: [], rail: [], ...ME };

/* ---------- render ---------- */
$("#avail").textContent = D.available || "";
$("#mega").innerHTML = [...D.name.toUpperCase()].map((c, i) => `<span class="lw"><span class="l" style="--i:${i}">${c}</span></span>`).join("");
$("#tag").innerHTML = esc(D.tagline).replace(/\*(.+?)\*/g, "<em>$1</em>");
$("#bio").textContent = D.bio; $("#cta-text").textContent = D.contactText;
$("#rail").innerHTML = D.rail.map(([i, t]) => `<li><b>${i}</b>${t}</li>`).join("");
$("#hstats").innerHTML = D.stats.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join("");
$("#bt").textContent = D.badge; $("#bt").setAttribute("textLength", "284"); $("#bt").setAttribute("lengthAdjust", "spacing");
const words = D.strip.map(t => `<span>${esc(t)}</span>`).join(""); $("#mq1").innerHTML = words + words + words + words; const rw = D.strip.slice().reverse().map(t => `<span>${esc(t)}</span>`).join(""); $("#mq2").innerHTML = rw + rw + rw + rw;
$("#offd").textContent = D.offersText; $("#aboutd").textContent = D.aboutText;
$("#plans").innerHTML = D.plans.map(p => `<article class="plan rv${p.best ? " best" : ""}"><h3>${esc(p.title)}</h3><b>${esc(p.price)}</b><ul>${p.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul><a class="btn${p.best ? " p" : ""}" href="#contact">Choose this offer</a></article>`).join("");
$("#skills").innerHTML = D.skills.map(s => `<li>${esc(s)}</li>`).join("");
$("#webd").textContent = D.webText; 
$("#wgrid").innerHTML = D.web.map((p, i) => `<article class="show" data-c="${p.type}"><div class="frame rv" data-cursor="View"><div class="fb"><i></i><i></i><i></i><span>${esc(p.link ? p.link.replace(/^https?:\/\//, "") : "your-site.com")}</span></div><div class="shot${p.link && !p.img ? " live" : ""}" ${bg(p.cover)}>${p.link && !p.img ? `<iframe src="${p.link}" title="${esc(p.title)}" loading="lazy" tabindex="-1" scrolling="no"></iframe><a class="cover" href="${p.link}" target="_blank" rel="noopener" aria-label="${esc(p.title)}"></a>` : p.img ? `<img data-speed=".1" src="${p.img}" alt="${esc(p.title)}" loading="lazy" ${p.link ? "" : "data-lb"}>${p.link ? `<a class="cover" href="${p.link}" target="_blank" rel="noopener" aria-label="${esc(p.title)}"></a>` : ""}` : `<span>${p.icon || "🖥️"}</span>`}</div></div><div class="info rv"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${p.link ? `<a class="go" href="${p.link}" target="_blank" rel="noopener">Visit website ↗</a>` : ""}</div></article>`).join("");
$("#filters").innerHTML = ["All", "Luxury", "Simple"].map((c, i) => `<button class="${i ? "" : "on"}" data-f="${c}">${c}</button>`).join("");
$("#filters").onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("#filters button").forEach(x => x.classList.toggle("on", x === b)); $$(".show").forEach(s => s.hidden = b.dataset.f !== "All" && s.dataset.c !== b.dataset.f); fitLive(); };
$("#tl").insertAdjacentHTML("beforeend", D.steps.map(([t, p], i) => `<div class="st"><b>${pad(i)}</b><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join(""));
const mailTo = u => { const m = /^mailto:([^?]+)/.exec(u); return m ? m[1] : ""; };
$("#links2").innerHTML = D.contact.filter(c => c[1]).map(([l, u], i) => { const m = mailTo(u), web = m && fine; const href = web ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(m)}&su=${encodeURIComponent("New project")}` : u; return `<a class="btn ${i ? "" : "p"}" href="${href}"${m && !web ? "" : ' target="_blank" rel="noopener"'}>${l}</a>`; }).join("");
const em = D.contact.map(c => mailTo(c[1])).find(Boolean); if (em) $("#links2").insertAdjacentHTML("afterend", `<p class="mailtxt">${esc(em)}</p>`);
$("#foot").textContent = `© ${new Date().getFullYear()} ${D.name} — designed & built by me.`;

/* ---------- split text ---------- */
function split(el) { let k = 0; const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) return f.append(t); const w = document.createElement("span"); w.className = "w"; w.innerHTML = `<span style="--d:${k++ * 70}ms">${esc(t)}</span>`; f.append(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); }); walk(el); }
$$("[data-split]").forEach(split);

/* ---------- ui ---------- */
const root = document.documentElement, nav = $("#nav");
try { const t = localStorage.getItem("iscoobTheme"); if (t) root.dataset.theme = t; } catch {}
$("#theme").onclick = () => { const dark = root.dataset.theme !== "light"; root.dataset.theme = dark ? "light" : "dark"; try { localStorage.setItem("iscoobTheme", root.dataset.theme); } catch {} };
$("#burger").onclick = () => $("#links").classList.toggle("open"); $("#links").onclick = () => $("#links").classList.remove("open");
document.addEventListener("click", e => { if (e.target.matches("[data-lb]")) { $("#lb img").src = e.target.src; $("#lb").classList.add("on"); } else if (e.target.closest("#lb")) $("#lb").classList.remove("on"); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); if (e.target.id === "contact") pixel($("#me2")); } }), { threshold: .15 });
$$(".rv,[data-split],#contact").forEach(el => io.observe(el));
let ri = 0, ci = 0, del = false;
(function type() { const w = D.roles[ri]; $("#typed").textContent = w.slice(0, ci); if (!del && ci === w.length) { del = true; return setTimeout(type, calm ? 99999 : 1600); } if (del && ci === 0) { del = false; ri = (ri + 1) % D.roles.length; } ci += del ? -1 : 1; setTimeout(type, del ? 35 : 80); })();
$$(".btn,.hire").forEach(b => { if (!fine || calm) return; b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; }); b.addEventListener("pointerleave", () => b.style.transform = ""); });
$$(".frame").forEach(f => { if (!fine || calm) return; f.addEventListener("pointermove", e => { const r = f.getBoundingClientRect(); f.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg"); f.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 8 + "deg"); }); f.addEventListener("pointerleave", () => { f.style.setProperty("--ry", "0deg"); f.style.setProperty("--rx", "0deg"); }); });

/* ---------- pixel reveal (photo) ---------- */
function pixel(img) {
  const show = () => img.style.opacity = 1; if (calm || !img.complete || !img.naturalWidth) return img.complete ? show() : img.addEventListener("load", () => pixel(img), { once: true });
  const w = img.naturalWidth, h = img.naturalHeight, c = document.createElement("canvas"), x = c.getContext("2d"), m = document.createElement("canvas"), mx = m.getContext("2d");
  c.width = w; c.height = h; x.imageSmoothingEnabled = false; img.after(c); const t0 = performance.now(), dur = 1500;
  (function f() { const p = Math.min(1, (performance.now() - t0) / dur), n = p >= 1 ? w : Math.max(5, Math.round(w * p * p * p)), mh = Math.max(1, Math.round(n * h / w));
    m.width = n; m.height = mh; mx.drawImage(img, 0, 0, n, mh); x.clearRect(0, 0, w, h); x.globalAlpha = Math.min(1, p * 4); x.drawImage(m, 0, 0, w, h);
    if (p < 1) setTimeout(() => requestAnimationFrame(f), 75); else { c.remove(); show(); } })();
}

/* ---------- preloader ---------- */
const pre = $("#pre"), pn = $("#pn"); let v = 0, loaded = document.readyState === "complete"; const T0 = performance.now(); addEventListener("load", () => loaded = true);
function go() { pre.classList.add("out"); root.classList.add("ready"); setTimeout(() => pixel($("#me")), 350); }
if (calm) { go(); $("#me").style.opacity = 1; } else (function tick() { const el = performance.now() - T0; v += ((loaded ? 100 : Math.min(88, el / 22)) - v) * .07 + .25; pn.textContent = Math.floor(Math.min(v, 100));
  if ((v >= 99.5 && el > 1300) || el > 4500) { pn.textContent = 100; return setTimeout(go, 250); } requestAnimationFrame(tick); })();

/* ---------- cursor ---------- */
const cur = $("#cur"); let mX = -100, mY = -100, cX = -100, cY = -100;
if (fine && !calm) { cur.classList.add("on"); addEventListener("pointermove", e => { mX = e.clientX; mY = e.clientY; const t = e.target.closest("[data-cursor]"); cur.classList.toggle("lbl", !!t); if (t) $("span", cur).textContent = t.dataset.cursor; cur.classList.toggle("link", !t && !!e.target.closest("a,button")); }); }

/* ---------- scroll engine ---------- */
const hero = $("#top"), mega = $("#mega"), hp = $("#hp"), tl = $("#tl"), steps = $$(".st"), mqs = [$("#mq1"), $("#mq2")];
const par = $$("[data-speed]"); par.forEach(e => e._y = 0); mqs.forEach((e, i) => { e._o = 0; e._d = i ? 1 : -1; });
let last = scrollY, vel = 0;
function fitLive() { $$(".shot.live").forEach(s => { const f = $("iframe", s); if (f) f.style.transform = `scale(${s.clientWidth / 1280})`; }); }
addEventListener("resize", fitLive); fitLive();
addEventListener("load", fitLive);
addEventListener("pointermove", e => { if (!fine) return; hp.style.setProperty("--px", (e.clientX / innerWidth - .5) * 2); hp.style.setProperty("--py", (e.clientY / innerHeight - .5) * 2); });
(function frame() {
  const y = scrollY, dv = y - last; last = y; vel += (dv - vel) * .12;
  $("#bar").style.transform = `scaleX(${y / Math.max(1, root.scrollHeight - innerHeight)})`;
  nav.classList.toggle("solid", y > 40); nav.classList.toggle("hide", y > 240 && dv > 3 && !$("#links.open")); if (dv < -2) nav.classList.remove("hide");
  cX += (mX - cX) * .2; cY += (mY - cY) * .2; cur.style.transform = `translate(${cX}px,${cY}px)`;
  if (y < innerHeight * 1.3) { mega.style.transform = `translateY(${y * .22}px)`; hp.style.setProperty("--sy", y * -.06 + "px"); }
  if (!calm) {
    par.forEach(e => { const r = e.parentElement.getBoundingClientRect(); if (r.bottom < -300 || r.top > innerHeight + 300) return; const t = -(r.top + r.height / 2 - innerHeight / 2) * parseFloat(e.dataset.speed); e._y += (t - e._y) * .1; e.style.transform = `translate3d(0,${e._y.toFixed(1)}px,0)`; });
    mqs.forEach(e => { e._o += (.6 + Math.abs(vel) * .5) * -e._d + 0; const w = e.scrollWidth / 4; e.style.transform = `translateX(${(-(((e._o * 1) % w) + w) % w - (e._d > 0 ? 0 : 0)).toFixed(1)}px) skewX(${clamp(-vel * .35, -12, 12)}deg)`; });
  }
  const tr = tl.getBoundingClientRect(); tl.style.setProperty("--p", clamp((innerHeight * .65 - tr.top) / tr.height, 0, 1)); steps.forEach(s => s.classList.toggle("on", s.getBoundingClientRect().top < innerHeight * .62));
  requestAnimationFrame(frame);
})();
