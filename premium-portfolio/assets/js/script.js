const loader = document.querySelector("#page-loader");
window.addEventListener("load", () => window.setTimeout(() => loader?.classList.add("loaded"), 350));
window.setTimeout(() => loader?.classList.add("loaded"), 1200);

const header = document.querySelector("#header");
const progress = document.querySelector("#scroll-progress");
window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 24);
  if (progress) {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${height > 0 ? (window.scrollY / height) * 100 : 0}%`;
  }
}, { passive: true });

const navToggle = document.querySelector("#nav-toggle");
const navMenu = document.querySelector("#nav-menu");
const mobileNavigation = window.matchMedia("(max-width: 768px)");
navMenu?.setAttribute("aria-hidden", String(mobileNavigation.matches));

function closeNavigation() {
  navMenu?.classList.remove("open");
  navMenu?.setAttribute("aria-hidden", String(mobileNavigation.matches));
  navToggle?.setAttribute("aria-expanded", "false");
  navToggle?.setAttribute("aria-label", "Open navigation");
  if (navToggle) navToggle.innerHTML = '<i class="bi bi-list"></i>';
}

if (typeof mobileNavigation.addEventListener === "function") {
  mobileNavigation.addEventListener("change", closeNavigation);
} else {
  mobileNavigation.addListener(closeNavigation);
}

navToggle?.addEventListener("click", () => {
  if (!navMenu) return;
  const open = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navMenu.setAttribute("aria-hidden", String(!open));
  navToggle.innerHTML = open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
});
navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu?.classList.contains("open")) {
    closeNavigation();
    navToggle?.focus();
  }
});

const activePage = document.body.dataset.page;
navMenu?.querySelectorAll("a[data-page]").forEach((link) => {
  const active = link.dataset.page === activePage;
  link.classList.toggle("active", active);
  if (active) link.setAttribute("aria-current", "page");
  else link.removeAttribute("aria-current");
});

const revealTargets = document.querySelectorAll(
  ".section-heading, .highlight-grid article, .skill-panel, .timeline article, .project-featured, .education-grid article, .services-grid article"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
  document.querySelectorAll(".highlight-grid article, .skill-panel, .services-grid article").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const bounds = card.getBoundingClientRect();
      const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 3;
      const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -3;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  const portrait = document.querySelector(".portrait-frame");
  window.addEventListener("mousemove", (event) => {
    if (!portrait) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 5;
    const y = (event.clientY / window.innerHeight - 0.5) * -5;
    portrait.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
}

if (window.matchMedia("(pointer:fine)").matches) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let x = 0;
  let y = 0;
  let ringX = 0;
  let ringY = 0;
  window.addEventListener("mousemove", (event) => {
    x = event.clientX;
    y = event.clientY;
    if (dot) {
      dot.style.opacity = "1";
      dot.style.transform = `translate(${x - 2.5}px, ${y - 2.5}px)`;
    }
  });
  const animateCursor = () => {
    ringX += (x - ringX) * 0.14;
    ringY += (y - ringY) * 0.14;
    if (ring) {
      ring.style.opacity = "1";
      ring.style.transform = `translate(${ringX - 17}px, ${ringY - 17}px)`;
    }
    window.requestAnimationFrame(animateCursor);
  };
  animateCursor();
  document.querySelectorAll("a, button, input, textarea").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      if (ring) {
        ring.style.width = "48px";
        ring.style.height = "48px";
      }
    });
    element.addEventListener("mouseleave", () => {
      if (ring) {
        ring.style.width = "34px";
        ring.style.height = "34px";
      }
    });
  });
}

const contactForm = document.querySelector("#contact-form");
contactForm?.querySelectorAll("[required]").forEach((field) => {
  field.addEventListener("input", () => {
    if (field.checkValidity()) {
      field.classList.remove("invalid");
      field.setAttribute("aria-invalid", "false");
    }
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.querySelector("#form-status");
  let valid = true;
  let firstInvalidField;
  contactForm.querySelectorAll("[required]").forEach((field) => {
    const fieldValid = field.checkValidity();
    field.classList.toggle("invalid", !fieldValid);
    field.setAttribute("aria-invalid", String(!fieldValid));
    if (!fieldValid && !firstInvalidField) firstInvalidField = field;
    valid = valid && fieldValid;
  });
  if (!valid) {
    status.textContent = "Please complete all fields with valid information.";
    status.className = "form-status error";
    firstInvalidField?.focus();
    return;
  }
  const data = new FormData(contactForm);
  status.textContent = "Your email application should open. Review the message and send it there.";
  status.className = "form-status";
  const subject = encodeURIComponent(data.get("subject"));
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
  window.location.href = `mailto:gasirampangi53@gmail.com?subject=${subject}&body=${body}`;
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
