
:root {
  --krem: #f6efdf;
  --gading: #fffaf0;
  --emas: #b8923a;
  --emas-terang: #d9b85f;
  --anggur: #7a1f2b;
  --tinta: #2b2118;
  --card: rgba(255,250,240,0.82);
  --bayangan: rgba(43,33,24,0.12);
}

body.dark {
  --krem: #211a18;
  --gading: #302522;
  --emas: #c9a34d;
  --emas-terang: #e0c16c;
  --anggur: #d28b82;
  --tinta: #f4e8d2;
  --card: rgba(48,37,34,0.88);
  --bayangan: rgba(0,0,0,0.25);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 19px;
  color: var(--tinta);
  text-align: center;
  background-color: var(--krem);
  background-image:
    radial-gradient(circle at 15% 10%, rgba(201,162,75,0.14), transparent 40%),
    radial-gradient(circle at 85% 90%, rgba(122,31,43,0.08), transparent 40%);
  transition: background .3s, color .3s;
  overflow-x: hidden;
}

.top-line {
  height: 7px;
  background: repeating-linear-gradient(
    90deg,
    var(--emas) 0 14px,
    var(--anggur) 14px 28px
  );
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

/* NAVBAR */
.navbar {
  position: fixed;
  z-index: 50;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: min(94%, 850px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 9px 17px;
  background: var(--card);
  border: 1px solid var(--emas);
  border-radius: 50px;
  box-shadow: 0 8px 25px var(--bayangan);
  backdrop-filter: blur(12px);
}

.brand {
  color: var(--anggur);
  font-family: 'Cinzel', serif;
  font-weight: 700;
  font-size: 14px;
  text-decoration: none;
  white-space: nowrap;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-links a {
  text-decoration: none;
  color: var(--anggur);
  font-family: 'Cinzel', serif;
  font-size: 10px;
  font-weight: 700;
  padding: 9px 11px;
  border-radius: 30px;
  transition: .25s;
}

.nav-links a:hover {
  color: var(--gading);
  background: var(--anggur);
}

.nav-actions {
  display: flex;
  gap: 5px;
}

.nav-actions button {
  border: 1px solid var(--emas);
  background: transparent;
  color: var(--anggur);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
}

#menuToggle {
  display: none;
}

/* UMUM */
section {
  max-width: 900px;
  margin: auto;
  padding: 100px 25px 35px;
}

h1, h2, h3 {
  font-family: 'Cinzel', serif;
}

h1 {
  color: var(--anggur);
  font-size: clamp(30px, 6vw, 48px);
  letter-spacing: 1px;
  margin: 17px 0 10px;
}

h1 span, h2 span {
  color: var(--emas);
}

h2 {
  color: var(--anggur);
  font-size: clamp(25px, 5vw, 34px);
  letter-spacing: 2px;
  text-transform: uppercase;
}

h2::after {
  content: "❖";
  display: block;
  color: var(--emas);
  font-size: 15px;
  margin-top: 9px;
}

p {
  line-height: 1.6;
}

.eyebrow, .number {
  color: var(--emas);
  font-family: 'Cinzel', serif;
  font-size: 12px;
  letter-spacing: 2px;
  font-weight: 700;
}

.section-line {
  width: 65px;
  height: 2px;
  margin: 15px auto 30px;
  background: var(--emas);
}

/* HERO */
.hero {
  padding-top: 145px;
  min-height: 690px;
  position: relative;
}

.foto {
  width: 175px;
  height: 175px;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
  border: 4px solid var(--emas);
  box-shadow:
    0 0 0 6px var(--krem),
    0 0 0 8px var(--emas),
    0 12px 30px var(--bayangan);
}

.hero-decoration {
  position: absolute;
  top: 150px;
  left: 12%;
  color: var(--emas);
  opacity: .35;
  font-size: 55px;
}

.hero-description {
  color: var(--anggur);
  font-size: 21px;
  font-weight: 700;
}

.intro {
  max-width: 520px;
  margin: 15px auto 22px;
}

.cursor {
  color: var(--emas);
  animation: blink .8s infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.hero-buttons, .contact-buttons {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.btn {
  display: inline-block;
  font-family: 'Cinzel', serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--tinta);
  text-decoration: none;
  padding: 12px 22px;
  margin: 5px;
  background: linear-gradient(135deg, var(--emas-terang), var(--emas));
  border: 1px solid var(--emas);
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(184,146,58,.22);
  transition: transform .2s, box-shadow .2s;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 18px rgba(184,146,58,.35);
}

.btn-outline {
  background: transparent;
  color: var(--anggur);
}

.clock-box {
  margin: 35px auto 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

#clock {
  color: var(--anggur);
  font-family: 'Cinzel', serif;
  font-size: 30px;
  letter-spacing: 4px;
}

.clock-box small {
  color: var(--emas);
  font-family: 'Cinzel', serif;
  font-size: 11px;
}

.ornament {
  color: var(--emas);
  margin-top: 25px;
  font-size: 14px;
  letter-spacing: 2px;
}

/* ABOUT */
.about-card {
  display: flex;
  align-items: center;
  gap: 25px;
  max-width: 680px;
  margin: auto;
  padding: 25px;
  text-align: left;
  background: var(--card);
  border: 1px solid var(--emas-terang);
  border-radius: 5px;
  box-shadow: 0 8px 25px var(--bayangan);
}

.about-symbol {
  min-width: 110px;
  height: 110px;
  display: grid;
  place-items: center;
  border: 2px solid var(--emas);
  outline: 1px solid var(--emas);
  outline-offset: 5px;
  color: var(--anggur);
  font-family: 'Cinzel', serif;
  font-size: 65px;
}

.about-text h3 {
  color: var(--anggur);
  font-size: 19px;
  margin-bottom: 8px;
}

.about-text p {
  margin-bottom: 8px;
}

/* HOBI */
.hobby-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.card {
  padding: 25px 17px;
  background: var(--card);
  border: 1px solid var(--emas-terang);
  border-radius: 5px;
  box-shadow: 0 7px 20px var(--bayangan);
  transition: transform .25s, box-shadow .25s;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 25px var(--bayangan);
}

.card-icon {
  color: var(--emas);
  font-size: 38px;
  margin-bottom: 10px;
}

.card h3 {
  color: var(--anggur);
  font-size: 16px;
  margin-bottom: 8px;
}

.card p {
  font-size: 17px;
}

/* PROYEK */
.project-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 17px;
}

.project-card {
  padding: 22px;
  text-align: left;
  background: var(--card);
  border: 1px solid var(--emas-terang);
  border-radius: 5px;
  box-shadow: 0 7px 20px var(--bayangan);
  transition: transform .25s;
}

.project-card:hover {
  transform: translateY(-5px);
}

.project-card h3 {
  color: var(--anggur);
  font-size: 18px;
  margin: 12px 0 8px;
}

.project-card p {
  margin-bottom: 12px;
}

.tag {
  display: inline-block;
  font-family: 'Cinzel', serif;
  font-size: 10px;
  background: var(--anggur);
  color: var(--gading);
  padding: 5px 10px;
  border-radius: 3px;
}

.project-link {
  display: inline-block;
  color: var(--anggur);
  font-family: 'Cinzel', serif;
  font-weight: 700;
  font-size: 12px;
  text-decoration: none;
  border-bottom: 1px solid var(--emas);
  padding-bottom: 3px;
}

.coming {
  opacity: .7;
}

/* QUOTE */
.quote {
  max-width: 700px;
  padding: 65px 25px;
  margin: 50px auto;
  background: var(--card);
  border-top: 1px solid var(--emas);
  border-bottom: 1px solid var(--emas);
}

.quote > span {
  color: var(--emas);
  font-size: 45px;
}

.quote h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 29px;
  text-transform: none;
  letter-spacing: 0;
}

.quote h2::after {
  display: none;
}

.quote p {
  color: var(--emas);
  font-family: 'Cinzel', serif;
  font-size: 11px;
  margin-top: 14px;
  letter-spacing: 2px;
}

/* KONTAK */
.contact-text {
  margin: 20px 0;
}

/* FOOTER */
footer {
  padding: 25px 20px 40px;
  color: var(--anggur);
  font-size: 15px;
}

footer small {
  color: var(--emas);
}

/* MUSIC PLAYER */
.music-player {
  position: fixed;
  bottom: 18px;
  left: 18px;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 245px;
  padding: 10px 14px;
  background: var(--card);
  border: 1px solid var(--emas);
  border-radius: 8px;
  box-shadow: 0 5px 20px var(--bayangan);
  text-align: left;
}

#musicPlay {
  width: 37px;
  height: 37px;
  border: 0;
  border-radius: 50%;
  background: var(--anggur);
  color: var(--gading);
  cursor: pointer;
}

