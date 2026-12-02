/* Общ код за всички страници - не е нужно да се пипа.
   Текстовете са в data/tekst.js, картините - в data/platna.js, data/karton.js, data/printove.js
   Езикът (BG/EN) се избира с бутона горе вдясно. */
(function(){
  const page = document.body.dataset.page;
  const L = window.LANG === "en" ? "en" : "bg";
  const EN = L === "en";

  /* ---------- ТЕКСТОВЕ НА ИНТЕРФЕЙСА ---------- */
  const UI = {
    bg: {
      menu: { platna:"Оригинали на платно", karton:"Оригинали на картон", printove:"Принтове", klub:"За клуб Палитри" },
      pageTitle: { platna:"Оригинали на платно", karton:"Оригинали на картон", printove:"Принтове", klub:"За клуба" },
      club: "Палитри", menuLabel: "Галерии",
      eyebrow: "онлайн изложба на клуб", eyebrowKlub: "запознайте се с клуб",
      logoAlt: "Фондация „Шанс за децата и природата на България“",
      supportH: "Подкрепете<br><em>младите художници</em>",
      holder: "Титуляр", bank: "Банка", bankName: "УниКредит Булбанк",
      foundation: "Фондация „Шанс за децата и природата на България“",
      copy: "Копирай", copied: "Копирано ✓",
      note1: 'За официално писмено признание на дарението изпратете Вашите контакти на <a href="mailto:info@forbgkids.bg">info@forbgkids.bg</a>.',
      note2: 'За документ, който удостоверява дарението пред данъчните служби, изпратете контакти и данни на <a href="mailto:info@forbgkids.bg">info@forbgkids.bg</a>.',
      foot1: "Клуб „Палитри“ · Център за млади таланти · Бургас",
      rights: "Всички права върху творбите принадлежат на авторите.",
      close: "Затвори", prev: "Предишна", next: "Следваща",
      orWrite: "или пишете на", size: "Размер", tech: "Техника", num: "№",
      age: a => `${a} г.`,
      untitled: /^без заглавие$/i, quote: t => `„${t}“`,
      paintingBy: a => `Картина на ${a}`, painting: i => `Картина ${i}`, photo: i => `Снимка ${i}`,
      soonH: "Очаквайте скоро", soon: "Картините в тази галерия ще бъдат добавени съвсем скоро.",
      mailSubject: (g, n) => `Покупка - ${g}, № ${n}`,
      mailBody: (what, g, n, p) => `Здравейте,\n\nБих искал/а да закупя творба ${what ? what + " " : ""}(${g}, № ${n}, ${p}).\n\nМоите контакти:\n`,
      by: a => `на ${a}`,
      switchLabel: "Switch to English",
    },
    en: {
      menu: { platna:"Originals on Canvas", karton:"Originals on Cardboard", printove:"Prints", klub:"About Palitri" },
      pageTitle: { platna:"Originals on Canvas", karton:"Originals on Cardboard", printove:"Prints", klub:"About the Club" },
      club: "Palitri", menuLabel: "Galleries",
      eyebrow: "an online exhibition by the art club", eyebrowKlub: "meet the art club",
      logoAlt: "Chance for the Children and the Nature of Bulgaria Foundation",
      supportH: "Support<br><em>the young artists</em>",
      holder: "Account holder", bank: "Bank", bankName: "UniCredit Bulbank",
      foundation: "Chance for the Children and the Nature of Bulgaria Foundation",
      copy: "Copy", copied: "Copied ✓",
      note1: 'For an official written acknowledgement of your donation, please send your contact details to <a href="mailto:info@forbgkids.bg">info@forbgkids.bg</a>.',
      note2: 'For a document certifying your donation for tax purposes, please send your contact details and information to <a href="mailto:info@forbgkids.bg">info@forbgkids.bg</a>.',
      foot1: "Palitri Art Club · Center for Young Talents · Burgas",
      rights: "All rights to the artworks belong to their authors.",
      close: "Close", prev: "Previous", next: "Next",
      orWrite: "or write to", size: "Size", tech: "Technique", num: "No.",
      age: a => `age ${a}`,
      untitled: /^untitled$/i, quote: t => `“${t}”`,
      paintingBy: a => `Painting by ${a}`, painting: i => `Painting ${i}`, photo: i => `Photo ${i}`,
      soonH: "Coming soon", soon: "The works in this gallery will be added very soon.",
      mailSubject: (g, n) => `Purchase - ${g}, No. ${n}`,
      mailBody: (what, g, n, p) => `Hello,\n\nI would like to buy the artwork ${what ? what + " " : ""}(${g}, No. ${n}, ${p}).\n\nMy contact details:\n`,
      by: a => `by ${a}`,
      switchLabel: "Към българската версия",
    }
  };
  const S = UI[L];
  const TECH = { "акрил":"acrylic", "масло":"oil", "въглен":"charcoal", "молив":"pencil", "акварел":"watercolour",
    "туш":"ink", "темпера":"tempera", "гваш":"gouache", "пастел":"pastel", "смесена техника":"mixed media",
    "графика":"printmaking", "линогравюра":"linocut", "цветни моливи":"coloured pencils", "маслен пастел":"oil pastel" };
  const enSize = s => s.replace(/(\d+)\s*[хxХX×]\s*(\d+)/g, "$1 × $2").replace(/\s*см\.?/g, " cm")
    .replace("(троен принт)", "(triple print)").replace("(двоен принт)", "(double print)");
  const enTech = t => t.split(/\s*,\s*|\s+и\s+/).map(x => TECH[x.toLowerCase()] || x).join(", ");

  const T0 = window.TEKST || {};
  const T = EN && T0.en ? Object.assign({}, T0, T0.en) : T0;
  const EMAIL = T0.email || "info@forbgkids.org";
  const tr = (obj, key) => (EN && obj[key + "_en"]) ? obj[key + "_en"] : obj[key];
  const withLang = href => EN ? href + "?lang=en" : href;

  // "???", "XXX", "ХХХ" или празно = няма данни
  const known = v => v && !/^(\?{2,}|x{2,}|х{2,})$/i.test(String(v).trim()) ? String(v).trim() : "";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  // последните две думи остават заедно - без самотна дума на последния ред
  const keepLast = html => html.replace(/ - /g, "&nbsp;- ").replace(/ (\S+)\s*$/, "&nbsp;$1");

  document.title = `${S.club} · ${S.pageTitle[page] || ""}`;

  /* ---------- БУТОН ЗА ЕЗИК ---------- */
  const sw = document.createElement("a");
  sw.className = "lang-switch";
  sw.href = (location.pathname.split("/").pop() || "index.html") + (EN ? "?lang=bg" : "?lang=en");
  sw.setAttribute("aria-label", S.switchLabel);
  sw.setAttribute("hreflang", EN ? "bg" : "en");
  sw.innerHTML = `<span class="${EN ? "" : "on"}">БГ</span><span class="${EN ? "on" : ""}">EN</span>`;
  sw.addEventListener("click", () => { try { localStorage.setItem("palitri-lang", EN ? "bg" : "en"); } catch(e){} });
  document.body.prepend(sw);

  /* ---------- ГОРНА ЧАСТ И МЕНЮ ---------- */
  const PAGES = [
    { id:"platna",   href:"index.html" },
    { id:"karton",   href:"karton.html" },
    { id:"printove", href:"printove.html" },
    { id:"klub",     href:"za-kluba.html" },
  ];
  const head = document.getElementById("site-header");
  if (head) {
    const intro = page !== "klub" && T.intro
      ? `<div class="club-text reveal">${T.intro.map(p => `<p>${keepLast(p)}</p>`).join("")}</div>` : "";
    head.innerHTML = `
      <div class="top"><img class="logo" src="images/${EN ? "logo-en.png" : "logo.png"}" alt="${esc(S.logoAlt)}"${EN ? ' onerror="this.onerror=null;this.src=\'images/logo.png\'"' : ""}></div>
      <header class="intro">
        <div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
        <div class="eyebrow reveal">${page === "klub" ? S.eyebrowKlub : S.eyebrow}</div>
        <h1 id="title">${S.club}</h1>
        ${intro}
        <nav class="menu reveal" aria-label="${S.menuLabel}">
          ${PAGES.map(p => `<a href="${withLang(p.href)}"${p.id === page ? ' class="active" aria-current="page"' : ""}>${S.menu[p.id]}</a>`).join("")}
        </nav>
      </header>`;
    const t = document.getElementById("title");
    t.innerHTML = [...t.textContent].map((c,i) => `<span style="animation-delay:${.2 + i*.08}s">${c}</span>`).join("");
  }

  /* ---------- ПОДКРЕПА ---------- */
  const sup = document.getElementById("site-support");
  if (sup) sup.innerHTML = `
    <section class="support" id="support">
      <div class="support-card reveal">
        <h2>${S.supportH}</h2>
        <p>${keepLast(T.podkrepa || "")}</p>
        <div class="bank">
          <dl>
            <dt>${S.holder}</dt><dd>${S.foundation}</dd>
            <dt>${S.bank}</dt><dd>${S.bankName}</dd>
            <dt>IBAN</dt><dd class="iban"><span id="iban">BG04UNCR70001520152182</span><button class="copy-btn" id="copyIban">${S.copy}</button></dd>
            <dt>BIC</dt><dd>UNCRBGSF</dd>
          </dl>
        </div>
        <div class="notes">
          <p>${S.note1}</p>
          <p>${S.note2}</p>
        </div>
      </div>
    </section>`;
  const copy = document.getElementById("copyIban");
  if (copy) copy.onclick = function(){
    const v = document.getElementById("iban").textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(
      () => { this.textContent = S.copied; setTimeout(() => this.textContent = S.copy, 2000); },
      () => { this.textContent = v; });
  };

  /* ---------- ДОЛНА ЧАСТ ---------- */
  const foot = document.getElementById("site-footer");
  if (foot) foot.innerHTML = `
    <footer>
      <p>${S.foot1}</p>
      <p>${S.foundation}</p>
      <p style="margin-top:8px"><a href="https://centerfortalents.bg" target="_blank" rel="noopener">centerfortalents.bg</a> · <a href="https://forbgkids.org" target="_blank" rel="noopener">forbgkids.org</a></p>
      <p class="copy">© ${new Date().getFullYear()} ${S.rights}</p>
    </footer>`;

  /* ---------- ГОЛЯМ ПРЕГЛЕД ---------- */
  document.body.insertAdjacentHTML("beforeend", `
    <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true">
      <button class="lb-btn lb-close" id="lbClose" aria-label="${S.close}">✕</button>
      <button class="lb-btn lb-prev" id="lbPrev" aria-label="${S.prev}">‹</button>
      <div class="lb-stage" id="lbStage">
        <div class="lb-imgwrap"><img id="lbImg" alt=""></div>
        <aside class="lb-panel">
          <div>
            <div class="lb-num" id="lbNum"></div>
            <h3 id="lbTitle"></h3>
            <p class="lb-author" id="lbAuthor"></p>
            <dl class="lb-details" id="lbDetails"></dl>
            <p class="lb-note" id="lbNote"></p>
          </div>
          <div>
            <p class="lb-text">${esc(T.kartina || "")}</p>
            <div class="lb-price" id="lbPrice"></div>
            <a class="lb-buy" id="lbBuy" href="#"></a>
            <p class="lb-mail">${S.orWrite} <a href="mailto:${EMAIL}">${EMAIL}</a></p>
          </div>
        </aside>
      </div>
      <button class="lb-btn lb-next" id="lbNext" aria-label="${S.next}">›</button>
    </div>`);
  const lb = document.getElementById("lightbox"), lbImg = document.getElementById("lbImg");
  let items = [], mode = "art", current = 0, G = null, GT = "";

  // данните за една творба на избрания език
  function info(r){
    const title = known(tr(r, "title")), author = known(tr(r, "author")), age = known(r.age);
    let size = known(r.size_en && EN ? r.size_en : r.size), tech = known(r.tech_en && EN ? r.tech_en : r.tech);
    if (EN && !r.size_en && size) size = enSize(size);
    if (EN && !r.tech_en && tech) tech = enTech(tech);
    return { title, author, age, size, tech };
  }

  function render(){
    const r = items[current];
    lbImg.src = r.full;
    if (mode === "photo") { lbImg.alt = tr(r, "text") || ""; return; }
    const { title, author, age, size, tech } = info(r);
    const price = r.price || G.price;   // цена на отделната творба, ако е зададена
    lbImg.alt = [title, author].filter(Boolean).join(" - ");
    const num = EN ? String(r.num || current + 1).replace(/а/g, "a") : (r.num || String(current + 1));
    document.getElementById("lbNum").textContent = `${GT} · ${S.num} ${num}`;
    document.getElementById("lbTitle").textContent = title ? (/[„"“”]/.test(title) || S.untitled.test(title) ? title : S.quote(title)) : "";
    document.getElementById("lbAuthor").textContent = [author, age ? S.age(age) : ""].filter(Boolean).join(", ");
    document.getElementById("lbDetails").innerHTML =
      (size ? `<dt>${S.size}</dt><dd>${esc(size)}</dd>` : "") + (tech ? `<dt>${S.tech}</dt><dd>${esc(tech)}</dd>` : "");
    const note = document.getElementById("lbNote");
    const gnote = tr(G, "note");
    note.innerHTML = gnote && !author && !size && !tech ? gnote : "";
    document.getElementById("lbPrice").textContent = price;
    const buy = document.getElementById("lbBuy");
    buy.textContent = tr(G, "buyLabel");
    const what = [title && !S.untitled.test(title) ? S.quote(title.replace(/[„“"”]/g, "")) : "", author ? S.by(author) : ""].filter(Boolean).join(" ");
    buy.href = `mailto:${EMAIL}?subject=${encodeURIComponent(S.mailSubject(GT, num))}&body=${encodeURIComponent(S.mailBody(what, GT, num, price))}`;
  }
  function openLb(list, i, m){
    items = list; current = i; mode = m;
    lb.classList.toggle("photo", m === "photo");
    render(); lb.classList.add("open"); lb.setAttribute("aria-hidden","false"); document.body.style.overflow = "hidden";
    lb.scrollTop = 0;
  }
  function closeLb(){ lb.classList.remove("open"); lb.setAttribute("aria-hidden","true"); document.body.style.overflow = ""; }
  function move(d){ current = (current + d + items.length) % items.length; render(); lb.scrollTop = 0; }
  document.getElementById("lbClose").onclick = closeLb;
  document.getElementById("lbPrev").onclick = e => { e.stopPropagation(); move(-1); };
  document.getElementById("lbNext").onclick = e => { e.stopPropagation(); move(1); };
  lb.addEventListener("click", e => { if (e.target === lb || e.target.id === "lbStage") closeLb(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  });
  let sx = null;
  lb.addEventListener("touchstart", e => sx = e.touches[0].clientX, {passive:true});
  lb.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) move(dx < 0 ? 1 : -1); sx = null; });

  /* ---------- РЕДОВЕ С КАРТИНИ ---------- */
  function buildGrid(el, list, m){
    list.forEach((a, i) => {
      const b = document.createElement("button");
      b.className = "art"; b.dataset.index = i;
      b.style.setProperty("--ar", a.ar || 0.75);
      const who = m === "art" ? info(a).author : "";
      b.setAttribute("aria-label", who ? S.paintingBy(who) : (m === "art" ? S.painting(i+1) : (tr(a, "text") || S.photo(i+1))));
      b.innerHTML = `<img src="${a.thumb}" alt="" loading="lazy">`;
      b.querySelector("img").addEventListener("load", e => {
        if (!a.ar) { const im = e.target; b.style.setProperty("--ar", im.naturalWidth / im.naturalHeight); }
      });
      b.addEventListener("click", () => openLb(list, i, m));
      el.appendChild(b);
    });
  }

  const grid = document.getElementById("gallery");
  if (grid && window.GALLERY) {
    G = window.GALLERY; GT = tr(G, "title");
    const gh = document.getElementById("gallery-head");
    const gnote = tr(G, "note");
    if (gh) gh.innerHTML = `<h2 class="reveal">${GT}</h2><p class="reveal">${tr(G, "priceLabel")}:<b>${G.price}</b></p>${gnote ? `<p class="gh-note reveal">${gnote}</p>` : ""}`;
    const list = (G.artworks || []).map(a => Object.assign({}, a, {
      thumb: `images/${G.folder}/thumb/${a.file}`, full: `images/${G.folder}/full/${a.file}` }));
    if (list.length) buildGrid(grid, list, "art");
    else grid.innerHTML = `<div class="empty reveal"><span>${S.soonH}</span>${S.soon}</div>`;
  }

  /* ---------- СЛАЙДЪР СЪС СНИМКИ ОТ КЛУБА ---------- */
  const sl = document.getElementById("klub-slider");
  if (sl && window.KLUB_SNIMKI && KLUB_SNIMKI.length) {
    const photos = KLUB_SNIMKI.map(s => Object.assign({}, s, { full:`images/klub/${s.file}` }));
    sl.innerHTML = `
      <div class="slider-track" id="slTrack">
        ${photos.map((p,i) => { const txt = tr(p, "text") || ""; return `<button class="slide" data-i="${i}" aria-label="${esc(txt || S.photo(i+1))}">
          <img src="images/klub/thumb/${p.file}" alt="${esc(txt)}" loading="${i < 3 ? "eager" : "lazy"}">
          ${txt ? `<span>${esc(txt)}</span>` : ""}</button>`; }).join("")}
      </div>
      <button class="sl-btn sl-prev" aria-label="${S.prev}">‹</button>
      <button class="sl-btn sl-next" aria-label="${S.next}">›</button>
      <div class="sl-dots">${photos.map((_,i) => `<button aria-label="${S.photo(i+1)}" data-i="${i}"></button>`).join("")}</div>`;
    const track = sl.querySelector(".slider-track"), slides = [...sl.querySelectorAll(".slide")], dots = [...sl.querySelectorAll(".sl-dots button")];
    let active = 0, timer = null;
    const go = i => { active = (i + slides.length) % slides.length; const el = slides[active];
      track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.clientWidth) / 2, behavior:"smooth" }); };
    const sync = () => { const c = track.scrollLeft + track.clientWidth / 2; let best = 0, bd = 1e9;
      slides.forEach((el,i) => { const d = Math.abs(el.offsetLeft + el.clientWidth/2 - c); if (d < bd) { bd = d; best = i; } });
      active = best; dots.forEach((d,i) => d.classList.toggle("on", i === best)); slides.forEach((el,i) => el.classList.toggle("on", i === best)); };
    track.addEventListener("scroll", () => { clearTimeout(track._t); track._t = setTimeout(sync, 80); });
    sl.querySelector(".sl-prev").onclick = () => { go(active - 1); restart(); };
    sl.querySelector(".sl-next").onclick = () => { go(active + 1); restart(); };
    dots.forEach(d => d.onclick = () => { go(+d.dataset.i); restart(); });
    slides.forEach(el => el.onclick = () => { const i = +el.dataset.i; if (i !== active) { go(i); restart(); } else openLb(photos, i, "photo"); });
    const restart = () => { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => { if (!lb.classList.contains("open")) go(active + 1); }, 5000); };
    sl.addEventListener("mouseenter", () => clearInterval(timer));
    sl.addEventListener("mouseleave", restart);
    window.addEventListener("load", () => { go(0); sync(); });
    sync(); restart();
  }

  /* ---------- ПОЯВЯВАНЕ ПРИ СКРОЛ ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const delay = el.classList.contains("art") ? (Number(el.dataset.index) % 4) * 90 : 0;
      setTimeout(() => el.classList.add("visible"), delay);
      io.unobserve(el);
    });
  }, {threshold:.12, rootMargin:"0px 0px -30px 0px"});
  document.querySelectorAll(".art,.reveal").forEach(el => io.observe(el));
})();
