
// TAHUN OTOMATIS
document.getElementById("year").textContent =
  new Date().getFullYear();

// JAM DAN TANGGAL
function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString("id-ID", {
      hour12: false
    });

  document.getElementById("date").textContent =
    now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
}

updateClock();
setInterval(updateClock, 1000);

// DARK MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const darkMode = document.body.classList.contains("dark");

  themeToggle.textContent = darkMode ? "☀" : "☾";

  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", darkMode ? "#211a18" : "#f6efdf");
});

// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ANIMASI SCROLL
document.documentElement.classList.add("js");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// TYPING ANIMATION
const typingElement = document.getElementById("typing");

const words = [
  "pelajar.",
  "beginner developer.",
  "gamer.",
  "seseorang yang suka belajar."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent =
    currentWord.substring(0, charIndex);

  let speed = deleting ? 45 : 90;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1400;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 350;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// MUSIC PLAYER
const musicFile = document.getElementById("musicFile");
const musicPlay = document.getElementById("musicPlay");
const audio = document.getElementById("audio");
const musicName = document.getElementById("musicName");

let musicURL = null;

musicFile.addEventListener("change", () => {
  const file = musicFile.files[0];

  if (!file) return;

  if (musicURL) {
    URL.revokeObjectURL(musicURL);
  }

  musicURL = URL.createObjectURL(file);
  audio.src = musicURL;
  musicName.textContent = file.name;

  audio.play()
    .then(() => {
      musicPlay.textContent = "Ⅱ";
    })
    .catch(() => {
      musicPlay.textContent = "▶";
    });
});

musicPlay.addEventListener("click", () => {
  if (!audio.src) {
    musicFile.click();
    return;
  }

  if (audio.paused) {
    audio.play()
      .then(() => {
        musicPlay.textContent = "Ⅱ";
      })
      .catch(() => {
        musicPlay.textContent = "▶";
      });
  } else {
    audio.pause();
    musicPlay.textContent = "▶";
  }
});

audio.addEventListener("ended", () => {
  musicPlay.textContent = "▶";
});

// TOMBOL KEMBALI KE ATAS
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 400);
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
