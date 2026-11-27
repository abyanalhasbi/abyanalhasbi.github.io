const $ = (selector) => document.querySelector(selector);

// Intro loading screen
window.addEventListener("load", () => {
  window.setTimeout(() => $("#loader")?.classList.add("done"), 650);
});

// Theme: remember the visitor's choice on this device
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("abyan-theme");
if (savedTheme === "light") document.documentElement.dataset.theme = "light";
themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme !== "light";
  if (isLight) document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  localStorage.setItem("abyan-theme", isLight ? "light" : "dark");
  themeToggle.textContent = isLight ? "☾" : "☼";
});
themeToggle.textContent = document.documentElement.dataset.theme === "light" ? "☾" : "☼";

// Mobile navigation
const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

// Typing effect
const phrases = ["Belajar coding", "Membangun website", "Mencoba hal baru", "Terus berkembang"];
const typedText = $("#typedText");
let phraseIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const phrase = phrases[phraseIndex];
  typedText.textContent = phrase.slice(0, charIndex);
  if (!deleting && charIndex < phrase.length) {
    charIndex++; setTimeout(typeLoop, 85);
  } else if (!deleting) {
    deleting = true; setTimeout(typeLoop, 1300);
  } else if (charIndex > 0) {
    charIndex--; setTimeout(typeLoop, 42);
  } else {
    deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typeLoop, 350);
  }
}
typeLoop();

// Digital clock (local device time)
function updateClock() {
  $("#liveClock").textContent = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  }).format(new Date());
}
updateClock();
setInterval(updateClock, 1000);
$("#year").textContent = new Date().getFullYear();

// Reveal-on-scroll
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Back-to-top button
const backTop = $("#backTop");
window.addEventListener("scroll", () => backTop.classList.toggle("show", window.scrollY > 500), { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Music player: visitor selects an audio file from their own device.
// No audio is uploaded to the website or sent to a server.
const audio = $("#audioPlayer");
const musicFile = $("#musicFile");
const musicPlay = $("#musicPlay");
let audioUrl = null;
musicFile.addEventListener("change", () => {
  const file = musicFile.files?.[0];
  if (!file) return;
  if (audioUrl) URL.revokeObjectURL(audioUrl);
  audioUrl = URL.createObjectURL(file);
  audio.src = audioUrl;
  $("#musicTitle").textContent = file.name.replace(/\.[^.]+$/, "").slice(0, 24);
  audio.play().then(() => musicPlay.textContent = "Ⅱ").catch(() => musicPlay.textContent = "▶");
});
musicPlay.addEventListener("click", async () => {
  if (!audio.src) {
    musicFile.click();
    return;
  }
  if (audio.paused) {
    try { await audio.play(); musicPlay.textContent = "Ⅱ"; }
    catch { musicPlay.textContent = "▶"; }
  } else {
    audio.pause(); musicPlay.textContent = "▶";
  }
});
audio.addEventListener("ended", () => musicPlay.textContent = "▶");
audio.addEventListener("pause", () => musicPlay.textContent = "▶");
audio.addEventListener("play", () => musicPlay.textContent = "Ⅱ");
