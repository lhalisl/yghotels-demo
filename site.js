const phoneDisplay = "+966 55 507 9425";
const phoneHref = "+966555079425";
const whatsapp = "966561233535";
let refreshAvailabilityResult = null;

const iconPhone = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"/></svg>`;
const iconMessage = `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/></svg>`;

const navItems = [
  ["home", "index.html", "Home", "الرئيسية"],
  ["hotels", "hotels.html", "Hotels", "الفنادق"],
  ["catering", "catering.html", "Catering", "الإعاشة"],
  ["about", "about.html", "About", "من نحن"],
  ["contact", "contact.html", "Contact", "اتصل بنا"]
];

function localized(en, ar, tag = "span") {
  return `<${tag} data-en="${en}" data-ar="${ar}">${en}</${tag}>`;
}

function renderChrome() {
  const active = document.body.dataset.page;
  const header = document.querySelector("#site-header");
  header.className = "site-header";
  header.innerHTML = `<div class="container nav-wrap">
    <a class="brand-logo" href="index.html" aria-label="YG Hotels home"><img class="brand-emblem" src="assets/images/yg-hotels-logo.png" alt="YG Hotels" width="456" height="420"><span class="brand-lockup" aria-hidden="true"><strong>YG HOTELS</strong><small>HOTEL · CATERING · VIP TRANSFER · VISA</small></span></a>
    <nav class="main-nav" id="main-nav" aria-label="Primary navigation"><ul>${navItems.map(([key, href, en, ar]) => `<li><a href="${href}" ${key === active ? 'class="active" aria-current="page"' : ""} data-en="${en}" data-ar="${ar}">${en}</a></li>`).join("")}</ul></nav>
    <div class="nav-actions"><button class="language-toggle" type="button" aria-label="Change language">العربية</button><a class="header-enquire button" href="contact.html" data-en="Enquire" data-ar="استفسر">Enquire</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu"><span></span></button></div>
  </div>`;

  document.querySelector("#site-footer").className = "site-footer";
  document.querySelector("#site-footer").innerHTML = `<div class="container"><div class="footer-top">
    <div class="footer-brand"><a href="index.html"><img src="assets/images/yg-hotels-logo.png" alt="YG Hotels" width="456" height="420"></a><p data-en="Hotels, catering, VIP transfer and travel support — thoughtfully coordinated in Makkah." data-ar="فنادق وإعاشة ونقل خاص ودعم للسفر — بتنسيق مدروس في مكة.">Hotels, catering, VIP transfer and travel support — thoughtfully coordinated in Makkah.</p></div>
    <div class="footer-column"><h3 data-en="Explore" data-ar="استكشف">Explore</h3>${navItems.slice(1,4).map(([,href,en,ar]) => `<a href="${href}" data-en="${en}" data-ar="${ar}">${en}</a>`).join("")}</div>
    <div class="footer-column"><h3 data-en="Contact" data-ar="تواصل">Contact</h3><a href="tel:${phoneHref}">${phoneDisplay}</a><a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:rezervation@yghotels.com">rezervation@yghotels.com</a></div>
    <div class="footer-column"><h3 data-en="Find us" data-ar="موقعنا">Find us</h3><address>Al Hijrah 2968, Batha Kureys<br>Makkah 24241, Saudi Arabia</address><a href="contact.html" data-en="View map →" data-ar="عرض الخريطة ←">View map →</a></div>
  </div><div class="footer-bottom"><span>© <span id="year"></span> YG Hotels. <span data-en="All rights reserved." data-ar="جميع الحقوق محفوظة.">All rights reserved.</span></span><span data-en="Catering · VIP Transfer · Visa Support" data-ar="الإعاشة · النقل الخاص · دعم التأشيرات">Catering · VIP Transfer · Visa Support</span></div></div>`;
  document.querySelector("#mobile-contact").className = "mobile-contact";
  document.querySelector("#mobile-contact").innerHTML = `<a href="https://wa.me/${whatsapp}" target="_blank" rel="noopener">${iconMessage}<span>WhatsApp</span></a><a href="tel:${phoneHref}">${iconPhone}<span data-en="Call" data-ar="اتصل">Call</span></a>`;
  document.querySelector("#year").textContent = new Date().getFullYear();
}

function setLanguage(lang) {
  const ar = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = ar ? "rtl" : "ltr";
  document.querySelectorAll("[data-en]").forEach(el => { el.textContent = el.dataset[lang]; });
  document.querySelectorAll("[data-en-placeholder]").forEach(el => { el.placeholder = ar ? el.dataset.arPlaceholder : el.dataset.enPlaceholder; });
  document.querySelector(".language-toggle").textContent = ar ? "English" : "العربية";
  document.title = document.title.replace(ar ? "Our Hotels" : "فنادقنا", ar ? "فنادقنا" : "Our Hotels");
  if (refreshAvailabilityResult) refreshAvailabilityResult();
  localStorage.setItem("yg-language", lang);
}

