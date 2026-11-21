document.documentElement.classList.add("js");

window.addEventListener("load", () => {
    window.setTimeout(() => {
        document.getElementById("loader")?.remove();
    }, 450);
});

const header = document.querySelector("#header");
const menuButton = document.querySelector("#menu-button");
const navLinks = document.querySelector("#nav-links");

window.addEventListener("scroll", () => {
    header?.classList.toggle("header-scrolled", window.scrollY > 24);
}, { passive: true });

menuButton?.addEventListener("click", () => {
    const open = navLinks?.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(Boolean(open)));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuButton.textContent = open ? "×" : "☰";
});

navLinks?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
        if (menuButton) menuButton.textContent = "☰";
    });
});

const roleElement = document.querySelector("#typed-role");
if (roleElement && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const roles = ["Full-Stack Developer", "Python Developer", "Creative Coder"];
    let roleIndex = 0;
    window.setInterval(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleElement.animate(
            [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: 350, easing: "ease-out" }
        );
        roleElement.textContent = roles[roleIndex];
    }, 2600);
}

const observedSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks?.querySelectorAll("a").forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: "-35% 0px -55% 0px" });
    observedSections.forEach(section => activeObserver.observe(section));
}

const revealItems = document.querySelectorAll(".reveal, .card, .project");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(item => {
        item.classList.add("reveal");
        revealObserver.observe(item);
    });
} else {
    revealItems.forEach(item => item.classList.add("is-visible"));
}

const typedRole = document.querySelector(".typed-role");

if (typedRole) {
    const roles = (typedRole.dataset.roles || "").split("|").filter(Boolean);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (roles.length > 1 && !reducedMotion) {
        let roleIndex = 0;
        let characterIndex = roles[0].length;
        let deleting = true;

        const typeNextCharacter = () => {
            const role = roles[roleIndex];
            characterIndex += deleting ? -1 : 1;
            typedRole.textContent = role.slice(0, characterIndex);

            if (deleting && characterIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                window.setTimeout(typeNextCharacter, 240);
                return;
            }

            if (!deleting && characterIndex === roles[roleIndex].length) {
                deleting = true;
                window.setTimeout(typeNextCharacter, 1500);
                return;
            }

            window.setTimeout(typeNextCharacter, deleting ? 38 : 65);
        };

        window.setTimeout(typeNextCharacter, 1200);
    }
}

document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        const projectCards = document.querySelectorAll(".project-card[data-category]");

        document.querySelectorAll(".filter-button").forEach(filterButton => {
            const isSelected = filterButton === button;
            filterButton.classList.toggle("is-active", isSelected);
            filterButton.setAttribute("aria-pressed", String(isSelected));
        });

        projectCards.forEach(card => {
            card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
    });
});

const contactForm = document.querySelector("#contact-form") || document.querySelector("[data-contact-form]");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }
        const statusElement = document.querySelector("#form-status");
        if (statusElement) statusElement.textContent = "Opening your email application...";

        const formData = new FormData(contactForm);
        const subject = encodeURIComponent(formData.get("subject").toString());
        const body = encodeURIComponent(
            `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`
        );

        window.location.href = `mailto:gasirampangi53@gmail.com?subject=${subject}&body=${body}`;
    });
}

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
    const updateBackToTop = () => {
        backToTop.classList.toggle("is-visible", window.scrollY > 420);
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {
    const href = link.getAttribute("href");
    const section = href && href.startsWith("#") ? document.querySelector(href) : null;

    if (href === `${currentPage}#${currentPage}` || (currentPage === "" && href === "#home")) {
        link.setAttribute("aria-current", "page");
    }

    if (section && "IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                document.querySelectorAll(".nav-links a").forEach(navLink => navLink.removeAttribute("aria-current"));
                link.setAttribute("aria-current", "location");
            }
        }, { rootMargin: "-30% 0px -60% 0px" });
        sectionObserver.observe(section);
    }
});
