/* ===== Theme toggle (persisted) ===== */
const toggle = document.getElementById("themeToggle");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
  document.body.classList.add("dark");
}
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
});

/* ===== Mobile hamburger menu ===== */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
hamburger.addEventListener("click", () => navMenu.classList.toggle("open"));
navMenu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => navMenu.classList.remove("open"))
);

/* ===== Typewriter effect in the hero ===== */
const roles = [
  "Networking Student",
  "Distributed Systems Learner",
  "Python Developer",
  "Curious Packet Inspector",
];
const typeEl = document.getElementById("typewriter");
let roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const word = roles[roleIdx];
  typeEl.textContent = word.slice(0, charIdx);
  if (!deleting && charIdx < word.length) {
    charIdx++;
    setTimeout(typeLoop, 80);
  } else if (deleting && charIdx > 0) {
    charIdx--;
    setTimeout(typeLoop, 40);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1600);
  } else {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    setTimeout(typeLoop, 350);
  }
}
typeLoop();

/* ===== Reveal-on-scroll animation ===== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document
  .querySelectorAll(".section-title, .about-grid, .skill-card, .project-card, .contact-card")
  .forEach((el) => el.classList.add("reveal"));
document
  .querySelectorAll(".reveal")
  .forEach((el) => observer.observe(el));

/* ===== Navbar shadow after scrolling ===== */
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 10);
});
