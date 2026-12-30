
/* =============================================
   MAYUR BHOIR - PORTFOLIO INTERACTIONS
   Complete JavaScript
============================================= */


/* =============================================
   PROJECT DATA
   Add or edit your projects here.
============================================= */

const portfolioProjects = [

    {
        title: "Automated Development Environment",

        description:
            "Configured local virtualized workspaces utilizing Git hooks to manage script configurations cleanly across environments.",

        icon: "fa-code-branch",

        label: "DEVELOPMENT WORKFLOW"
    },

    {
        title: "Container Exploration Lab",

        description:
            "Practiced packaging basic runtime tools into multi-stage container structures to analyze memory footprint improvements.",

        icon: "fa-box",

        label: "CONTAINERIZATION"
    }

];


/* =============================================
   INITIALIZE WEBSITE
============================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeProjects();

    initializeMobileNavigation();

    initializeScrollReveal();

    initializeScrollProgress();

    initializeBackToTop();

    initializeActiveNavigation();

    initializeTypingEffect();

    initializeProjectGlow();

});


/* =============================================
   GENERATE PROJECT CARDS
============================================= */

function initializeProjects() {

    const grid = document.querySelector("#projects-grid");

    if (!grid) return;

    grid.replaceChildren();

    portfolioProjects.forEach((project, index) => {

        const card = document.createElement("article");

        card.className = "project-card";


        // Project Top

        const top = document.createElement("div");

        top.className = "project-top";


        // Project Icon

        const iconWrap = document.createElement("span");

        iconWrap.className = "project-icon";


        const icon = document.createElement("i");

        icon.className =
            `fa-solid ${project.icon || "fa-terminal"}`;

        icon.setAttribute("aria-hidden", "true");

        iconWrap.appendChild(icon);


        // Project Number

        const number = document.createElement("span");

        number.className = "project-index";

        number.textContent =
            `LAB_${String(index + 1).padStart(2, "0")}`;


        top.append(iconWrap, number);


        // Project Title

        const title = document.createElement("h3");

        title.textContent = project.title;


        // Project Description

        const description = document.createElement("p");

        description.textContent = project.description;


        // Project Label

        const label = document.createElement("span");

        label.className = "project-label";

        label.textContent =
            project.label || "PERSONAL LAB";


        // Assemble Card

        card.append(
            top,
            title,
            description,
            label
        );

        grid.appendChild(card);

    });

}


/* =============================================
   MOBILE NAVIGATION
============================================= */

function initializeMobileNavigation() {

    const toggle = document.querySelector("#menu-toggle");

    const nav = document.querySelector("#primary-nav");

    if (!toggle || !nav) return;


    function closeMenu() {

        toggle.setAttribute("aria-expanded", "false");

        toggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

        nav.classList.remove("open");

    }


    function openMenu() {

        toggle.setAttribute("aria-expanded", "true");

        toggle.setAttribute(
            "aria-label",
            "Close navigation"
        );

        nav.classList.add("open");

    }


    toggle.addEventListener("click", () => {

        const isOpen =
            toggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    });


    // Close after clicking a navigation link

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close with Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

            toggle.focus();

        }

    });


    // Close when clicking outside navigation

    document.addEventListener("click", event => {

        if (
            nav.classList.contains("open") &&
            !nav.contains(event.target) &&
            !toggle.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // Reset navigation on desktop

    window.addEventListener("resize", () => {

        if (window.innerWidth > 720) {

            closeMenu();

        }

    });

}


/* =============================================
   SCROLL REVEAL ANIMATIONS
============================================= */

function initializeScrollReveal() {

    const elements = document.querySelectorAll(".reveal");


    // Fallback for older browsers

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {

            element.classList.add("is-visible");

        });

        return;

    }


    const observer = new IntersectionObserver(

        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    currentObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08,

            rootMargin: "0px 0px -35px 0px"
        }

    );


    elements.forEach((element, index) => {

        element.style.transitionDelay =
            `${Math.min(index % 5, 4) * 80}ms`;

        observer.observe(element);

    });

}


/* =============================================
   SCROLL PROGRESS BAR
============================================= */

function initializeScrollProgress() {

    const progress =
        document.querySelector("#scroll-progress");

    if (!progress) return;


    let ticking = false;


    function updateProgress() {

        const scrollable =
            document.documentElement.scrollHeight -
            window.innerHeight;


        const percent = scrollable > 0

            ? (window.scrollY / scrollable) * 100

            : 0;


        progress.style.width =
            `${Math.min(100, Math.max(0, percent))}%`;


        ticking = false;

    }


    window.addEventListener(

        "scroll",

        () => {

            if (!ticking) {

                window.requestAnimationFrame(updateProgress);

                ticking = true;

            }

        },

        { passive: true }

    );


    window.addEventListener(
        "resize",
        updateProgress
    );


    updateProgress();

}


