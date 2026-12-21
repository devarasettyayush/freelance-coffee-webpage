// Initialize each slider independently so the home and review sections
// do not share navigation or pagination controls.
document.querySelectorAll(".mySwiper").forEach((slider) => {
  new Swiper(slider, {
    slidesPerView: 1,
    loop: true,
    pagination: {
      el: slider.querySelector(".swiper-pagination"),
      clickable: true,
    },
    navigation: {
      nextEl: slider.querySelector(".swiper-button-next"),
      prevEl: slider.querySelector(".swiper-button-prev"),
    },
  });
});

// Mobile navigation
const body = document.body;
const navMenu = document.querySelector(".menu-content");
const navOpenBtn = document.querySelector(".navOpen-btn");
const navCloseBtn = document.querySelector(".navClose-btn");

function closeNavigation() {
  if (!navMenu) return;
  navMenu.classList.remove("open");
  if (navOpenBtn) navOpenBtn.setAttribute("aria-expanded", "false");
  body.style.overflowY = "";
}

if (navMenu && navOpenBtn) {
  navOpenBtn.setAttribute("aria-expanded", "false");
  navOpenBtn.addEventListener("click", () => {
    navMenu.classList.add("open");
    navOpenBtn.setAttribute("aria-expanded", "true");
    body.style.overflowY = "hidden";
  });
}

if (navMenu && navCloseBtn) {
  navCloseBtn.addEventListener("click", closeNavigation);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu?.classList.contains("open")) {
    closeNavigation();
    navOpenBtn?.focus();
  }
});

document.querySelectorAll(".menu-content .nav-link").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

// Header appearance, active section link and scroll-to-top visibility
const header = document.querySelector(".header");
const scrollUpBtn = document.querySelector(".scrollUp-btn");
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".menu-content a[href^='#']");

function updateOnScroll() {
  const scrollY = window.pageYOffset;

  if (header) header.classList.toggle("header-active", scrollY > 5);
  if (scrollUpBtn) {
    scrollUpBtn.classList.toggle("scrollUpBtn-active", scrollY > 250);
  }

  let currentSection = "";
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop - 120) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentSection}`;
    link.classList.toggle("active-navlink", isActive);
  });
}

window.addEventListener("scroll", updateOnScroll, { passive: true });
updateOnScroll();

// Scroll reveal animations (only when the library loaded successfully)
if (typeof ScrollReveal === "function") {
  const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 1000,
    delay: 150,
    reset: false,
  });

  sr.reveal(
    ".section-title, .section-subtitle, .section-description, .brand-image, .tesitmonial, .newsletter .logo-content, .newsletter-inputBox, .newsletter .media-icons, .footer-content, .footer-links",
    { interval: 100 }
  );
  sr.reveal(".about-imageContent, .menu-items", { origin: "left" });
  sr.reveal(".about-details, .time-table", { origin: "right" });
}
