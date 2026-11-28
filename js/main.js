"use strict";

/* =========================================================
   1. PORTFOLIO DATA (edit only this section to update the site and CV)
   ========================================================= */

const portfolioData = {
    profile: {
        name: "Dismas Wetaba",
        title: "Computer Science Student | Aspiring Software Engineer",
        location: "Kenya",
        phone: "+254 704 993 601",
        email: "dismaswetaba@gmail.com",
        github: "https://github.com/dismaswetaba",
        linkedin: "https://www.linkedin.com/in/dismas-wetaba-399737439",
        cvSummary:
            "First-year Computer Science student at Meru University of Science " +
            "and Technology with practical experience in Python, Flask, PostgreSQL, " +
            "Git and Linux. Interested in backend engineering and distributed systems. " +
            "Seeking attachment, internship and junior development opportunities."
    },

    skills: [
        { category: "Programming", items: ["Python", "C Programming"] },
        {
            category: "Web Development",
            items: ["HTML5", "CSS3", "Responsive Web Design", "JavaScript (learning)"]
        },
        {
            category: "Backend Development",
            items: ["Python Backend Development", "Flask (learning)", "REST API Fundamentals"]
        },
        {
            category: "Databases",
            items: ["PostgreSQL (learning)", "Microsoft Access", "SQL Fundamentals"]
        },
        {
            category: "Development Tools",
            items: ["Git", "GitHub", "Terminal", "Visual Studio Code"]
        },
        {
            category: "Operating Systems",
            items: ["Linux (Ubuntu)", "Windows", "Linux Command Line"]
        }
    ],

    projects: [
        {
            name: "ZahanatiPulse",
            type: "Collaborative Project",
            description:
                "A collaborative healthcare management project focused on patient " +
                "management, authentication, user roles and database integration.",
            technologies: ["Python", "Flask", "PostgreSQL", "Git", "CSS3", "HTML5", "JavaScript"],
            image: "assets/images/projects/zahanatipulse.png",
            imageAlt: "ZahanatiPulse project screenshot",
            link: "https://github.com/dismaswetaba",
            linkText: "View Project Repository",
            cv: true,
            cvSummary:
                "Team healthcare web app covering patient management, authentication, " +
                "user roles and database integration."
        },
        {
            name: "Shop Receipt System",
            type: "Personal Project",
            description:
                "A Python project developed to practise programming fundamentals " +
                "and automate shop receipt generation.",
            technologies: ["Python"],
            image: "assets/images/projects/shop-receipt-system.png",
            imageAlt: "Shop Receipt System screenshot",
            link: "https://github.com/dismaswetaba/shop-receipt-system",
            linkText: "View Repository and Source Code",
            cv: true,
            cvSummary: "Python application that automates shop receipt generation."
        },
        {
            name: "User Configuration Manager",
            type: "Personal Project",
            description:
                "A Python project demonstrating my interest in application " +
                "configuration and software organisation.",
            technologies: ["Python", "Functions", "Classes"],
            image: "assets/images/projects/user-settings-manager.png",
            imageAlt: "User Configuration Manager screenshot",
            link: "https://github.com/dismaswetaba/user-configuration-manager",
            linkText: "View Project Repository",
            cv: true,
            cvSummary: "Python tool for managing user configuration using functions and classes."
        },
        {
            name: "E-commerce Website",
            type: "Web Development Project",
            description:
                "A practice e-commerce website featuring product categories, " +
                "product presentation and WhatsApp ordering functionality.",
            technologies: ["HTML", "CSS"],
            image: "assets/images/projects/ecommerce.png",
            imageAlt: "E-commerce website screenshot",
            link: "https://dismaswetaba.github.io/e_comerce_website",
            linkText: "View Live Website",
            cv: false
        },
        {
            name: "Personal Website",
            type: "Web Development Project",
            description:
                "A personal website developed to showcase my background, " +
                "interests and web development projects.",
            technologies: ["HTML", "CSS"],
            image: "assets/images/projects/personal-website.png",
            imageAlt: "Personal website screenshot",
            link: "https://dismaswetaba.github.io/personal_website",
            linkText: "Visit Live Website",
            cv: false
        }
    ],

    education: [
        {
            institution: "Meru University of Science and Technology",
            qualification: "Bachelor of Science in Computer Science",
            detail: "School of Computing and Informatics",
            period: "2026 - Present"
        },
        {
            institution: "Secondary Education",
            qualification: "Kenya Certificate of Secondary Education (KCSE)",
            detail: "Mean Grade: B Plain",
            period: "Completed 2025"
        }
    ]
};

// Make the data available to download.js
window.portfolioData = portfolioData;


/* =========================================================
   2. SETTINGS AND HELPERS
   ========================================================= */

// If your CSS uses a different class to show the mobile menu, change it here.
const MENU_OPEN_CLASS = "active";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Builds an element safely (textContent, never innerHTML)
function createElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}


