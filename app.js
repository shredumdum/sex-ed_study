(function () {
  /* ── LEGACY SINGLE-PAGE HASH REDIRECTS (KEEPS OLD REDDIT LINKS WORKING!) ── */
  const isHome = location.pathname === "/" || location.pathname.endsWith("/index.html");
  if (isHome && location.hash) {
    const legacyMap = {
      "#s12": "self-discovery.html#intro",
      "#s12a": "self-discovery.html#intro",
      "#s12b": "self-discovery.html#step-6",
      "#s12c": "self-discovery.html#toys",
      "#s10": "body-health.html#variation",
      "#s11": "body-health.html#variation",
      "#s13": "body-health.html#puberty",
      "#s19": "body-health.html#gynaec",
      "#s20": "self-discovery.html#step-2",
      "#s21": "body-health.html#periods",
      "#s31": "body-health.html#periods",
      "#s26": "body-health.html#vaginismus",
      "#s34": "body-health.html#vaginismus",
      "#s35": "body-health.html#pcos",
      "#s16": "intimacy-safety.html#hymen",
      "#s17": "intimacy-safety.html#consent",
      "#s22": "intimacy-safety.html#stis",
      "#s23": "intimacy-safety.html#contraception",
      "#s24": "intimacy-safety.html#stis",
      "#s25": "intimacy-safety.html#porn",
      "#s27": "intimacy-safety.html#digital",
      "#s28": "intimacy-safety.html#consent",
      "#s29": "intimacy-safety.html#consent",
      "#s30": "intimacy-safety.html#digital",
      "#s38": "intimacy-safety.html#porn",
      "#s18": "family-marriage.html#guilt",
      "#s32": "family-marriage.html#arranged",
      "#s33": "family-marriage.html#coercion",
      "#s36": "family-marriage.html#joint",
      "#s37": "family-marriage.html#joint",
      "#s39": "family-marriage.html#guilt",
      "#s41": "family-marriage.html#autonomy",
      "#s14": "queer-identity.html#samesex",
      "#s15": "queer-identity.html#late",
      "#s40": "queer-identity.html#late",
      "#sources": "research.html#sources",
      "#acknowledgements": "research.html#acknowledgements"
    };
    const h = location.hash.toLowerCase();
    if (legacyMap[h]) {
      location.replace(legacyMap[h]);
      return;
    }
    if (/^#s[1-9]$/.test(h)) {
      location.replace("research.html#data");
      return;
    }
  }

  /* ── FULL-SITE TOPIC SEARCH INDEX ── */
  const TOPICS = [
    { title: "हिंदी / Hinglish 1-Page Pocket Guide", desc: "Shareable Hindi & Hinglish summary: normal skin, periods, PCOS, consent, i-Pill, MTP Act & helplines", url: "hindi-guide.html", tag: "हिंदी / Hinglish" },
    { title: "Wait… Did Everyone Google This at 2am? (Myths & Smiles)", desc: "Bleached underwear pH, pickle/achaar Bluetooth, Class 8 Chapter 9, asymmetrical breasts & toilet seat myth", url: "index.html#late-night-google", tag: "Quick Truths" },
    { title: "How to Masturbate (7-Step Elder-Sister Guide)", desc: "Lock door, mood, map, gentle motions, alternatives & cool-down", url: "self-discovery.html#intro", tag: "Self-Discovery" },
    { title: "Indian Vulva Watercolour Gallery (Dark Lips & Skin Tones)", desc: "Two-toned brown/plum inner lips, deeper melanin, longer petals, asymmetry & hair", url: "body-health.html#variation", tag: "Body" },
    { title: "Clitoral Size, Clitoromegaly & Gender Self-Doubt", desc: "Watercolour size spectrum, PCOS/androgens, comfort tips & honest author note", url: "body-health.html#clitoral-size", tag: "Body" },
    { title: "Lifelike Watercolour Anatomy Map (Vulva & Clitoris)", desc: "Where everything sits on real Indian skin, urethra vs vagina, clitoral hood", url: "self-discovery.html#step-3", tag: "Anatomy" },
    { title: "Start Like This — Looping Animated Touch Guide", desc: "16-second step-by-step animated walkthrough: warm up, circles, hold steady, breathe", url: "self-discovery.html#step-4", tag: "Animated" },
    { title: "Fingers Feel Weird? Pillow, Clothes & Shower", desc: "Totally normal alternatives for Indian homes", url: "self-discovery.html#step-5", tag: "Self-Discovery" },
    { title: "First Orgasm & What It Feels Like", desc: "Arousal curve, “need to pee” sensation, removing pressure", url: "self-discovery.html#step-6", tag: "Self-Discovery" },
    { title: "Sex Toys in India — How to Pick, Where to Buy & Store", desc: "Bullet, air-pulse, wand, MyMuse/Sangya/Leezu’s, medical silicone & discreet storage", url: "self-discovery.html#toys", tag: "Toys" },
    { title: "Breasts — Asymmetry, Watercolour Gallery, Bras & Self-Check", desc: "One bigger, darker areolas, bra sizing, 2-min lump check & normal myths", url: "body-health.html#breasts", tag: "Body" },
    { title: "Pubic Hair, Philips OneBlade, Shaving, Waxing & Bumps", desc: "Zero-rash trimming, Nd:YAG laser for brown skin, ingrowns & Bartholin’s cysts", url: "body-health.html#grooming", tag: "Body" },
    { title: "HPV Vaccine (Cervavac vs Gardasil) & Iron / Vit D / B12", desc: "Preventing cervical cancer in India + hidden deficiencies behind low energy", url: "body-health.html#hpv", tag: "Health" },
    { title: "Puberty & Growing Up in India Timeline (ICMR 2022)", desc: "Ages 9–17 milestones for girls & boys, 6–18 months earlier in India, uneven buds & normal timing", url: "body-health.html#puberty", tag: "Body" },
    { title: "Periods — Properly (4 Cycle Phases)", desc: "Cycle wheel, normal vs red-flag pain, cups & pads", url: "body-health.html#periods", tag: "Health" },
    { title: "Discharge, Odour, UTI & Hygiene Myths", desc: "White discharge, skip intimate washes, pee after sex", url: "body-health.html#hygiene", tag: "Health" },
    { title: "Skin Darkness, Pigmentation & Body Hair", desc: "Why darker intimate skin is normal healthy melanin", url: "body-health.html#variation", tag: "Body" },
    { title: "PCOS, Endometriosis & Fertility Pressure", desc: "1 in 5 Indian women, tests to ask for, red flags", url: "body-health.html#pcos", tag: "Health" },
    { title: "Your First Gynaecologist Visit (Exact Scripts)", desc: "Word-for-word replies if asked “Are you married?”", url: "body-health.html#gynaec", tag: "Health" },
    { title: "Pain, Vaginismus & Pelvic Floor Tension", desc: "Why pain isn’t normal & how to relax pelvic muscles", url: "body-health.html#vaginismus", tag: "Health" },
    { title: "Verified Indian Doctors, Labs & Helplines Directory", desc: "Proactive For Her, Gytree, pelvic-floor physio, iCall 9152987821, 181, 1930 & home STI labs", url: "body-health.html#care-directory", tag: "Care Directory" },
    { title: "Your First Time — Real Expectations & 4 Mistakes to Skip", desc: "5-min prep checklist, stopping halfway is okay, lube & common first-time traps", url: "sex-guide.html#first-time", tag: "First Time" },
    { title: "How His Body Works (Male Anatomy & Variation Gallery)", desc: "Uncircumcised vs circumcised, curves, darker skin, erections & going soft", url: "sex-guide.html#male-anatomy", tag: "Sex Guide" },
    { title: "Foreplay, Lube & How Real Sex Flows", desc: "15-30 min warm-up, external pleasure first, slow entry, orgasm gap & aftercare", url: "sex-guide.html#foreplay", tag: "Sex Guide" },
    { title: "Different Types of Sex & Beginner Positions (Visual Guide)", desc: "Missionary + pillow, woman on top, spooning, outercourse, oral & anal boundaries", url: "sex-guide.html#types", tag: "Sex Guide" },
    { title: "Awkward Real-Life Sex Stuff (Queefing, Nerves, 2 Mins)", desc: "Funny completely normal stuff nobody warns you about + quick Q&A", url: "sex-guide.html#awkward", tag: "Sex Guide" },
    { title: "Hymen Myths Debunked", desc: "Stretchy rim of tissue, not a virginity seal", url: "intimacy-safety.html#hymen", tag: "Intimacy" },
    { title: "Consent & Talking to a Partner", desc: "Enthusiastic yes, saying stop, guiding gently", url: "intimacy-safety.html#consent", tag: "Intimacy" },
    { title: "How to Use a Condom (4-Step Visual) & i-Pill in India", desc: "Tiny hat test, pinch tip, water-based lube, never flush & emergency pill facts", url: "intimacy-safety.html#contraception", tag: "Safe Sex" },
    { title: "2am Pregnancy Scare — Calm 4-Step Flowchart", desc: "Dry humping myth, i-Pill timing, ₹50 Prega News day 14 & India’s MTP Act rights", url: "intimacy-safety.html#pregnancy-scare", tag: "Panic Killer" },
    { title: "Indian WhatsApp Myths & “Blue Balls” Guilt-Trip", desc: "Wider hips, hair fall, raw papaya myth & why “blue balls” is manipulation", url: "intimacy-safety.html#myths", tag: "Myths" },
    { title: "STIs / STDs & Confidential Testing in India", desc: "Curable vs viral STIs, HPV vaccine, PEP, Dr Lal/1mg panels & pee after sex", url: "intimacy-safety.html#stis", tag: "Safe Sex" },
    { title: "Porn Literacy vs Real Bodies", desc: "Why mainstream porn is terrible sex education", url: "intimacy-safety.html#porn", tag: "Safety" },
    { title: "Grooming, Digital Safety & Sextortion", desc: "Practical privacy checklists & cybercrime helpline 1930", url: "intimacy-safety.html#digital", tag: "Safety" },
    { title: "Arranged Marriage & Sexual Compatibility", desc: "Questions to ask before saying yes & wedding-night pressure", url: "family-marriage.html#arranged", tag: "Family" },
    { title: "Joint Families & Finding Privacy", desc: "Practical boundaries in Indian households", url: "family-marriage.html#joint", tag: "Family" },
    { title: "Sexual Coercion in Marriage & Helplines", desc: "Naming coercion clearly + verified Indian helplines", url: "family-marriage.html#coercion", tag: "Support" },
    { title: "Religious Guilt, Faith & Shame", desc: "Separating spirituality from body shame", url: "family-marriage.html#guilt", tag: "Family" },
    { title: "Financial Independence & Sexual Autonomy", desc: "Why having your own money protects your choices", url: "family-marriage.html#autonomy", tag: "Autonomy" },
    { title: "Queer, Questioning & Late Bloomers", desc: "Figuring out attraction in your 20s/30s, ace/aro validity", url: "queer-identity.html#late", tag: "Queer" },
    { title: "Lesbian / Sapphic Sex & Safe Sex Between Women", desc: "Trimmed nails, hands, oral, tribbing, dental dams, shared toys & STI testing", url: "queer-identity.html#samesex", tag: "Queer" },
    { title: "The Research, NFHS-5 Data & Curriculum Gaps", desc: "253M adolescents, UNESCO vs India coverage, boys vs girls sources & self-exploration shame gap", url: "research.html#data", tag: "Research" },
    { title: "Dhat Syndrome & Psychological Costs of Silence", desc: "77.6% female body dissatisfaction, shame gap, male performance anxiety & Dhat myth busted", url: "research.html#costs", tag: "Research" },
    { title: "Was India Always Prudish? (Kama Sutra to Colonialism)", desc: "Khajuraho, Sangam poetry, Charaka Samhita & 19th-century Victorian norms", url: "research.html#history", tag: "History" },
    { title: "8-Point Policy Blueprint for Indian Schools (NEP 2020)", desc: "Class 1–2 safe touch, Class 5 puberty, co-ed classes, teacher protection & porn literacy", url: "research.html#policy", tag: "Policy" },
    { title: "Editorial Standards & Open Indian OB-GYN Clinical Review", desc: "Evidence sources (ICMR, NFHS-5, WHO, FOGSI) & inviting Indian doctors to fact-check for credit", url: "research.html#review-standards", tag: "Editorial" },
    { title: "Anonymous Contact Form (Stories, Questions & Corrections)", desc: "100% anonymous zero-login form for suggestions, Indian stories, or OB-GYN review offers", url: "research.html#feedback", tag: "Contact" },
    { title: "Credits, u/Formerly_Shredacc & Open Call for Stories", desc: "r/AskIndianWomen credits, u/Defiant_Weakness_241 & submitting stories or corrections", url: "research.html#acknowledgements", tag: "Credits" }
  ];

  /* ── SCROLL PROGRESS BAR ── */
  const progressBar = document.getElementById("progress");
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  /* ── MOBILE MENU DRAWER ── */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      const open = mobileNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "Close" : "Menu";
    });
  }

  /* ── DISCREET PRIVACY COVER (ESC OR BUTTON) ── */
  const hideBtn = document.getElementById("hideBtn");
  const returnBtn = document.getElementById("returnBtn");
  const privacyCover = document.getElementById("privacyCover");

  function showCover() {
    if (!privacyCover) return;
    closeSearch();
    privacyCover.classList.add("active");
    document.body.style.overflow = "hidden";
    if (returnBtn) returnBtn.focus();
  }

  function hideCover() {
    if (!privacyCover) return;
    privacyCover.classList.remove("active");
    document.body.style.overflow = "";
    if (hideBtn) hideBtn.focus();
  }

  if (hideBtn) hideBtn.addEventListener("click", showCover);
  if (returnBtn) returnBtn.addEventListener("click", hideCover);

  /* ── BLUR DIAGRAMS TOGGLE ── */
  const blurBtns = document.querySelectorAll("[data-blur-toggle]");
  blurBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const isBlurred = document.body.classList.toggle("diagrams-blurred");
      blurBtns.forEach(function (b) {
        b.textContent = isBlurred ? "Show diagrams" : "Blur diagrams for privacy";
      });
    });
  });

  /* ── TOPIC SEARCH MODAL ── */
  const searchBtn = document.getElementById("searchBtn");
  const searchBackdrop = document.getElementById("searchBackdrop");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const searchClose = document.getElementById("searchClose");

  function renderResults(query) {
    if (!searchResults) return;
    const q = (query || "").trim().toLowerCase();
    const matches = TOPICS.filter(function (t) {
      if (!q) return true;
      return (t.title + " " + t.desc + " " + t.tag).toLowerCase().includes(q);
    }).slice(0, 12);

    if (!matches.length) {
      searchResults.innerHTML = '<div style="padding:18px;color:#766682;font-size:14px;">No exact match—try words like “pcos”, “gynaec”, “hymen”, “lube”, “arranged”, or “pillow”.</div>';
      return;
    }

    searchResults.innerHTML = matches.map(function (item) {
      return (
        '<a class="search-hit" href="' + item.url + '">' +
          '<div><strong>' + item.title + '</strong><span>' + item.desc + '</span></div>' +
          '<span class="search-tag">' + item.tag + '</span>' +
        '</a>'
      );
    }).join("");
  }

  function openSearch() {
    if (!searchBackdrop) return;
    searchBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    renderResults(searchInput ? searchInput.value : "");
    if (searchResults) {
    searchResults.addEventListener("click", function (e) {
      if (e.target.closest(".search-hit")) {
        closeSearch();
      }
    });
  }
  if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
  }

  function closeSearch() {
    if (!searchBackdrop || !searchBackdrop.classList.contains("open")) return;
    searchBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (searchClose) searchClose.addEventListener("click", closeSearch);
  if (searchBackdrop) {
    searchBackdrop.addEventListener("click", function (e) {
      if (e.target === searchBackdrop) closeSearch();
    });
  }
  if (searchResults) {
    searchResults.addEventListener("click", function (e) {
      if (e.target.closest(".search-hit")) {
        closeSearch();
      }
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }

  /* ── KEYBOARD SHORTCUTS (ESC = HIDE SCREEN / CLOSE MODALS, / = SEARCH) ── */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (zoomBackdrop && zoomBackdrop.classList.contains("open")) {
        closeZoom();
      } else if (searchBackdrop && searchBackdrop.classList.contains("open")) {
        closeSearch();
      } else if (privacyCover && privacyCover.classList.contains("active")) {
        hideCover();
      } else {
        showCover();
      }
    } else if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && document.activeElement.tagName !== "INPUT")) {
      e.preventDefault();
      openSearch();
    }
  });

  /* ── 2AM NIGHT / DIM MODE TOGGLE (PERSISTED) ── */
  const headerActions = document.querySelector(".header-actions");
  let nightBtn = null;

  function applyTheme(theme) {
    if (theme === "night") {
      document.documentElement.setAttribute("data-theme", "night");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (nightBtn) {
      nightBtn.textContent = theme === "night" ? "Day" : "2am";
      nightBtn.setAttribute("aria-label", theme === "night" ? "Switch to warm day mode" : "Switch to 2am dim night mode");
      nightBtn.setAttribute("aria-pressed", String(theme === "night"));
    }
  }

  try {
    const savedTheme = localStorage.getItem("ybh_theme");
    if (savedTheme === "night") applyTheme("night");
  } catch (_) {}

  if (headerActions) {
    nightBtn = document.createElement("button");
    nightBtn.type = "button";
    nightBtn.className = "tool-btn";
    nightBtn.id = "nightBtn";
    const isNight = document.documentElement.getAttribute("data-theme") === "night";
    nightBtn.textContent = isNight ? "Day" : "2am";
    nightBtn.setAttribute("aria-label", isNight ? "Switch to warm day mode" : "Switch to 2am dim night mode");
    nightBtn.setAttribute("aria-pressed", String(isNight));
    nightBtn.addEventListener("click", function () {
      const next = document.documentElement.getAttribute("data-theme") === "night" ? "day" : "night";
      applyTheme(next);
      try { localStorage.setItem("ybh_theme", next); } catch (_) {}
    });
    headerActions.insertBefore(nightBtn, hideBtn || headerActions.firstChild);
  }

  /* ── TAP-TO-ZOOM LIGHTBOX FOR EVERY ANATOMY / EDUCATIONAL DIAGRAM ── */
  const zoomBackdrop = document.createElement("div");
  zoomBackdrop.className = "zoom-backdrop";
  zoomBackdrop.setAttribute("role", "dialog");
  zoomBackdrop.setAttribute("aria-modal", "true");
  zoomBackdrop.setAttribute("aria-label", "Enlarged visual guide");
  zoomBackdrop.innerHTML =
    '<div class="zoom-toolbar">' +
      '<p class="zoom-title" id="zoomTitle">Visual Guide</p>' +
      '<div class="zoom-controls">' +
        '<button type="button" class="zoom-btn active" data-scale="1">Fit</button>' +
        '<button type="button" class="zoom-btn" data-scale="16">1.6×</button>' +
        '<button type="button" class="zoom-btn" data-scale="22">2.2×</button>' +
        '<button type="button" class="zoom-btn" id="zoomClose">Close</button>' +
      '</div>' +
    '</div>' +
    '<div class="zoom-stage" id="zoomStage"><img id="zoomImg" src="" alt=""></div>';
  document.body.appendChild(zoomBackdrop);

  const zoomImg = document.getElementById("zoomImg");
  const zoomTitle = document.getElementById("zoomTitle");
  const zoomStage = document.getElementById("zoomStage");
  const zoomClose = document.getElementById("zoomClose");
  const scaleBtns = zoomBackdrop.querySelectorAll("[data-scale]");

  function setZoomScale(scale) {
    zoomStage.classList.remove("scale-16", "scale-22");
    if (scale === "16") zoomStage.classList.add("scale-16");
    if (scale === "22") zoomStage.classList.add("scale-22");
    scaleBtns.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-scale") === scale);
    });
  }

  function openZoom(imgEl) {
    if (document.body.classList.contains("diagrams-blurred")) return;
    zoomImg.src = imgEl.getAttribute("src") || "";
    zoomImg.alt = imgEl.getAttribute("alt") || "";
    const fig = imgEl.closest("figure");
    const cap = fig ? fig.querySelector("figcaption") : null;
    zoomTitle.textContent = cap ? cap.textContent.trim().slice(0, 88) : "Visual Guide";
    setZoomScale(window.innerWidth <= 640 ? "16" : "1");
    zoomBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    zoomClose.focus();
  }

  function closeZoom() {
    zoomBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  scaleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setZoomScale(btn.getAttribute("data-scale"));
    });
  });
  zoomClose.addEventListener("click", closeZoom);
  zoomBackdrop.addEventListener("click", function (e) {
    if (e.target === zoomBackdrop) closeZoom();
  });

  document.querySelectorAll(".diagram-figure").forEach(function (fig) {
    const img = fig.querySelector("img");
    if (!img) return;
    const cap = fig.querySelector("figcaption");
    const hint = document.createElement("span");
    hint.className = "zoom-hint";
    hint.textContent = "↗ Tap to zoom";
    if (cap) {
      cap.style.flexWrap = "wrap";
      cap.appendChild(hint);
    } else {
      fig.appendChild(hint);
    }

    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.addEventListener("click", function () { openZoom(img); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openZoom(img);
      }
    });
  });

  /* ── MOBILE FLOATING THUMB-ZONE BAR (ONE-THUMB HIDE + BACK TO TOP) ── */
  const thumbBar = document.createElement("div");
  thumbBar.className = "mobile-thumb-bar";
  thumbBar.setAttribute("aria-label", "Quick mobile actions");
  thumbBar.innerHTML =
    '<a class="thumb-pill top-pill" href="#top" aria-label="Back to top">↑</a>' +
    '<button type="button" class="thumb-pill" id="mobileHideBtn">Hide screen</button>';
  document.body.appendChild(thumbBar);

  const mobileHideBtn = document.getElementById("mobileHideBtn");
  if (mobileHideBtn) mobileHideBtn.addEventListener("click", showCover);
  const topPill = thumbBar.querySelector(".top-pill");
  if (topPill) {
    topPill.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ── OFFLINE PWA SERVICE WORKER REGISTRATION ── */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
})();