/* =============================================
   BACK TO TOP BUTTON
============================================= */

function initializeBackToTop() {

    const button =
        document.querySelector("#back-to-top");

    if (!button) return;


    function updateButton() {

        button.classList.toggle(
            "visible",
            window.scrollY > 450
        );

    }


    window.addEventListener(
        "scroll",
        updateButton,
        { passive: true }
    );


    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"

        });

    });


    updateButton();

}


/* =============================================
   ACTIVE NAVIGATION
============================================= */

function initializeActiveNavigation() {

    const sections =
        document.querySelectorAll("main section[id]");

    const links =
        document.querySelectorAll(".nav-link[href^='#']");


    if (!sections.length || !links.length) return;


    function setActiveLink(sectionId) {

        links.forEach(link => {

            const active =
                link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    if (!("IntersectionObserver" in window)) return;


    const observer = new IntersectionObserver(

        entries => {

            const visibleSections = entries

                .filter(entry => entry.isIntersecting)

                .sort(
                    (a, b) =>
                        b.intersectionRatio - a.intersectionRatio
                );


            if (visibleSections.length) {

                setActiveLink(
                    visibleSections[0].target.id
                );

            }

        },

        {

            rootMargin: "-20% 0px -60% 0px",

            threshold: [0, 0.15, 0.3, 0.5]

        }

    );


    sections.forEach(section => {

        observer.observe(section);

    });

}


/* =============================================
   TYPING ANIMATION
============================================= */

function initializeTypingEffect() {

    const target =
        document.querySelector("#typed-role");

    if (!target) return;


    const roles = [

        "DevOps Enthusiast",

        "Cloud Learner",

        "Automation Explorer",

        "Infrastructure Builder"

    ];


    // Respect reduced-motion settings

    if (

        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

    ) {

        target.textContent = roles[0];

        return;

    }


    let roleIndex = 0;

    let characterIndex = roles[0].length;

    let deleting = true;


    function type() {

        if (deleting) {

            characterIndex--;


            target.textContent =

                roles[roleIndex].slice(
                    0,
                    Math.max(0, characterIndex)
                );


            if (characterIndex <= 0) {

                deleting = false;

                roleIndex =
                    (roleIndex + 1) % roles.length;

                setTimeout(type, 350);

                return;

            }


            setTimeout(type, 42);

        } else {

            const current = roles[roleIndex];

            characterIndex++;


            target.textContent =
                current.slice(0, characterIndex);


            if (characterIndex >= current.length) {

                deleting = true;

                setTimeout(type, 1600);

                return;

            }


            setTimeout(type, 75);

        }

    }


    setTimeout(type, 1700);

}


/* =============================================
   PROJECT CARD POINTER GLOW
============================================= */

function initializeProjectGlow() {

    const supportsHover = window.matchMedia(

        "(hover: hover) and (pointer: fine)"

    ).matches;


    if (!supportsHover) return;


    const cards =
        document.querySelectorAll(".project-card");


    cards.forEach(card => {

        card.addEventListener("pointermove", event => {

            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;


            card.style.setProperty(
                "--glow-x",
                `${x - 110}px`
            );


            card.style.setProperty(
                "--glow-y",
                `${y - 110}px`
            );

        });


        card.addEventListener("pointerleave", () => {

            card.style.setProperty(
                "--glow-x",
                "-120px"
            );

            card.style.setProperty(
                "--glow-y",
                "-120px"
            );

        });

    });

}


/* =============================================
   IMAGE ERROR HANDLING
============================================= */

function initializeProfileImage() {

    const image =
        document.querySelector(".profile-img");

    if (!image) return;


    image.addEventListener("error", () => {

        console.error(
            "Profile image could not be loaded. Check the GitHub image URL."
        );

    });

}


/* =============================================
   INITIALIZE PROFILE IMAGE
============================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeProfileImage();

});


/* =============================================
   PORTFOLIO INITIALIZED
============================================= */

console.log(
    "%c MAYUR BHOIR | DEVOPS PORTFOLIO ",
    "background:#101b2c;color:#38bdf8;padding:10px;font-size:14px;font-weight:bold;"
);

console.log(
    "Portfolio successfully initialized."
);
