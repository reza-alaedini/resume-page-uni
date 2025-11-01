// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Close mobile menu if open
      navMenu.classList.remove("active");
    }
  });
});

// Header Scroll Effect
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Skill Progress Bar Animation
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px",
};

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
    }
  });
}, observerOptions);

document.querySelectorAll(".skill").forEach((skill) => {
  skillObserver.observe(skill);
});

// Language Switch Functionality
const langSwitch = document.getElementById("langSwitch");
const htmlElement = document.documentElement;
let currentLang = "en";

langSwitch.addEventListener("click", () => {
  // Toggle language
  currentLang = currentLang === "en" ? "fa" : "en";

  // Update HTML attributes
  htmlElement.setAttribute("lang", currentLang);
  htmlElement.setAttribute("dir", currentLang === "fa" ? "rtl" : "ltr");

  // Hide all language content
  document.querySelectorAll(".lang-content").forEach((el) => {
    el.classList.remove("active", "active-inline");
  });

  // Show current language content
  document.querySelectorAll(`[data-lang="${currentLang}"]`).forEach((el) => {
    // Check if any sibling has active-inline class (means this should be inline too)
    const hasInlineSibling = Array.from(el.parentElement.children).some(
      (child) =>
        child.classList.contains("lang-content") &&
        child.classList.contains("active-inline")
    );

    // If parent is inline element or has inline siblings, use active-inline
    if (
      hasInlineSibling ||
      el.parentElement.tagName === "SPAN" ||
      el.parentElement.tagName === "H1" ||
      el.parentElement.tagName === "H2" ||
      el.parentElement.tagName === "H3" ||
      el.parentElement.tagName === "A" ||
      el.parentElement.tagName === "BUTTON"
    ) {
      el.classList.add("active-inline");
    } else {
      el.classList.add("active");
    }
  });

  // Store preference
  localStorage.setItem("preferredLang", currentLang);
});

// Load saved language preference
const savedLang = localStorage.getItem("preferredLang");
if (savedLang && savedLang !== "en") {
  langSwitch.click();
}