/* =========================================================
   3. DYNAMIC CONTENT
   ========================================================= */

function renderSkills() {
    const grid = document.querySelector(".skills-grid");
    if (!grid) return;

    const fragment = document.createDocumentFragment();

    portfolioData.skills.forEach((group) => {
        const card = createElement("article", "skill-card");
        const list = createElement("ul");

        group.items.forEach((item) => list.appendChild(createElement("li", null, item)));

        card.append(createElement("h3", null, group.category), list);
        fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
}

function renderProjects() {
    const grid = document.querySelector(".projects-grid");
    if (!grid) return;

    const fragment = document.createDocumentFragment();

    portfolioData.projects.forEach((project) => {
        const card = createElement("article", "project-card");

        const imageBox = createElement("div", "project-image");
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.imageAlt;
        image.loading = "lazy";
        imageBox.appendChild(image);

        const info = createElement("div", "project-info");
        const actions = createElement("div", "project-actions");

        const link = createElement("a", "btn btn-primary project-link", project.linkText);
        link.href = project.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        actions.appendChild(link);

        info.append(
            createElement("h3", null, project.name),
            createElement("span", "project-type", project.type),
            createElement("p", null, project.description),
            createElement("p", "project-technologies", project.technologies.join(" | ")),
            actions
        );

        card.append(imageBox, info);
        fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
}

function renderEducation() {
    const container = document.querySelector("#education .container");
    if (!container) return;

    container.querySelectorAll(".education-card").forEach((card) => card.remove());

    portfolioData.education.forEach((entry) => {
        const card = createElement("div", "education-card");

        card.append(
            createElement("h3", null, entry.institution),
            createElement("p", "education-course", entry.qualification),
            createElement("p", null, entry.detail),
            createElement("span", "education-period", entry.period)
        );

        container.appendChild(card);
    });
}


/* =========================================================
   4. NAVIGATION
   ========================================================= */

function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;

    function setOpen(isOpen) {
        menu.classList.toggle(MENU_OPEN_CLASS, isOpen);
        toggle.classList.toggle("active", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }

    toggle.addEventListener("click", () => {
        setOpen(!menu.classList.contains(MENU_OPEN_CLASS));
    });

    // Close after choosing a link
    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
    });

    // Close with Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setOpen(false);
    });

    // Close when clicking outside
    document.addEventListener("click", (event) => {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) {
            setOpen(false);
        }
    });
}

function initSmoothScrolling() {
    const header = document.querySelector(".header");

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const id = link.getAttribute("href");
            if (!id || id === "#") return;

            const target = document.querySelector(id);
            if (!target) return;

            event.preventDefault();

            const headerHeight = header ? header.offsetHeight : 0;
            const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

            window.scrollTo({
                top: Math.max(top, 0),
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

            history.pushState(null, "", id);
        });
    });
}

function initActiveNavigation() {
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const header = document.querySelector(".header");

    const sections = links
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if (sections.length === 0) return;

    function update() {
        const headerHeight = header ? header.offsetHeight : 0;
        const position = window.scrollY + headerHeight + window.innerHeight * 0.3;

        let current = sections[0];

        sections.forEach((section) => {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            if (section.id !== "home" && sectionTop <= position) current = section;
        });

        // At the very bottom, highlight the last item
        const atBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atBottom) current = sections[sections.length - 1];

        links.forEach((link) => {
            const isActive = link.getAttribute("href") === "#" + current.id;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    let waiting = false;
    window.addEventListener(
        "scroll",
        () => {
            if (waiting) return;
            waiting = true;
            requestAnimationFrame(() => {
                update();
                waiting = false;
            });
        },
        { passive: true }
    );

    window.addEventListener("resize", update);
    update();
}


/* =========================================================
   5. SMALL FEATURES
   ========================================================= */

function updateCopyrightYear() {
    const year = document.getElementById("current-year");
    if (year) year.textContent = new Date().getFullYear();
}

function initBackToTop() {
    const button = createElement("button", "back-to-top");
    button.type = "button";
    button.setAttribute("aria-label", "Back to top");
    button.textContent = "\u2191";
    document.body.appendChild(button);

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    function toggleVisibility() {
        button.classList.toggle("visible", window.scrollY > 400);
    }

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
}

function initScrollAnimations() {
    // If animations are unsupported or unwanted, content simply stays visible.
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll(
        ".section-heading, .about-text, .detail-item, .skill-card, " +
        ".project-card, .education-card, .video-container, .contact-item"
    );

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    targets.forEach((target) => {
        target.classList.add("reveal");
        observer.observe(target);
    });
}


/* =========================================================
   6. START
   ========================================================= */

// Content first, because the animations need the cards to exist.
renderSkills();
renderProjects();
renderEducation();

initMobileMenu();
initSmoothScrolling();
initActiveNavigation();
updateCopyrightYear();
initBackToTop();
initScrollAnimations();