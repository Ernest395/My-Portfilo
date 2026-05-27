/* =============================================
   ERNEST PORTFOLIO — COMPLETE FIXED SCRIPT
============================================= */


/* =============================================
   LOAD HTML SECTIONS
============================================= */

async function loadHTML(id, file) {
  try {

    const response = await fetch(file);

    if (!response.ok) {
      throw new Error(`Failed to fetch ${file}`);
    }

    const data = await response.text();

    const element = document.getElementById(id);

    if (element) {
      element.innerHTML = data;
    }

  } catch (error) {
    console.error("Fetch Error:", error);
  }
}


/* =============================================
   TYPING ANIMATION
============================================= */

const roles = [
  "Full-Stack Developer",
  "Frontend Engineer",
  "Backend Developer",
  "CS Student",
  "Freelancer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {

  const typedEl = document.getElementById("typed-text");

  if (!typedEl) return;

  const current = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedEl.textContent = current.slice(0, charIndex);

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {

    speed = 1800;
    isDeleting = true;

  } else if (isDeleting && charIndex === 0) {

    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 300;
  }

  setTimeout(typeLoop, speed);
}


/* =============================================
   NAVBAR + ACTIVE LINKS + BACK TO TOP
============================================= */

function onScroll() {

  const navbar = document.getElementById("navbar");
  const backTop = document.getElementById("back-top");

  if (navbar) {

    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  if (backTop) {

    if (window.scrollY > 400) {
      backTop.classList.add("show");
    } else {
      backTop.classList.remove("show");
    }
  }

  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("section[id]");

  let current = "";

  sections.forEach(sec => {

    const sectionTop = sec.offsetTop - 100;

    if (window.scrollY >= sectionTop) {
      current = sec.getAttribute("id");
    }
  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

  animateSkillBars();
  animateFadeUps();
  animateStats();
}

window.addEventListener("scroll", onScroll, {
  passive: true
});


/* =============================================
   HAMBURGER MENU
============================================= */

function setupHamburger() {

  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  });

  mobileMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      hamburger.classList.remove("open");
      mobileMenu.classList.remove("open");
    });
  });
}


/* =============================================
   SKILL BAR ANIMATION
============================================= */

let skillsAnimated = false;

function animateSkillBars() {

  if (skillsAnimated) return;

  const skillsSection = document.getElementById("skills");

  if (!skillsSection) return;

  const rect = skillsSection.getBoundingClientRect();

  if (rect.top < window.innerHeight - 100) {

    document.querySelectorAll(".skill-fill").forEach(bar => {
      bar.classList.add("animated");
    });

    skillsAnimated = true;
  }
}


/* =============================================
   FADE UP ANIMATION
============================================= */

function animateFadeUps() {

  document.querySelectorAll(".fade-up").forEach(el => {

    const rect = el.getBoundingClientRect();

    if (rect.top < window.innerHeight - 60) {
      el.classList.add("visible");
    }
  });
}

function setupFadeUps() {

  const targets = document.querySelectorAll(
    ".skill-card, .project-card, .timeline-card, .stat, .tech-tags span"
  );

  targets.forEach((el, i) => {

    el.classList.add("fade-up");

    el.style.transitionDelay = `${(i % 4) * 80}ms`;
  });

  animateFadeUps();
}


/* =============================================
   CONTACT FORM
============================================= */

function setupContactForm() {

  const contactForm =
    document.getElementById("contact-form");

  const formSuccess =
    document.getElementById("form-success");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const btn =
      contactForm.querySelector("button[type='submit']");

    if (!btn) return;

    const originalHTML = btn.innerHTML;

    btn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Sending...';

    btn.disabled = true;

    setTimeout(() => {

      btn.innerHTML = originalHTML;

      btn.disabled = false;

      contactForm.reset();

      if (formSuccess) {

        formSuccess.classList.add("show");

        setTimeout(() => {

          formSuccess.classList.remove("show");

        }, 5000);
      }

    }, 1500);
  });
}


/* =============================================
   SMOOTH SCROLL
============================================= */

function setupSmoothScroll() {

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

      const href = this.getAttribute("href");

      if (!href || href === "#") return;

      const target = document.querySelector(href);

      if (target) {

        e.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
}


/* =============================================
   CURSOR GLOW
============================================= */

function setupCursorGlow() {

  if (!window.matchMedia("(pointer: fine)").matches) return;

  const glow = document.createElement("div");

  glow.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(0,180,255,0.055) 0%,
      transparent 70%
    );
    transform: translate(-50%, -50%);
    transition: left 0.12s ease, top 0.12s ease;
    left: -999px;
    top: -999px;
  `;

  document.body.appendChild(glow);

  document.addEventListener("mousemove", e => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
  });
}


/* =============================================
   PROJECT CARD TILT
============================================= */

function setupProjectTilt() {

  if (!window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", e => {

      const rect = card.getBoundingClientRect();

      const x =
        (e.clientX - rect.left) / rect.width - 0.5;

      const y =
        (e.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `perspective(800px)
         rotateY(${x * 6}deg)
         rotateX(${-y * 4}deg)
         translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}


/* =============================================
   STATS COUNT-UP
============================================= */

function countUp(el, target, duration = 1400) {

  const suffix =
    el.textContent.replace(/[0-9]/g, "");

  let start = null;

  const step = ts => {

    if (!start) start = ts;

    const progress =
      Math.min((ts - start) / duration, 1);

    const eased =
      1 - Math.pow(1 - progress, 3);

    el.textContent =
      Math.floor(eased * target) + suffix;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}

let statsAnimated = false;

function animateStats() {

  if (statsAnimated) return;

  const about = document.getElementById("about");

  if (!about) return;

  if (
    about.getBoundingClientRect().top <
    window.innerHeight - 100
  ) {

    document.querySelectorAll(".stat-num").forEach(el => {

      const num = parseInt(el.textContent);

      if (!isNaN(num)) {
        countUp(el, num);
      }
    });

    statsAnimated = true;
  }
}


/* =============================================
   HERO ENTRANCE
============================================= */

function setupHeroEntrance() {

  const heroEls = document.querySelectorAll(
    ".hero-eyebrow, .hero-name, .hero-role, .hero-intro, .hero-actions, .hero-socials, .hero-image-wrap"
  );

  heroEls.forEach((el, i) => {

    el.style.opacity = "0";

    el.style.transform = "translateY(24px)";

    el.style.transition =
      `opacity 0.7s ease ${i * 100}ms,
       transform 0.7s ease ${i * 100}ms`;

    requestAnimationFrame(() => {

      setTimeout(() => {

        el.style.opacity = "1";

        el.style.transform = "translateY(0)";

      }, 80 + i * 100);
    });
  });
}


/* =============================================
   DOM LOADED
============================================= */

window.addEventListener("DOMContentLoaded", async () => {

  /* LOAD HTML FILES */

  await loadHTML("navbar-container", "navbar.html");

  await loadHTML("hero", "hero.html");

  await loadHTML("about", "about.html");

  await loadHTML("skills", "skills.html");

  await loadHTML("projects", "projects.html");

  await loadHTML("experience", "experience.html");

  await loadHTML("contact", "contact.html");

  await loadHTML("footer", "footer.html");


  /* INITIALIZE FEATURES */

  setupHamburger();

  setupFadeUps();

  setupSmoothScroll();

  setupCursorGlow();

  setupProjectTilt();

  setupContactForm();

  setupHeroEntrance();

  typeLoop();

  onScroll();


  /* FOOTER YEAR */

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});