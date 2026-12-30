```css
/* ============================================
   MAYUR BHOIR - FUTURISTIC DEVOPS PORTFOLIO
   COMPLETE RESPONSIVE STYLESHEET
   Compatible with existing HTML and JavaScript
============================================ */

:root {
    --bg: #070b14;
    --panel: #101b2c;
    --panel-light: #14243a;
    --border: rgba(133,165,202,.16);
    --text: #edf6ff;
    --muted: #91a2b8;
    --accent: #38bdf8;
    --purple: #8b5cf6;
    --green: #4ade80;
    --glow: 0 0 35px rgba(56,189,248,.18);
    --font: "Space Grotesk", sans-serif;
    --mono: "DM Mono", monospace;
    --radius: 20px;
}

/* ============================================
   GLOBAL RESET
============================================ */

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 100px;
}

body {
    min-height: 100vh;
    overflow-x: hidden;
    position: relative;
    color: var(--text);
    font-family: var(--font);
    line-height: 1.7;

    background:
        radial-gradient(ellipse at 12% 8%, rgba(14,116,144,.16), transparent 34rem),
        radial-gradient(ellipse at 88% 34%, rgba(91,33,182,.12), transparent 32rem),
        var(--bg);
}

body::before {
    content: "";
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    opacity: .15;

    background-image:
        linear-gradient(rgba(56,189,248,.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(56,189,248,.06) 1px, transparent 1px);

    background-size: 55px 55px;

    mask-image: linear-gradient(to bottom, black, transparent 85%);
}

a {
    color: inherit;
}

button {
    font: inherit;
    cursor: pointer;
}

::selection {
    color: #04111d;
    background: var(--accent);
}

/* ============================================
   BACKGROUND GLOW
============================================ */

.background-glow {
    position: fixed;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    filter: blur(110px);
    pointer-events: none;
    z-index: -1;
    opacity: .12;
}

.background-glow-one {
    top: 20%;
    left: -150px;
    background: var(--accent);
}

.background-glow-two {
    right: -150px;
    bottom: 10%;
    background: var(--purple);
}

/* ============================================
   SCROLL PROGRESS
============================================ */

.scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2000;
    width: 0;
    height: 3px;

    background: linear-gradient(
        90deg,
        var(--accent),
        var(--purple)
    );

    box-shadow: 0 0 14px var(--accent);
}

/* ============================================
   HEADER / NAVIGATION
============================================ */

.site-header {
    position: sticky;
    top: 0;
    z-index: 1000;

    min-height: 76px;

    padding: .9rem max(2rem, calc((100vw - 1160px)/2));

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 2rem;

    background: rgba(7,11,20,.86);

    border-bottom: 1px solid var(--border);

    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
}

.logo,
.footer-logo {
    display: inline-flex;
    align-items: center;
    gap: .65rem;

    text-decoration: none;

    font-size: 1.1rem;
    font-weight: 700;

    white-space: nowrap;
}

.logo-mark,
.accent,
.footer-logo {
    color: var(--accent);
}

.primary-nav,
.site-header nav {
    display: flex;
    align-items: center;

    gap: clamp(1rem,2.5vw,2rem);
}

.nav-link {
    position: relative;

    color: var(--muted);

    text-decoration: none;

    font-size: .88rem;
    font-weight: 600;

    transition: .25s ease;
}

.nav-link:hover,
.nav-link.active {
    color: var(--text);
    transform: translateY(-2px);
}

.nav-link::after {
    content: "";

    position: absolute;

    left: 0;
    right: 0;
    bottom: -9px;

    height: 2px;

    background: var(--accent);

    transform: scaleX(0);
    transform-origin: center;

    transition: transform .3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
    transform: scaleX(1);
}

/* ============================================
   MOBILE MENU BUTTON
============================================ */

.menu-toggle {
    display: none;

    width: 44px;
    height: 42px;

    padding: 10px;

    background: var(--panel);

    border: 1px solid var(--border);
    border-radius: 10px;
}

.menu-toggle span {
    display: block;

    height: 2px;

    margin: 5px 0;

    background: white;

    transition: .3s ease;
}

.menu-toggle[aria-expanded="true"] span:first-child {
    transform: translateY(7px) rotate(45deg);
}

.menu-toggle[aria-expanded="true"] span:nth-child(2) {
    opacity: 0;
}

.menu-toggle[aria-expanded="true"] span:last-child {
    transform: translateY(-7px) rotate(-45deg);
}

/* ============================================
   MAIN CONTAINER
============================================ */

main {
    width: min(1160px, calc(100% - 4rem));
    margin: auto;
}

/* ============================================
   HERO SECTION
============================================ */

.hero {
    min-height: min(760px, calc(100svh - 76px));

    display: grid;

    grid-template-columns: 1.15fr .85fr;

    align-items: center;

    gap: clamp(2rem,7vw,6rem);

    padding: 5.5rem 0 6rem;
}

.hero-copy {
    position: relative;
    z-index: 2;
}

/* Hero Status */

.eyebrow {
    display: inline-flex;
    align-items: center;

    gap: .65rem;

    padding: .55rem .85rem;

    margin-bottom: 2rem;

    color: #b9eaff;

    background: rgba(56,189,248,.07);

    border: 1px solid rgba(56,189,248,.25);

    border-radius: 999px;

    font: .68rem var(--mono);

    max-width: 100%;
}

.status-dot {
    width: 7px;
    height: 7px;

    flex-shrink: 0;

    background: var(--green);

    border-radius: 50%;

    box-shadow: 0 0 12px var(--green);

    animation: pulse 1.8s infinite;
}

/* Hero Heading */

.hero-kicker {
    color: var(--muted);
}

.hero-title {
    margin: .2rem 0 .7rem;

    font-size: clamp(3.5rem,8vw,6.5rem);

    line-height: .99;

    letter-spacing: -.085em;
}

.hero-title span {
    color: transparent;

    background: linear-gradient(
        100deg,
        #eaf8ff,
        var(--accent),
        #9c8aff
    );

    background-clip: text;
    -webkit-background-clip: text;
}

/* Typing Role */

.role-line {
    display: flex;
    align-items: center;
    flex-wrap: wrap;

    gap: .5rem;

    min-height: 2rem;

    margin: 1.25rem 0;

    font-size: clamp(1.1rem,2.5vw,1.5rem);

    font-weight: 600;
}

.typed-role {
    color: var(--accent);
}

.typing-caret {
    width: 2px;
    height: 1.35em;

    background: var(--accent);

    animation: blink .8s steps(2,start) infinite;
}

/* Hero Description */

.hero-tagline {
    max-width: 620px;

    margin: 1.5rem 0 2rem;

    color: var(--muted);

    font-size: 1.08rem;

    line-height: 1.9;
}

/* Hero Buttons */

.hero-actions {
    display: flex;
    flex-wrap: wrap;

    gap: .9rem;
}

.button {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    gap: .75rem;

    min-height: 50px;

    padding: .85rem 1.25rem;

    border: 1px solid transparent;

    border-radius: 10px;

    text-decoration: none;

    font-size: .9rem;
    font-weight: 700;

    transition: .3s ease;
}

.button:hover {
    transform: translateY(-4px);
}

.button-primary {
    color: #04111d;

    background: linear-gradient(
        110deg,
        var(--accent),
        #8be1ff
    );

    box-shadow: 0 8px 28px rgba(56,189,248,.18);
}

.button-primary:hover {
    box-shadow: 0 12px 34px rgba(56,189,248,.32);
}

.button-ghost {
    color: var(--text);

    background: rgba(255,255,255,.025);

    border-color: var(--border);
}

.button-ghost:hover {
    border-color: var(--accent);
    background: rgba(56,189,248,.1);
}

/* Hero Footnote */

.hero-footnote {
    display: flex;
    gap: .8rem;

    margin-top: 3rem;

    color: #70839c;

    font: .68rem var(--mono);
}

.hero-footnote span {
    color: var(--accent);
}

/* ============================================
   HERO PROFILE VISUAL
============================================ */

.hero-visual {
    position: relative;

    display: grid;
    place-items: center;

    min-height: 480px;

    isolation: isolate;
}

.hero-visual::before {
    content: "";

    position: absolute;

    width: 330px;
    height: 330px;

    border-radius: 50%;

    background: rgba(56,189,248,.12);

    filter: blur(80px);

    z-index: -1;
}

/* Profile Frame */

.profile-frame {
    position: relative;
    z-index: 1;

    width: min(310px,72vw);

    aspect-ratio: 1;

    padding: 12px;

    overflow: hidden;

    border: 1px solid rgba(56,189,248,.55);

    border-radius: 28px;

    background: linear-gradient(
        145deg,
        rgba(56,189,248,.16),
        rgba(139,92,246,.1)
    );

    box-shadow:
        0 25px 80px rgba(0,0,0,.45),
        0 0 45px rgba(56,189,248,.13);

    animation: float 5s ease-in-out infinite;
}

.profile-frame::before {
    content: "";

    position: absolute;
    inset: 0;

    z-index: 2;

    pointer-events: none;

    border-radius: inherit;

    background: linear-gradient(
        120deg,
        transparent 35%,
        rgba(56,189,248,.15) 50%,
        transparent 65%
    );

    transform: translateX(-120%);

    animation: frame-shine 5s ease-in-out infinite;
}

.profile-img {
    display: block;

    width: 100%;
    height: 100%;

    object-fit: cover;
    object-position: center 30%;

    border-radius: 19px;

    filter: saturate(.82);

    transition: .6s ease;
}

.profile-frame:hover .profile-img {
    transform: scale(1.07);
    filter: saturate(1.15);
}

/* Profile Topline */

.profile-topline {
    position: absolute;

    top: 12px;
    left: 12px;
    right: 12px;

    z-index: 4;

    display: flex;
    justify-content: space-between;

    padding: .65rem .75rem;

    color: #d7f4ff;

    background: rgba(5,12,22,.75);

    border-radius: 12px 12px 0 0;

    font: .53rem var(--mono);
}

.profile-scan {
    position: absolute;
    inset: 12px;

    z-index: 3;

    pointer-events: none;

    border-radius: 19px;

    background: linear-gradient(
        transparent 45%,
        rgba(56,189,248,.12) 50%,
        transparent 55%
    );

    background-size: 100% 220%;

    animation: scan 5s linear infinite;
}

.profile-caption {
    position: absolute;

    right: 24px;
    bottom: 23px;
    left: 24px;

    z-index: 4;

    color: white;

    font: .58rem var(--mono);
}

/* ============================================
   ORBIT ANIMATION
============================================ */

.orbit {
    position: absolute;

    width: 390px;
    height: 390px;

    border: 1px dashed rgba(56,189,248,.19);

    border-radius: 50%;

    pointer-events: none;

    animation: spin 28s linear infinite;
}

.orbit-two {
    width: 450px;
    height: 450px;

    border-color: rgba(139,92,246,.15);

    animation-direction: reverse;
    animation-duration: 38s;
}

/* ============================================
   FLOATING TECHNOLOGY CHIPS
============================================ */

.floating-chip {
    position: absolute;
    z-index: 5;

    display: inline-flex;
    align-items: center;

    gap: .55rem;

    padding: .65rem .9rem;

    color: #dff7ff;

    background: rgba(10,20,34,.94);

    border: 1px solid rgba(56,189,248,.42);

    border-radius: 10px;

    box-shadow: var(--glow);

    font: .72rem var(--mono);

    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);

    white-space: nowrap;

    transition:
        border-color .3s ease,
        box-shadow .3s ease;
}

.floating-chip:hover {
    border-color: var(--accent);
    box-shadow: 0 0 25px rgba(56,189,248,.3);
}

.floating-chip i {
    color: var(--accent);
}

.chip-top-left {
    top: 8%;
    left: -5%;

    animation: chip-float 4s ease-in-out infinite;
}

.chip-top-right {
    top: 8%;
    right: -5%;

    animation: chip-float 4.5s ease-in-out infinite reverse;
}

.chip-mid-left {
    top: 44%;
    left: -15%;

    animation: chip-float 5s ease-in-out infinite;
}

.chip-mid-right {
    top: 44%;
    right: -15%;

    animation: chip-float 5.5s ease-in-out infinite reverse;
}

.chip-bottom-left {
    bottom: 8%;
    left: -5%;

    animation: chip-float 4.8s ease-in-out infinite;
}

.chip-bottom-right {
    bottom: 8%;
    right: -5%;

    animation: chip-float 5.2s ease-in-out infinite reverse;
}

/* ============================================
   COMMON SECTION STYLING
============================================ */

.section-block {
    margin: 5.5rem 0 0;
}

.section-heading {
    margin-bottom: 2rem;
}

.section-index {
    display: block;

    margin-bottom: .65rem;

    color: var(--accent);

    font: .68rem var(--mono);
}

.section-heading h2 {
    font-size: clamp(2rem,4vw,3rem);

    line-height: 1.15;

    letter-spacing: -.06em;
}

.section-heading h2 span {
    color: var(--accent);
}

/* ============================================
   ABOUT SECTION
============================================ */

.about-panel,
.contact-panel {
    position: relative;

    display: grid;

    grid-template-columns: auto 1fr;

    gap: 1.5rem;

    padding: clamp(1.5rem,4vw,2.5rem);

    overflow: hidden;

    background: linear-gradient(
        130deg,
        rgba(16,29,48,.9),
        rgba(10,17,30,.82)
    );

    border: 1px solid var(--border);

    border-radius: var(--radius);

    transition:
        border-color .3s ease,
        box-shadow .3s ease;
}

.about-panel:hover,
.contact-panel:hover {
    border-color: rgba(56,189,248,.3);
    box-shadow: var(--glow);
}

.about-icon,
.skill-icon,
.contact-icon {
    display: grid;
    place-items: center;

    color: var(--accent);

    background: rgba(56,189,248,.12);

    border: 1px solid rgba(56,189,248,.2);
}

.about-icon {
    width: 52px;
    height: 52px;

    border-radius: 14px;
}

.about-panel p {
    color: #b4c3d5;
    line-height: 1.95;
}

.about-meta {
    display: flex;
    flex-wrap: wrap;

    gap: .8rem 1.4rem;

    margin-top: 1.5rem;
}

.about-meta span {
    color: #9fb2c8;
    font: .68rem var(--mono);
}

.about-meta i {
    color: var(--accent);
}

/* ============================================
   SKILLS SECTION
============================================ */

.skills-showcase {
    display: grid;

    grid-template-columns: repeat(2,minmax(0,1fr));

    gap: 1.25rem;
}

.skill-category {
    position: relative;

    padding: 1.7rem;

    overflow: hidden;

    background: linear-gradient(
        145deg,
        rgba(17,30,49,.95),
        rgba(10,17,29,.95)
    );

    border: 1px solid var(--border);

    border-radius: var(--radius);

    transition: .35s ease;
}

.skill-category::after {
    content: "";

    position: absolute;

    width: 150px;
    height: 150px;

    top: -100px;
    right: -100px;

    border-radius: 50%;

    background: var(--accent);

    filter: blur(65px);

    opacity: 0;

    transition: .35s ease;
}

.skill-category:hover {
    transform: translateY(-8px);

    border-color: rgba(56,189,248,.5);

    box-shadow: var(--glow);
}

.skill-category:hover::after {
    opacity: .2;
}

.skill-icon {
    width: 46px;
    height: 46px;

    margin-bottom: 1.2rem;

    border-radius: 12px;

    font-size: 1.1rem;
}

.skill-category h3 {
    margin-bottom: .5rem;
    font-size: 1.2rem;
}

.skill-category p {
    margin-bottom: 1.2rem;

    color: var(--muted);

    font-size: .87rem;
}

.tag-cloud {
    display: flex;
    flex-wrap: wrap;

    gap: .6rem;
}

.tag-cloud span {
    padding: .45rem .72rem;

    color: #b8c9dc;

    background: rgba(255,255,255,.035);

    border: 1px solid rgba(133,165,202,.15);

    border-radius: 7px;

    font: .68rem var(--mono);

    transition: .25s ease;
}

.tag-cloud span:hover {
    color: #04111d;

    background: var(--accent);

    border-color: var(--accent);

    transform: translateY(-3px);
}

/* ============================================
   PROJECTS SECTION
   Compatible with JavaScript-generated cards
============================================ */

.section-intro {
    margin: -1rem 0 1.7rem;
    color: var(--muted);
}

/* Project Grid */

.projects-grid {
    display: grid;

    grid-template-columns: repeat(2,minmax(0,1fr));

    gap: 1.25rem;

    align-items: stretch;
}

/* Project Card */

.project-card {
    position: relative;

    display: flex;
    flex-direction: column;

    min-height: 230px;

    padding: 1.65rem;

    overflow: hidden;

    isolation: isolate;

    background: linear-gradient(
        145deg,
        rgba(17,30,49,.95),
        rgba(9,16,28,.96)
    );

    border: 1px solid var(--border);

    border-radius: var(--radius);

    transition:
        transform .35s ease,
        border-color .35s ease,
        box-shadow .35s ease;
}

/* Mouse-following Glow */

.project-card::before {
    content: "";

    position: absolute;

    top: var(--glow-y,-120px);
    left: var(--glow-x,-120px);

    width: 220px;
    height: 220px;

    border-radius: 50%;

    background: radial-gradient(
        circle,
        rgba(56,189,248,.18),
        transparent 68%
    );

    opacity: 0;

    pointer-events: none;

    transition: opacity .3s ease;

    z-index: -1;
}

/* Project Hover */

.project-card:hover {
    transform: translateY(-8px);

    border-color: rgba(56,189,248,.5);

    box-shadow:
        0 18px 45px rgba(0,0,0,.28),
        var(--glow);
}

.project-card:hover::before {
    opacity: 1;
}

/* Project Header */

.project-top {
    position: relative;
    z-index: 1;

    display: flex;
    align-items: center;
    justify-content: space-between;

    margin-bottom: 1.4rem;
}

/* Project Icon */

.project-icon {
    display: grid;
    place-items: center;

    width: 43px;
    height: 43px;

    color: var(--accent);

    background: rgba(56,189,248,.12);

    border: 1px solid rgba(56,189,248,.14);

    border-radius: 12px;

    font-size: 1rem;

    transition:
        transform .3s ease,
        background .3s ease;
}

.project-card:hover .project-icon {
    transform: rotate(-8deg) scale(1.08);

    background: rgba(56,189,248,.2);
}

/* Project Index */

.project-index,
.project-label {
    color: var(--accent);

    font: .65rem var(--mono);
}

.project-index {
    padding: .35rem .55rem;

    background: rgba(56,189,248,.07);

    border: 1px solid rgba(56,189,248,.15);

    border-radius: 6px;
}

/* Project Title */

.project-card h3 {
    position: relative;
    z-index: 1;

    margin-bottom: .65rem;

    font-size: 1.15rem;

    line-height: 1.45;
}

/* Project Description */

.project-card p {
    position: relative;
    z-index: 1;

    color: var(--muted);

    font-size: .88rem;

    line-height: 1.8;
}

/* Project Label */

.project-label {
    position: relative;
    z-index: 1;

    display: inline-block;

    align-self: flex-start;

    margin-top: auto;
    padding-top: 1.2rem;

    letter-spacing: .05em;
}

/* ============================================
   CONTACT SECTION
============================================ */

.contact-panel {
    grid-template-columns: 1fr auto;

    align-items: center;
}

.contact-prompt {
    max-width: 580px;

    margin-bottom: 1.5rem;

    color: var(--muted);
}

.contact-card {
    display: inline-flex;
    align-items: center;

    gap: 1rem;

    max-width: 100%;

    padding: .9rem 1.1rem;

    text-decoration: none;

    background: rgba(4,12,23,.6);

    border: 1px solid var(--border);

    border-radius: 12px;

    transition: .3s ease;
}

.contact-card:hover {
    transform: translateY(-5px);

    border-color: var(--accent);

    box-shadow: var(--glow);
}

.contact-icon {
    width: 42px;
    height: 42px;

    flex-shrink: 0;

    border-radius: 10px;
}

.contact-card small {
    display: block;

    color: var(--muted);

    font: .55rem var(--mono);
}

.contact-card strong {
    display: block;

    overflow-wrap: anywhere;

    font-size: .9rem;
}

.contact-decoration {
    color: rgba(56,189,248,.32);

    font: clamp(4rem,10vw,8rem) var(--mono);

    animation: decoration-float 5s ease-in-out infinite;
}

/* ============================================
   FOOTER
============================================ */

.site-footer {
    width: min(1160px,calc(100% - 4rem));

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 1.5rem;

    margin: 6rem auto 0;

    padding: 2rem 0;

    border-top: 1px solid var(--border);

    color: #71839a;
}

.footer-logo {
    color: var(--accent);

    font: .85rem var(--mono);
}

.site-footer p {
    text-align: center;

    font-size: .78rem;
}

.back-top-inline {
    color: #91a2b8;

    text-decoration: none;

    font: .6rem var(--mono);

    transition: color .25s ease;
}

.back-top-inline:hover {
    color: var(--accent);
}

/* ============================================
   BACK TO TOP BUTTON
============================================ */

.back-to-top {
    position: fixed;

    right: 1.5rem;
    bottom: 1.5rem;

    z-index: 900;

    display: grid;
    place-items: center;

    width: 46px;
    height: 46px;

    color: #04111d;

    background: var(--accent);

    border: 0;

    border-radius: 13px;

    box-shadow: 0 8px 25px rgba(56,189,248,.25);

    opacity: 0;
    visibility: hidden;

    transform: translateY(12px);

    transition: .25s ease;
}

.back-to-top.visible {
    opacity: 1;
    visibility: visible;

    transform: translateY(0);
}

.back-to-top:hover {
    transform: translateY(-4px);
}

/* ============================================
   SCROLL REVEAL
============================================ */

.reveal {
    opacity: 0;

    transform: translateY(28px);

    transition:
        opacity .8s ease,
        transform .8s ease;
}

.reveal.is-visible {
    opacity: 1;

    transform: translateY(0);
}

/* ============================================
   ANIMATION KEYFRAMES
============================================ */

@keyframes pulse {
    50% {
        opacity: .45;
        box-shadow: 0 0 3px var(--green);
    }
}

@keyframes blink {
    to {
        visibility: hidden;
    }
}

@keyframes float {
    0%,100% {
        transform: translateY(0) rotate(-1deg);
    }

    50% {
        transform: translateY(-13px) rotate(1deg);
    }
}

@keyframes chip-float {
    0%,100% {
        translate: 0 0;
    }

    50% {
        translate: 0 -10px;
    }
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

@keyframes scan {
    0% {
        background-position: 0 -120%;
    }

    100% {
        background-position: 0 220%;
    }
}

@keyframes frame-shine {
    0%,35% {
        transform: translateX(-120%);
    }

    75%,100% {
        transform: translateX(120%);
    }
}

@keyframes decoration-float {
    0%,100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-12px);
    }
}

/* ============================================
   TABLET RESPONSIVENESS
============================================ */

@media (max-width: 900px) {

    .site-header {
        padding-inline: 1.5rem;
    }

    main {
        width: min(calc(100% - 3rem),1160px);
    }

    .hero {
        gap: 2rem;
    }

    .profile-frame {
        width: min(280px,65vw);
    }

    .orbit {
        width: 340px;
        height: 340px;
    }

    .orbit-two {
        width: 390px;
        height: 390px;
    }

    .floating-chip {
        font-size: .65rem;

        padding: .55rem .7rem;
    }

    .chip-mid-left {
        left: -5%;
    }

    .chip-mid-right {
        right: -5%;
    }
}

/* ============================================
   MOBILE NAVIGATION
============================================ */

@media (max-width: 720px) {

    html {
        scroll-padding-top: 85px;
    }

    .site-header {
        min-height: 68px;

        padding: .7rem 1.25rem;
    }

    .menu-toggle {
        display: block;
    }

    .site-header nav {
        position: absolute;

        top: 100%;
        left: 0;
        right: 0;

        display: flex;
        flex-direction: column;
        align-items: stretch;

        gap: 0;

        padding: .6rem 1.25rem 1.2rem;

        background: rgba(7,11,20,.98);

        border-bottom: 1px solid var(--border);

        opacity: 0;
        visibility: hidden;
        pointer-events: none;

        transform: translateY(-10px);

        transition: .25s ease;
    }

    .site-header nav.open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;

        transform: translateY(0);
    }

    .nav-link {
        padding: .9rem .3rem;

        border-bottom: 1px solid rgba(133,165,202,.09);
    }

    .nav-link::after {
        display: none;
    }

    main {
        width: min(calc(100% - 2.5rem),1160px);
    }

    /* Mobile Hero */

    .hero {
        min-height: auto;

        grid-template-columns: 1fr;

        gap: 2.5rem;

        padding: 4rem 0 3.5rem;
    }

    .hero-copy {
        order: 2;

        text-align: center;
    }

    .hero-visual {
        order: 1;

        min-height: 390px;
    }

    .hero-title {
        font-size: clamp(3.4rem,15vw,5rem);
    }

    .role-line,
    .hero-actions,
    .hero-footnote {
        justify-content: center;
    }

    .hero-tagline {
        margin-inline: auto;
    }

    .profile-frame {
        width: min(260px,65vw);
    }

    /* Mobile Orbit */

    .orbit {
        width: 310px;
        height: 310px;
    }

    .orbit-two {
        width: 350px;
        height: 350px;
    }

    /* Mobile Technology Chips */

    .chip-top-left {
        top: 3%;
        left: 0;
    }

    .chip-top-right {
        top: 3%;
        right: 0;
    }

    .chip-mid-left {
        top: 44%;
        left: 0;
    }

    .chip-mid-right {
        top: 44%;
        right: 0;
    }

    .chip-bottom-left {
        bottom: 3%;
        left: 0;
    }

    .chip-bottom-right {
        bottom: 3%;
        right: 0;
    }

    /* Sections */

    .section-block {
        margin-top: 4.5rem;
    }

    .about-panel {
        grid-template-columns: 1fr;
    }

    .skills-showcase {
        grid-template-columns: 1fr;
    }

    /* Project Cards */

    .projects-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .project-card {
        min-height: 210px;
        padding: 1.4rem;
    }

    /* Contact */

    .contact-panel {
        grid-template-columns: 1fr;
    }

    .contact-decoration {
        position: absolute;

        right: .5rem;
        bottom: -.8rem;

        opacity: .25;
    }

    /* Footer */

    .site-footer {
        width: calc(100% - 2.5rem);

        flex-wrap: wrap;
        justify-content: center;

        text-align: center;
    }

    .site-footer p {
        order: 3;

        flex-basis: 100%;
    }
}

/* ============================================
   SMALL PHONES
============================================ */

@media (max-width: 420px) {

    .eyebrow {
        font-size: .55rem;

        padding: .5rem .6rem;
    }

    .hero-title {
        font-size: 3.25rem;
    }

    .hero-actions {
        flex-direction: column;
    }

    .button {
        width: 100%;
    }

    .hero-visual {
        min-height: 345px;
    }

    .profile-frame {
        width: 220px;
    }

    .orbit {
        width: 270px;
        height: 270px;
    }

    .orbit-two {
        width: 310px;
        height: 310px;
    }

    .floating-chip {
        padding: .45rem .55rem;

        font-size: .55rem;

        gap: .35rem;
    }

    .chip-top-left,
    .chip-bottom-left {
        left: -3px;
    }

    .chip-top-right,
    .chip-bottom-right {
        right: -3px;
    }

    .chip-mid-left {
        left: -5px;
    }

    .chip-mid-right {
        right: -5px;
    }

    .section-heading h2 {
        font-size: 2rem;
    }

    .project-card {
        padding: 1.2rem;
    }

    .project-card h3 {
        font-size: 1.05rem;
    }

    .project-card p {
        font-size: .84rem;
    }

    .contact-card {
        width: 100%;

        gap: .7rem;

        padding: .8rem;
    }

    .contact-card strong {
        font-size: .78rem;
    }

    .site-footer {
        gap: 1rem;
    }

    .back-to-top {
        right: 1rem;
        bottom: 1rem;
    }
}

/* ============================================
   ACCESSIBILITY
============================================ */

a:focus-visible,
button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 4px;
}

/* ============================================
   REDUCED MOTION
============================================ */

@media (prefers-reduced-motion: reduce) {

    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;

        animation-duration: .01ms !important;

        animation-iteration-count: 1 !important;

        transition-duration: .01ms !important;
    }

    .reveal {
        opacity: 1;
        transform: none;
    }
}

/* ============================================
   JAVASCRIPT DISABLED FALLBACK
============================================ */

.no-js .reveal {
    opacity: 1;
    transform: none;
}
```
