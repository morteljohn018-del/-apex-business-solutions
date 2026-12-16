// ===== MOBILE MENU =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));

document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder social links do nothing until you add real URLs in index.html
document.querySelectorAll("[data-demo]").forEach(a =>
  a.addEventListener("click", e => { if (a.getAttribute("href") === "#") e.preventDefault(); }));

// ===== SCROLL ANIMATIONS + COUNT-UP NUMBERS =====
document.documentElement.classList.add("js");
document.querySelectorAll(".sec h2, .intro, .about-art, .card, .why > div, .quote, .mv > div, .info")
  .forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--d", (i % 3) * 0.1 + "s"); });

function countUp(el) {
  const target = +el.dataset.count;
  const steps = 40;
  let n = 0;
  const timer = setInterval(() => {
    n++;
    el.textContent = Math.round(target * n / steps);
    if (n >= steps) clearInterval(timer);
  }, 30);
}
const seen = new IntersectionObserver((entries, obs) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.dataset.count) countUp(en.target);
    obs.unobserve(en.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal, [data-count]").forEach(el => seen.observe(el));

// ===== OPTIONAL REAL PHOTOS =====
// Add files to an "images" folder (hero.jpg, about.jpg, project1.jpg ...).
// A found photo replaces the illustration. A missing file leaves the illustration, so nothing breaks.
document.querySelectorAll("[data-shot]").forEach(box => {
  const img = new Image();
  img.alt = box.dataset.alt;
  img.onload = () => box.replaceChildren(img);
  img.src = box.dataset.shot;
});

// ===== CONTACT FORM =====
// Opens the visitor's email app. Change the address below to your own.
const COMPANY_EMAIL = "hello@apexbusiness.example";
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim();
  const subject = form.subject.value.trim(), text = form.message.value.trim();
  if (!name || !email || !subject || !text || !/^\S+@\S+\.\S+$/.test(email)) {
    msg.textContent = "Please fill in every field with a valid email address.";
    msg.className = "form-msg error";
    return;
  }
  const body = "Name: " + name + "\nEmail: " + email + "\n\n" + text;
  window.location.href = "mailto:" + COMPANY_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  msg.textContent = "Opening your email app. Press send there to finish.";
  msg.className = "form-msg";
});