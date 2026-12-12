(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- i18n ---------------- */
  const nodes = $$("[data-i18n]");
  nodes.forEach(n => { n.dataset.ar = n.innerHTML; });
  const TITLES = {
    ar: document.title,
    en: "ANYBILD GROUP — Here to Build the Future"
  };
  function setLang(lang) {
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    nodes.forEach(n => {
      const key = n.dataset.i18n;
      const val = lang === "en" ? window.I18N_EN[key] : n.dataset.ar;
      if (val != null) n.innerHTML = val;
    });
    document.title = TITLES[lang];
    try { localStorage.setItem("anybild-lang", lang); } catch (e) {}
    drawWaves();
  }
  const t = key => html.lang === "en" ? window.I18N_EN[key] : window.I18N_AR_EXTRA[key];
  $("#langToggle").addEventListener("click", () => setLang(html.lang === "ar" ? "en" : "ar"));
  let saved = null;
  try { saved = localStorage.getItem("anybild-lang"); } catch (e) {}
  const urlLang = new URLSearchParams(location.search).get("lang");
  if (urlLang === "en" || urlLang === "ar") saved = urlLang;
  if (saved === "en") setLang("en");

  /* ---------------- preloader ---------------- */
  const done = () => {
    $("#preloader").classList.add("is-done");
    document.body.classList.add("is-loaded");
  };
  window.addEventListener("load", () => setTimeout(done, reduceMotion ? 0 : 900));
  setTimeout(done, 3500); // safety

  /* ---------------- nav ---------------- */
  const nav = $("#nav");
  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false); document.body.style.overflow = "";
  }));

  let lastY = 0;
  const progress = $(".scroll-progress span");
  const toTop = $("#toTop");
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    nav.classList.toggle("is-hidden", y > 500 && y > lastY && !nav.classList.contains("is-open"));
    lastY = y;
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    toTop.classList.toggle("is-visible", y > innerHeight);
    parallax();
  };
  addEventListener("scroll", onScroll, { passive: true });

  // active link
  const sections = $$("#navLinks a").map(a => $(a.getAttribute("href"))).filter(Boolean);
  const linkObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        $$("#navLinks a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => linkObs.observe(s));
  // company sections count as "companies"
  const compObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) $$("#navLinks a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#companies")); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$(".company").forEach(s => compObs.observe(s));

  /* ---------------- hero slider ---------------- */
  const slides = $$(".hero__slide");
  const dots = $$("#heroDots button");
  let cur = 0, timer;
  const go = i => {
    slides[cur].classList.remove("is-active"); dots[cur].classList.remove("is-active");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("is-active");
    void dots[cur].offsetWidth; dots[cur].classList.add("is-active");
  };
  const auto = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => go(cur + 1), 6000); };
  dots.forEach((d, i) => d.addEventListener("click", () => { go(i); auto(); }));
  auto();

  /* ---------------- gold wave lines (brand cover pattern) ---------------- */
  function waves(svg, count, amp) {
    if (!svg) return;
    const w = svg.clientWidth || innerWidth, h = svg.clientHeight || innerHeight;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    let d = "";
    for (let i = 0; i < count; i++) {
      const y0 = (h / count) * i;
      const p = i / count;
      let path = `M -20 ${y0}`;
      const steps = 6;
      for (let s = 1; s <= steps; s++) {
        const x = (w + 40) * s / steps - 20;
        const y = y0 + Math.sin(s * 1.1 + p * 4) * amp * (0.4 + p);
        const cx = x - (w / steps) / 2;
        const cy = y0 + Math.cos(s * 1.3 + p * 5) * amp;
        path += ` Q ${cx} ${cy} ${x} ${y}`;
      }
      d += `<path d="${path}"/>`;
    }
    svg.innerHTML = d;
  }
  function drawWaves() { waves($("#heroWaves"), 46, 60); waves($("#footerWaves"), 28, 30); }
  drawWaves();
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(drawWaves, 200); });

  /* ---------------- reveal on scroll ---------------- */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains("reveal")) : [];
      const idx = Math.max(0, sibs.indexOf(el));
      el.style.transitionDelay = `${Math.min(idx, 6) * 90}ms`;
      el.classList.add("is-visible");
      revealObs.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => revealObs.observe(el));

  /* ---------------- counters ---------------- */
  const fmt = (v, dec) => dec ? v.toFixed(dec) : Math.round(v).toString();
  const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; countObs.unobserve(el);
      const to = parseFloat(el.dataset.to), from = parseFloat(el.dataset.from || 0), dec = +(el.dataset.dec || 0);
      if (reduceMotion) { el.textContent = fmt(to, dec); return; }
      const dur = 2000, t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(from + (to - from) * eased, dec);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$(".counter").forEach(el => countObs.observe(el));

  /* ---------------- parallax ---------------- */
  const pxEls = $$("[data-parallax]");
  function parallax() {
    if (reduceMotion) return;
    const vh = innerHeight;
    pxEls.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${p * -70}px, 0)`;
    });
  }
  parallax();

  /* ---------------- cursor glow, tilt, magnetic ---------------- */
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine && !reduceMotion) {
    const glow = $(".cursor-glow");
    addEventListener("pointermove", e => { glow.style.transform = `translate(${e.clientX - 240}px, ${e.clientY - 240}px)`; }, { passive: true });
    glow.style.left = glow.style.top = "0";

    $$(".tilt").forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
    $$(".magnetic").forEach(b => {
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }

  /* ---------------- clients marquee ---------------- */
  const track = $("#clientsTrack");
  if (track) {
    const items = [];
    for (let i = 1; i <= 20; i++) items.push(`<div><img src="assets/img/logos/client-${String(i).padStart(2, "0")}.png" alt="" loading="lazy" /></div>`);
    track.innerHTML = items.join("") + items.join("");
  }

  /* ---------------- contact form (opens the visitor's email app) ---------------- */
  const form = $("#contactForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const err = $("#formError");
    const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
    [form.name, form.email, form.message].forEach(f => f.removeAttribute("aria-invalid"));
    let problem = null, field = null;
    if (!name) { problem = "form.err.name"; field = form.name; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { problem = "form.err.email"; field = form.email; }
    else if (!msg) { problem = "form.err.msg"; field = form.message; }
    if (problem) {
      err.textContent = t(problem); err.hidden = false;
      field.setAttribute("aria-invalid", "true"); field.focus();
      return;
    }
    err.hidden = true;
    const topic = form.topic.options[form.topic.selectedIndex].text;
    const body = `${msg}\n\n— ${name}\n${email}`;
    location.href = `mailto:info@anybild.com?subject=${encodeURIComponent("[ANYBILD] " + topic)}&body=${encodeURIComponent(body)}`;
  });

  $("#year").textContent = new Date().getFullYear();
  onScroll();
})();