function setupHeader() {
  const header = document.querySelector(".site-header");
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const syncHeader = () => header.classList.toggle("is-sticky", scrollY > 50);
  syncHeader();
  addEventListener("scroll", syncHeader, { passive: true });
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    menu.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    nav.classList.toggle("open", !open);
    header.classList.toggle("is-sticky", !open || scrollY > 50);
  });
}

function setupReveal() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function setupAvailability() {
  const form = document.querySelector("#availability-form");
  if (!form) return;
  const arrival = form.elements.arrival;
  const departure = form.elements.departure;
  const result = document.querySelector("#availability-result");
  let resultState = null;
  const today = new Date();
  const isoToday = today.toISOString().split("T")[0];
  arrival.min = isoToday;
  departure.min = isoToday;

  const resultMarkup = (message, actions = "") => `<div class="availability-result-content">
    <p class="availability-result-copy"><span class="availability-status-mark" aria-hidden="true"></span><span>${message}</span></p>
    ${actions}
  </div>`;

  const revealResult = () => {
    form.classList.add("has-result");
    form.closest(".home-hero")?.classList.add("has-availability-result");
  };

  const renderResult = () => {
    if (!resultState) return;
    const ar = document.documentElement.lang === "ar";

    if (resultState.type === "validation") {
      const messages = {
        arrival: ar ? "يرجى اختيار تاريخ الوصول." : "Please choose an arrival date.",
        departure: ar ? "يرجى اختيار تاريخ المغادرة." : "Please choose a departure date.",
        sequence: ar ? "يرجى اختيار تاريخ مغادرة بعد تاريخ الوصول." : "Please choose a departure date after your arrival."
      };
      const message = messages[resultState.reason];
      result.innerHTML = resultMarkup(message);
      result.className = "availability-result show error";
      revealResult();
      return;
    }

    const roomName = ar ? resultState.roomAr : resultState.roomEn;
    const whatsappText = resultState.type === "unavailable"
      ? (ar
        ? `مرحباً، الغرفة ${roomName} غير متوفرة خلال جزء من الفترة من ${resultState.arrival} إلى ${resultState.departure}. أرجو اقتراح بديل.`
        : `Hello, the ${roomName} is unavailable for part of ${resultState.arrival} to ${resultState.departure}. Please suggest an alternative.`)
      : (ar
        ? `مرحباً، أود تأكيد توفر الغرفة ${roomName} من ${resultState.arrival} إلى ${resultState.departure}.`
        : `Hello, I would like to confirm ${roomName} availability from ${resultState.arrival} to ${resultState.departure}.`);
    const message = resultState.type === "unavailable"
      ? (ar ? "هذه الغرفة غير متوفرة خلال جزء من التواريخ المختارة. اسألنا عن البدائل." : "This room is unavailable for part of your dates. Ask us about alternatives.")
      : (ar ? "متوفرة في التواريخ التي اخترتها. أكّد التفاصيل مع فريقنا." : "Available for your selected dates. Confirm the details with our team.");
    const actions = `<div class="availability-result-actions">
      <a class="button button-primary" href="https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}" target="_blank" rel="noopener">${ar ? "تأكيد عبر واتساب" : "Confirm on WhatsApp"}</a>
      <a class="button button-outline" href="tel:${phoneHref}">${ar ? "اتصل بفريقنا" : "Call our team"}</a>
    </div>`;
    result.innerHTML = resultMarkup(message, actions);
    result.className = `availability-result show ${resultState.type}`;
    revealResult();
  };

  refreshAvailabilityResult = renderResult;

  arrival.addEventListener("change", () => {
    arrival.removeAttribute("aria-invalid");
    arrival.removeAttribute("aria-describedby");
    departure.min = arrival.value;
    if (!departure.value || departure.value <= arrival.value) {
      const next = new Date(`${arrival.value}T12:00:00`); next.setDate(next.getDate() + 1);
      departure.value = next.toISOString().split("T")[0];
    }
    departure.removeAttribute("aria-invalid");
    departure.removeAttribute("aria-describedby");
  });
  departure.addEventListener("change", () => {
    departure.removeAttribute("aria-invalid");
    departure.removeAttribute("aria-describedby");
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!arrival.value) {
      resultState = { type: "validation", reason: "arrival" };
      arrival.setAttribute("aria-invalid", "true");
      arrival.setAttribute("aria-describedby", "availability-result");
      renderResult();
      arrival.focus();
      return;
    }
    if (!departure.value) {
      resultState = { type: "validation", reason: "departure" };
      departure.setAttribute("aria-invalid", "true");
      departure.setAttribute("aria-describedby", "availability-result");
      renderResult();
      departure.focus();
      return;
    }
    if (departure.value <= arrival.value) {
      resultState = { type: "validation", reason: "sequence" };
      departure.setAttribute("aria-invalid", "true");
      departure.setAttribute("aria-describedby", "availability-result");
      renderResult();
      departure.focus();
      return;
    }

    departure.removeAttribute("aria-invalid");
    departure.removeAttribute("aria-describedby");
    const roomSelect = form.elements.room;
    const room = roomSelect.value;
    const unavailableStart = "2026-07-25";
    const unavailableEnd = "2026-08-02";
    const overlaps = room === "triple" && arrival.value < unavailableEnd && departure.value > unavailableStart;
    const selectedOption = roomSelect.selectedOptions[0];
    resultState = {
      type: overlaps ? "unavailable" : "available",
      arrival: arrival.value,
      departure: departure.value,
      roomEn: selectedOption.dataset.en,
      roomAr: selectedOption.dataset.ar
    };
    renderResult();
    form.dispatchEvent(new CustomEvent("availability:checked", { bubbles: true }));
  });
}

