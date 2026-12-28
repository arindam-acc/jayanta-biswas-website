(function () {
  "use strict";
  const S = window.SITE;
  const I = window.I18N;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  const waUrl = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const icon = (id) => `<svg class="ic" aria-hidden="true"><use href="#${id}"/></svg>`;
  const bnDigits = (s) => String(s).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

  let lang = "bn";
  try { lang = localStorage.getItem("jb-lang") || "bn"; } catch (e) { /* private mode */ }
  const t = (k) => I.ui[lang][k] ?? I.ui.bn[k] ?? k;
  const num = (n) => (lang === "bn" ? bnDigits(n) : String(n));
  const L = (o) => o[lang] ?? o.bn;

  const nav = $("#nav");
  const menuBtn = $(".menu-btn");

  /* ---------- Static translation ---------- */
  const original = new Map();
  $$("[data-i18n]").forEach((el) => original.set(el, el.innerHTML));
  $$("[data-i18n-alt]").forEach((el) => { el.dataset.bnAlt = el.getAttribute("alt"); });
  $$("[data-i18n-aria]").forEach((el) => { el.dataset.bnAria = el.getAttribute("aria-label"); });
  const bnTitle = document.title;

  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = lang === "en" && I.en[key] != null ? esc(I.en[key]) : original.get(el);
    });
    $$("[data-i18n-alt]").forEach((el) => el.setAttribute("alt", lang === "en" ? I.en[el.dataset.i18nAlt] : el.dataset.bnAlt));
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", lang === "en" ? I.en[el.dataset.i18nAria] : el.dataset.bnAria));
    document.title = lang === "en" ? "Jayanta Biswas | Health & Fitness Coach — Bardhaman" : bnTitle;
    $$(".lang-toggle button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$(".js-wa").forEach((a) => { a.href = waUrl(t(a.dataset.waMsg || "waHello")); });
    menuBtn.setAttribute("aria-label", nav.classList.contains("open") ? t("menuClose") : t("menuOpen"));
  }

  /* ---------- Dynamic sections ---------- */
  function renderServices() {
    $("#services-grid").innerHTML = S.services.map((s) => {
      const x = L(s);
      return `<article class="card reveal"><span class="card-ic">${icon(s.icon)}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></article>`;
    }).join("");
  }

  function renderSteps() {
    $("#steps").innerHTML = S.steps.map((s, i) => {
      const x = L(s);
      return `<li class="step reveal"><span class="step-n">${num(i + 1)}</span><span class="step-ic">${icon(s.icon)}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></li>`;
    }).join("");
    $("#programs").innerHTML = S.programs.map((p) => {
      const x = L(p);
      return `<article class="program reveal${p.featured ? " featured" : ""}"><span class="tag">${esc(L(p.tag))}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>
        <a class="link-arrow" href="#book">${esc(lang === "en" ? "Enquire" : "জানতে চাই")} ${icon("i-arrow")}</a></article>`;
    }).join("");
  }

  const VCAT = {
    bn: { story: "ক্লায়েন্টের কথা", session: "হেলথ সেশন", event: "অনুষ্ঠান" },
    en: { story: "Client story", session: "Health session", event: "Event" }
  };
  let vidFilter = "all";
  function renderVideos() {
    $("#video-grid").innerHTML = S.videos.map((v) => {
      const hidden = vidFilter !== "all" && v.cat !== vidFilter;
      const title = L(v);
      return `<a class="vid${hidden ? " is-hidden" : ""}" href="https://www.facebook.com/reel/${v.id}/" target="_blank" rel="noopener" aria-label="${esc(title)} — ${esc(t("watch"))}">
        <img src="assets/img/reels/${v.img}" alt="" loading="lazy" width="540" height="960">
        <span class="vid-play">${icon("i-play")}</span>
        <span class="vid-cap"><span class="vid-cat">${esc(VCAT[lang][v.cat])}</span>${esc(title)}</span>
      </a>`;
    }).join("");
  }

  function renderGallery() {
    $("#gallery").innerHTML = S.gallery.map((g, i) => `<button type="button" class="ph${g.wide ? " wide" : ""}" data-i="${i}">
        <img src="assets/img/${g.img}" alt="${esc(L(g))}" loading="lazy"><span>${esc(L(g))}</span></button>`).join("");
  }

  function renderCentres() {
    $("#centres").innerHTML = S.centres.map((c) => {
      const x = L(c);
      return `<div class="centre"><span class="centre-ic">${icon("i-pin")}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.a)}</p>
        <p class="small">${icon("i-clock")} ${esc(x.h)}</p><a class="link-arrow" href="${c.map}" target="_blank" rel="noopener">${esc(t("directions"))} ${icon("i-arrow")}</a></div></div>`;
    }).join("");
  }

  function fillSelect(sel, items, withPlaceholder) {
    const prev = sel.selectedIndex;
    sel.innerHTML = (withPlaceholder ? `<option value="">${esc(t("select"))}</option>` : "") +
      items.map((o, i) => `<option value="${i}">${esc(L(o))}</option>`).join("");
    if (prev > -1 && prev < sel.options.length) sel.selectedIndex = prev;
  }
  function renderSelects() {
    fillSelect($("#b-goal"), S.goals, true);
    fillSelect($("#b-centre"), S.centreOpts, false);
    fillSelect($("#b-time"), S.timeOpts, false);
  }

  function renderMarquee() {
    const items = I.ui[lang].marquee.map((w) => `<span class="marquee-item">${esc(w)} ${icon("i-spark")}</span>`).join("");
    $("#marquee").innerHTML = items + items;
  }

  function stagger() {
    [".card-grid", ".steps", ".programs", ".stats-grid"].forEach((sel) => {
      $$(sel + " > .reveal").forEach((el, i) => el.style.setProperty("--i", i % 6));
    });
  }

  function renderAll() {
    applyStatic();
    renderMarquee();
    renderServices(); renderSteps(); renderVideos(); renderGallery(); renderCentres(); renderSelects();
    if (lastBmi) showBmi(lastBmi.bmi, lastBmi.hM, lastBmi.kg);
    stagger();
    observeReveal();
    observeCounts();
  }

  /* ---------- Language ---------- */
  $$(".lang-toggle button").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem("jb-lang", lang); } catch (e) { /* ignore */ }
    renderAll();
  }));

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
    $("use", menuBtn).setAttribute("href", open ? "#i-close" : "#i-menu");
    document.body.classList.toggle("menu-open", open);
  }
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

  /* Header shadow + active link */
  const header = $(".site-header");
  const toTop = $("#to-top");
  const progress = $("#progress");
  toTop.hidden = false;
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty("--p", max > 0 ? (window.scrollY / max).toFixed(4) : 0);
    const show = window.scrollY > window.innerHeight * 0.8;
    toTop.classList.toggle("show", show);
    toTop.tabIndex = show ? 0 : -1;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    $(".brand").focus({ preventScroll: true });
  });
  const links = $$(".nav a");
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) secObs.observe(s); });

  /* ---------- Video filter ---------- */
  $("#vid-filter").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    vidFilter = b.dataset.f;
    $$("#vid-filter button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    renderVideos();
  });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  $("#gallery").addEventListener("click", (e) => {
    const b = e.target.closest(".ph"); if (!b) return;
    const g = S.gallery[+b.dataset.i];
    $("#lb-img").src = "assets/img/" + g.img;
    $("#lb-img").alt = L(g);
    $("#lb-cap").textContent = L(g);
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
  });
  $(".lb-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

  /* ---------- BMI ---------- */
  let unit = "ft";
  let lastBmi = null;
  $$(".unit-toggle button").forEach((b) => b.addEventListener("click", () => {
    unit = b.dataset.unit;
    $$(".unit-toggle button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("#h-ft").hidden = unit !== "ft";
    $("#h-cm").hidden = unit !== "cm";
  }));

  // Asia-Pacific / Indian consensus cut-offs
  function category(bmi) {
    if (bmi < 18.5) return { key: "catUnder", cls: "under" };
    if (bmi < 23) return { key: "catNormal", cls: "normal" };
    if (bmi < 25) return { key: "catOver", cls: "over" };
    return { key: "catObese", cls: "obese" };
  }

  function showBmi(bmi, hM, kg) {
    const cat = category(bmi);
    const min = 18.5 * hM * hM, max = 22.9 * hM * hM;
    $("#bmi-val").textContent = num(bmi.toFixed(1));
    const c = $("#bmi-cat"); c.textContent = t(cat.key); c.className = "bmi-cat " + cat.cls;
    const pos = Math.min(100, Math.max(0, ((bmi - 15) / 20) * 100));
    $("#needle").style.left = pos + "%";
    let diff;
    if (kg > max) diff = fill(t("diffLose"), { n: num(Math.round(kg - max)) });
    else if (kg < min) diff = fill(t("diffGain"), { n: num(Math.round(min - kg)) });
    else diff = t("diffOk");
    $("#bmi-ideal").innerHTML = fill(t("ideal"), { min: num(Math.round(min)), max: num(Math.round(max)) }) + " " + diff;
    $("#bmi-result").hidden = false;
  }

  $("#bmi-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#bmi-error");
    let cm;
    if (unit === "ft") cm = ((parseFloat($("#ft").value) || 0) * 12 + (parseFloat($("#inch").value) || 0)) * 2.54;
    else cm = parseFloat($("#cm").value);
    const kg = parseFloat($("#kg").value);
    if (!(cm >= 90 && cm <= 230) || !(kg >= 20 && kg <= 250)) {
      err.textContent = t("errBmi"); err.hidden = false; $("#bmi-result").hidden = true; return;
    }
    err.hidden = true;
    const hM = cm / 100;
    const bmi = kg / (hM * hM);
    lastBmi = { bmi, hM, kg };
    showBmi(bmi, hM, kg);
  });

  $("#bmi-book").addEventListener("click", () => {
    if (!lastBmi) return;
    const cat = category(lastBmi.bmi);
    const goalIdx = { under: 1, normal: 4, over: 0, obese: 0 }[cat.cls];
    $("#b-goal").value = String(goalIdx);
    const msg = $("#b-msg");
    const note = fill(t("bmiNote"), { bmi: lastBmi.bmi.toFixed(1), cat: t(cat.key) });
    if (!msg.value.includes("BMI")) msg.value = (note + " " + msg.value).trim();
  });

  /* ---------- Booking → WhatsApp ---------- */
  $("#book-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#book-error");
    const name = $("#b-name").value.trim();
    const phone = $("#b-phone").value.replace(/[^\d]/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const goal = $("#b-goal");
    const fail = (k, el) => { err.textContent = t(k); err.hidden = false; el.setAttribute("aria-invalid", "true"); el.focus(); };
    $$("#book-form [aria-invalid]").forEach((x) => x.removeAttribute("aria-invalid"));
    if (!name) return fail("errName", $("#b-name"));
    if (!/^\d{10}$/.test(phone)) return fail("errPhone", $("#b-phone"));
    if (goal.value === "") return fail("errGoal", goal);
    err.hidden = true;
    const opt = (sel) => sel.options[sel.selectedIndex].text;
    const note = $("#b-msg").value.trim();
    const text = fill(t("msg"), {
      name, phone, age: $("#b-age").value || t("dash"),
      goal: opt(goal), centre: opt($("#b-centre")), time: opt($("#b-time")),
      note: note ? t("noteLabel") + note : ""
    }).trim();
    window.open(waUrl(text), "_blank", "noopener");
  });

  /* ---------- Reveal on scroll ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revObs = reduce ? null : new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revObs.unobserve(en.target); } });
  }, { threshold: 0.12 });
  function observeReveal() {
    $$(".reveal:not(.in)").forEach((el) => { if (revObs) revObs.observe(el); else el.classList.add("in"); });
  }

  /* ---------- Count-up stats ---------- */
  function countUp(el) {
    const target = Number(el.dataset.count);
    if (reduce || !target) return;
    const t0 = performance.now(), dur = 1400;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      const v = Math.round(target * e).toLocaleString("en-IN");
      el.textContent = (lang === "bn" ? bnDigits(v) : v) + "+";
      if (k < 1) requestAnimationFrame(step);
      else el.innerHTML = lang === "en" && I.en[el.dataset.i18n] != null ? esc(I.en[el.dataset.i18n]) : original.get(el);
    };
    requestAnimationFrame(step);
  }
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting && !en.target.dataset.done) { en.target.dataset.done = "1"; countUp(en.target); countObs.unobserve(en.target); } });
  }, { threshold: 0.6 });
  function observeCounts() { $$(".js-count").forEach((el) => { if (!el.dataset.done) countObs.observe(el); }); }

  /* ---------- Card spotlight ---------- */
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  $("#year").textContent = new Date().getFullYear();
  renderAll();
})();