.music-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.music-info strong {
  color: var(--anggur);
  font-family: 'Cinzel', serif;
  font-size: 11px;
}

.music-info label {
  color: var(--tinta);
  font-size: 13px;
  cursor: pointer;
}

.music-info input {
  width: 150px;
  font-size: 10px;
}

/* BACK TO TOP */
#backTop {
  position: fixed;
  right: 20px;
  bottom: 20px;
  width: 42px;
  height: 42px;
  border: 1px solid var(--emas);
  border-radius: 50%;
  background: var(--anggur);
  color: var(--gading);
  font-size: 22px;
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transition: .3s;
  z-index: 30;
}

#backTop.show {
  opacity: 1;
  pointer-events: auto;
}

/* ANIMASI SCROLL */
.js .reveal {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity .7s ease, transform .7s ease;
}

.js .reveal.show {
  opacity: 1;
  transform: none;
}

/* RESPONSIVE */
@media (max-width: 700px) {
  .navbar {
    width: calc(100% - 24px);
    top: 15px;
    padding: 8px 12px;
  }

  #menuToggle {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 55px;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 5px;
    padding: 15px;
    background: var(--gading);
    border: 1px solid var(--emas);
    border-radius: 15px;
    box-shadow: 0 8px 20px var(--bayangan);
  }

  .nav-links.open {
    display: flex;
  }

  .nav-links a {
    width: 100%;
    text-align: center;
    padding: 12px;
  }

  .hero {
    padding-top: 125px;
    min-height: auto;
  }

  .hero-decoration {
    display: none;
  }

  .foto {
    width: 145px;
    height: 145px;
  }

  .about-card {
    flex-direction: column;
    text-align: center;
    padding: 22px;
  }

  .hobby-grid {
    grid-template-columns: 1fr;
  }

  .project-grid {
    grid-template-columns: 1fr;
  }

  .music-player {
    left: 10px;
    bottom: 10px;
    max-width: 215px;
    padding: 8px;
  }

  .music-info input {
    width: 125px;
  }

  #backTop {
    right: 12px;
    bottom: 15px;
  }

  section {
    padding-left: 18px;
    padding-right: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }
             }
    
