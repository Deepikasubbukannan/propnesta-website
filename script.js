/* =====================================================
   PROPNESTA – EDITABLE SITE CONFIG
   Phone, address, social links and WhatsApp message are
   all controlled from this one block.
   ===================================================== */
const SITE_CONFIG = {
  phoneDisplay: "+91 93613 66969",        // shown on the website
  phoneDigits: "919361366969",            // country code + number, digits only (tel: and WhatsApp)
  address: "Tabs Complex, Contonment, Trichy – 620001.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Tabs Complex, Contonment, Trichy 620001"),
  // Official social profile URLs.
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61597290514655",
    instagram: "https://www.instagram.com/propnesta/",
    youtube: "https://www.youtube.com/@PropNesta"
  },
  whatsappMessage: "Hello Propnesta, I would like to know more about your plots.",
  // Set to false to hide a badge until it is verified for the project being shown.
  verifiedBadges: { dtcp: true, rera: true }
};

(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Apply config ---------- */
  $$("[data-phone]").forEach(e => (e.textContent = SITE_CONFIG.phoneDisplay));
  $$("[data-phone-link]").forEach(e => (e.href = "tel:+" + SITE_CONFIG.phoneDigits));
  $$("[data-address]").forEach(e => (e.textContent = SITE_CONFIG.address));
  $$("[data-maps-link]").forEach(e => (e.href = SITE_CONFIG.mapsUrl));
  $$("[data-wa-link]").forEach(e => {
    e.href = `https://wa.me/${SITE_CONFIG.phoneDigits}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
    e.target = "_blank"; e.rel = "noopener";
  });
  $$("[data-badge]").forEach(li => {
    if (!SITE_CONFIG.verifiedBadges[li.dataset.badge]) li.classList.add("hidden");
  });
  $$("[data-social]").forEach(a => {
    const url = SITE_CONFIG.social[a.dataset.social];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
    else { a.title = "Link coming soon"; a.addEventListener("click", e => e.preventDefault()); }
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Sticky header / back to top ---------- */
  const header = $("#header"), backTop = $("#backTop");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
    backTop.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Mobile nav ---------- */
  const burger = $("#hamburger"), nav = $("#mainNav");
  const closeNav = () => { nav.classList.remove("open"); burger.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  });
  $$(".main-nav a").forEach(a => a.addEventListener("click", e => {
    const dd = a.closest(".has-dropdown");
    if (window.innerWidth <= 960 && dd && a.classList.contains("nav-link")) {
      e.preventDefault(); dd.classList.toggle("open"); return;
    }
    closeNav();
  }));
  document.addEventListener("click", e => { if (!nav.contains(e.target) && !burger.contains(e.target)) closeNav(); });

  /* ---------- Active nav on scroll ---------- */
  const links = $$(".nav-link");
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((entries, o) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); o.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });

  /* ---------- Project cards toggle ---------- */
  const projectToggle = $("[data-toggle-projects]");
  const projectMore = $("#moreProjects");
  const projectToggleLabel = $("[data-project-toggle-label]", projectToggle);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const setProjectsExpanded = expanded => {
    projectToggle.setAttribute("aria-expanded", String(expanded));
    projectToggleLabel.textContent = expanded ? "View Less" : "View All Properties";
    if (expanded) {
      projectMore.removeAttribute("inert");
      projectMore.setAttribute("aria-hidden", "false");
      projectMore.classList.add("is-open");
      projectMore.style.maxHeight = reducedMotion ? "none" : projectMore.scrollHeight + "px";
    } else {
      projectMore.setAttribute("aria-hidden", "true");
      projectMore.setAttribute("inert", "");
      if (reducedMotion) {
        projectMore.classList.remove("is-open");
        projectMore.style.maxHeight = "0px";
      } else {
        projectMore.style.maxHeight = projectMore.getBoundingClientRect().height + "px";
        projectMore.getBoundingClientRect();
        requestAnimationFrame(() => {
          projectMore.classList.remove("is-open");
          projectMore.style.maxHeight = "0px";
        });
      }
    }
  };
  projectToggle.addEventListener("click", () => {
    setProjectsExpanded(projectToggle.getAttribute("aria-expanded") !== "true");
  });
  projectMore.addEventListener("transitionend", e => {
    if (e.target === projectMore && e.propertyName === "max-height" && projectMore.classList.contains("is-open")) {
      projectMore.style.maxHeight = "none";
    }
  });

  /* ---------- FAQ accordion ---------- */
  $$(".acc-item").forEach(item => {
    const btn = $(".acc-q", item), panel = $(".acc-a", item);
    btn.addEventListener("click", () => {
      const open = item.classList.contains("open");
      $$(".acc-item.open").forEach(o => {
        o.classList.remove("open"); $(".acc-a", o).style.maxHeight = null; $(".acc-q", o).setAttribute("aria-expanded", "false");
      });
      if (!open) { item.classList.add("open"); panel.style.maxHeight = panel.scrollHeight + "px"; btn.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ---------- Gallery lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("img", lb), items = $$(".g-item[data-src]");
  let cur = 0;
  const show = i => { cur = (i + items.length) % items.length; lbImg.src = items[cur].dataset.src; lbImg.alt = $("img", items[cur]).alt; };
  const openLb = i => { show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; };
  const closeLb = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  items.forEach((it, i) => it.addEventListener("click", () => openLb(i)));
  $(".lb-close", lb).addEventListener("click", closeLb);
  $(".lb-prev", lb).addEventListener("click", () => show(cur - 1));
  $(".lb-next", lb).addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });

  /* ---------- Enquiry modal ---------- */
  const modal = $("#enquiryModal"), form = $("#enquiryForm"), status = $("#formStatus");
  let lastFocus = null;
  const openModal = () => {
    lastFocus = document.activeElement; closeNav();
    modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    setTimeout(() => $("#eName").focus(), 60);
  };
  const closeModal = () => {
    modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = "";
    status.className = "form-status"; status.textContent = "";
    if (lastFocus) lastFocus.focus();
  };
  $$("[data-open-enquiry]").forEach(b => b.addEventListener("click", () => {
    const projectCard = b.closest(".project-card");
    $("#eProperty").value = projectCard ? $("h3", projectCard).textContent.trim() : "";
    openModal();
  }));
  $(".modal-close", modal).addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (modal.classList.contains("open")) closeModal(); else if (lb.classList.contains("open")) closeLb(); }
    if (lb.classList.contains("open")) { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); }
  });

  /* ---------- Enquiry form -> WhatsApp ---------- */
  const cleanMobile = v => v.replace(/[\s-]/g, "").replace(/^(\+?91|0)/, "");
  const rules = {
    name:     v => v.trim().length >= 2 || "Please enter your full name.",
    mobile:   v => /^[6-9]\d{9}$/.test(cleanMobile(v)) || "Enter a valid 10-digit mobile number.",
    location: v => v !== "" || "Please select a location.",
    interest: v => v !== "" || "Please select what you are interested in."
  };
  const validate = () => {
    let ok = true;
    Object.keys(rules).forEach(n => {
      const input = form.elements[n], field = input.closest(".field");
      const r = rules[n](input.value);
      field.classList.toggle("invalid", r !== true);
      $(".err", field).textContent = r !== true ? r : "";
      if (r !== true) ok = false;
    });
    return ok;
  };
  form.addEventListener("input", e => e.target.closest(".field")?.classList.remove("invalid"));
  form.addEventListener("change", e => e.target.closest(".field")?.classList.remove("invalid"));
  form.addEventListener("submit", e => {
    e.preventDefault();
    status.className = "form-status";
    if (!validate()) { status.className = "form-status fail"; status.textContent = "Please correct the highlighted fields."; return; }
    const d = Object.fromEntries(new FormData(form));
    const lines = [
      "*New Enquiry – Propnesta*",
      "Name: " + d.name.trim(),
      "Mobile: " + cleanMobile(d.mobile),
      d.property ? "Property: " + d.property : "",
      "Interested Location: " + d.location,
      "Interested In: " + d.interest,
      d.message.trim() ? "Message: " + d.message.trim() : ""
    ].filter(Boolean);
    const url = `https://wa.me/${SITE_CONFIG.phoneDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
    const w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url; // popup blocked (some mobile browsers)
    status.className = "form-status ok";
    status.textContent = "Opening WhatsApp… please review the message and press Send.";
    form.reset();
  });
})();
