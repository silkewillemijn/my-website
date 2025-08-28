// ---------------------------
// Silke Franken, 28/08/2025
// ---------------------------


// Update the copyright year

const yearEl = document.getElementById("year");
if (yearEl) {
     // if the element exists, set its text to the current year
    yearEl.textContent = new Date().getFullYear();
}

//
// Mobile menu toggle

const menuBtn = document.getElementById("menuBtn"); // button that opens/closes menu
const siteNav = document.getElementById("siteNav"); // navigatoin menu itself

if (menuBtn && siteNav) { // if both elements exist
    menuBtn.addEventListener("click", () => {
        // after click, check if menu is currently open
        const isOpen = siteNav.hasAttribute("hidden") === false;
        
        // seen by user: toggle 'hidden' attritube to show or hide menu
        siteNav.toggleAttribute("hidden");

        // update aria attribute
        menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
}

//
// Theme toggle (light/dark)

const themeBtn = document.getElementById("themeBtn"); // button to toggle theme
const root = document.body; // root element for applying theme classes
const KEY = "pref-theme"; // localStorage key for saving user preference

// function that applies theme
function applyTheme(t) {
    // toggle the 'theme-dark' class if the theme is dark
    root.classList.toggle("theme-dark", t === "dark");
}

// applies theme based on saved user pref on page load (or default to light when first part returns 'null')

applyTheme(localStorage.getItem(KEY) || "light");

// add click event listener to theme button

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        // determine new theme, so if theme-dark is active then it will be light, if not, it will be dark
        const currentTheme = root.classList.contains("theme-dark") ? "light" : "dark";

        // save user pref in local storage
        localStorage.setItem(KEY, currentTheme);

        // apply the new theme
        applyTheme(currentTheme);

        // update aria-pressed attribute (true if dark theme, false if not)
        themeBtn.setAttribute("aria-pressed", String(currentTheme === "dark"));
    });
}


