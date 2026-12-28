"use strict";

/* =========================================================
   PORTFOLIO INTERACTIONS
   Content lives in index.html; this file only handles UI.
   ========================================================= */

/* =========================================================
   SETTINGS AND HELPERS
   ========================================================= */

const MENU_OPEN_CLASS = "active";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}


/* =========================================================
   NAVIGATION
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

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setOpen(false);
    });

    document.addEventListener("click", (event) => {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) {
            setOpen(false);
        }
    });
}

function initSmoothScrolling() {
    const header = document.querySelector(".header");
    const marquee = document.querySelector(".top-marquee");

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const id = link.getAttribute("href");
            if (!id || id === "#") return;

            const target = document.querySelector(id);
            if (!target) return;

            event.preventDefault();

            const headerHeight = (header ? header.offsetHeight : 0) + (marquee ? marquee.offsetHeight : 0);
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
    const marquee = document.querySelector(".top-marquee");

    const sections = links
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if (sections.length === 0) return;

    function update() {
        const headerHeight = (header ? header.offsetHeight : 0) + (marquee ? marquee.offsetHeight : 0);
        const position = window.scrollY + headerHeight + window.innerHeight * 0.3;

        let current = sections[0];

        sections.forEach((section) => {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            if (section.id !== "home" && sectionTop <= position) current = section;
        });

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

function initHeaderScroll() {
    const header = document.querySelector(".header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
}

function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (items.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("visible"));
        return;
    }

    items.forEach((el) => el.classList.add("reveal-ready"));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" });

    items.forEach((el) => observer.observe(el));
}

function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    const toggle = () => btn.classList.toggle("visible", window.scrollY > 600);
    window.addEventListener("scroll", toggle, { passive: true });
    btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
    toggle();
}


/* =========================================================
   INITIALISE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initSmoothScrolling();
    initActiveNavigation();
    initHeaderScroll();
    initReveal();
    initBackToTop();
});
