// ==========================================
// DOM ELEMENTS
// ==========================================

const menuToggle = document.querySelector("#menu-toggle");
const navLinksContainer = document.querySelector("#nav-links");
const navLinks = document.querySelectorAll(".navBarLinks a");
const sections = document.querySelectorAll("main section, footer");


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const openMenu = () => {
    navLinksContainer.classList.add("open");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
};


const closeMenu = () => {
    navLinksContainer.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
};


const toggleMenu = () => {

    const menuIsOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    if (menuIsOpen) {
        closeMenu();
    } else {
        openMenu();
    }

};


menuToggle.addEventListener("click", toggleMenu);


// ==========================================
// CLOSE MENU AFTER NAVIGATION
// ==========================================

navLinks.forEach((link) => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


// ==========================================
// ESCAPE KEY SUPPORT
// ==========================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        const menuIsOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (menuIsOpen) {
            closeMenu();
            menuToggle.focus();
        }

    }

});


// ==========================================
// RESET MOBILE MENU WHEN SCREEN GETS LARGER
// ==========================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 600) {
        closeMenu();
    }

});


// ==========================================
// ACTIVE NAVIGATION LINK
// ==========================================

const updateActiveNavigation = () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.id;
        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");

        const linkTarget =
            link.getAttribute("href").replace("#", "");

        if (linkTarget === currentSection) {
            link.classList.add("active");
        }

    });

};


window.addEventListener("scroll", updateActiveNavigation);


// ==========================================
// DYNAMIC COPYRIGHT YEAR
// ==========================================

const copyright = document.querySelector("#copyright");

if (copyright) {

    const currentYear = new Date().getFullYear();

    copyright.textContent =
        `© ${currentYear} Sam. Go ahead and copy it.`;

}


// ==========================================
// HERO TYPING EFFECT
// ==========================================

const heroSubtitle = document.querySelector(".heroSection h3");

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


if (heroSubtitle && !prefersReducedMotion) {

    const originalText = heroSubtitle.textContent;

    heroSubtitle.textContent = "";

    let characterIndex = 0;


    const typeText = () => {

        if (characterIndex < originalText.length) {

            heroSubtitle.textContent +=
                originalText.charAt(characterIndex);

            characterIndex++;

            setTimeout(typeText, 55);

        }

    };


    typeText();

}


// ==========================================
// INITIAL PAGE STATE
// ==========================================

updateActiveNavigation();