function setupHomeHero() {
  if (document.body.dataset.page !== "home") return;
  const hero = document.querySelector(".home-hero");
  const media = hero?.querySelector(".hero-media");
  const trigger = document.querySelector("[data-availability-trigger]");
  const form = document.querySelector("#availability-form");
  const contactBar = document.querySelector("#mobile-contact");
  if (!hero || !media || !trigger || !form || !contactBar) return;

  const handleImageReady = () => hero.classList.add("image-ready");
  const handleImageError = () => hero.classList.add("image-unavailable");
  if (media.complete) {
    media.naturalWidth ? handleImageReady() : handleImageError();
  } else {
    media.addEventListener("load", handleImageReady, { once: true });
    media.addEventListener("error", handleImageError, { once: true });
  }

  trigger.addEventListener("click", event => {
    event.preventDefault();
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
    const formRect = form.getBoundingClientRect();
    const formIsVisible = formRect.top >= headerHeight && formRect.bottom <= innerHeight;
    if (!formIsVisible) form.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    setTimeout(() => form.elements.arrival.focus({ preventScroll: true }), reducedMotion || formIsVisible ? 0 : 500);
  });

  let hasCheckedAvailability = false;
  let scrollFrame = 0;
  const syncContactBar = () => {
    scrollFrame = 0;
    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
    const hasPassedForm = form.getBoundingClientRect().bottom <= headerHeight;
    contactBar.classList.toggle("is-visible", hasCheckedAvailability || hasPassedForm);
  };
  const requestContactSync = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(syncContactBar);
  };
  form.addEventListener("availability:checked", () => {
    hasCheckedAvailability = true;
    syncContactBar();
  });
  addEventListener("scroll", requestContactSync, { passive: true });
  addEventListener("resize", requestContactSync);
  syncContactBar();
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const requestedInterest = new URLSearchParams(location.search).get("interest");
  const requestedOption = requestedInterest
    ? [...form.elements.interest.options].find(option => option.dataset.interest === requestedInterest)
    : null;
  if (requestedOption) requestedOption.selected = true;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const lang = document.documentElement.lang;
    const message = lang === "ar"
      ? `مرحباً YG Hotels،\nالاسم: ${data.get("name")}\nالبريد: ${data.get("email")}\nالهاتف: ${data.get("phone")}\nالخدمة: ${data.get("interest")}\n\n${data.get("message")}`
      : `Hello YG Hotels,\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nInterest: ${data.get("interest")}\n\n${data.get("message")}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}

function setupLightbox() {
  const dialog = document.querySelector("#lightbox");
  if (!dialog) return;
  const image = dialog.querySelector("img");
  document.querySelectorAll("[data-lightbox]").forEach(button => button.addEventListener("click", () => {
    image.src = button.dataset.lightbox;
    image.alt = button.querySelector("img").alt;
    dialog.showModal();
  }));
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
}

renderChrome();
setupHeader();
setLanguage(localStorage.getItem("yg-language") === "ar" ? "ar" : "en");
document.querySelector(".language-toggle").addEventListener("click", () => setLanguage(document.documentElement.lang === "en" ? "ar" : "en"));
setupReveal();
setupAvailability();
setupHomeHero();
setupContactForm();
setupLightbox();
