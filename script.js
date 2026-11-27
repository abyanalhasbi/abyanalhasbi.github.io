// SCRIPT WEBSITE ABYAN
document.addEventListener("DOMContentLoaded", () => {
  const byId = (id) => document.getElementById(id);

  // TAHUN OTOMATIS
  const year = byId("year");
  if (year) year.textContent = new Date().getFullYear();

  // JAM DAN TANGGAL
  function updateClock() {
    const now = new Date();
    const clock = byId("clock");
    const date = byId("date");

    if (clock) {
      clock.textContent = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Jakarta"
      });
    }

    if (date) {
      date.textContent = now.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Jakarta"
      });
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // DARK MODE
  const themeToggle = byId("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const darkMode = document.body.classList.contains("dark");
      themeToggle.textContent = darkMode ? "☀" : "☾";
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.setAttribute("content", darkMode ? "#211a18" : "#f6efdf");
    });
  }

  // MENU MOBILE
  const menuToggle = byId("menuToggle");
  const navLinks = byId("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ANIMASI SCROLL
  document.documentElement.classList.add("js");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("show"));
  }

  // TYPING ANIMATION
  const typingElement = byId("typing");
  if (typingElement) {
    const words = ["pelajar.", "beginner developer.", "gamer.", "seseorang yang suka belajar."];
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      typingElement.textContent = currentWord.substring(0, charIndex);

      let speed = deleting ? 45 : 85;
      if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1300;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 300;
      }
      setTimeout(typeEffect, speed);
    }
    typeEffect();
  }

  // MUSIC PLAYER
  const musicFile = byId("musicFile");
  const musicPlay = byId("musicPlay");
  const audio = byId("audio");
  const musicName = byId("musicName");
  let musicURL = null;

  if (musicFile && musicPlay && audio) {
    musicFile.addEventListener("change", () => {
      const file = musicFile.files && musicFile.files[0];
      if (!file) return;

      if (musicURL) URL.revokeObjectURL(musicURL);
      musicURL = URL.createObjectURL(file);
      audio.src = musicURL;
      if (musicName) musicName.textContent = file.name;

      audio.play().then(() => {
        musicPlay.textContent = "Ⅱ";
      }).catch(() => {
        musicPlay.textContent = "▶";
      });
    });

    musicPlay.addEventListener("click", () => {
      if (!audio.src) {
        musicFile.click();
      } else if (audio.paused) {
        audio.play().then(() => {
          musicPlay.textContent = "Ⅱ";
        }).catch(() => {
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
    audio.addEventListener("pause", () => {
      musicPlay.textContent = "▶";
    });
    audio.addEventListener("play", () => {
      musicPlay.textContent = "Ⅱ";
    });
  }

  // TOMBOL KEMBALI KE ATAS
  const backTop = byId("backTop");
  if (backTop) {
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("show", window.scrollY > 400);
    }, { passive: true });

    backTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
