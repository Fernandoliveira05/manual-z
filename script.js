const progress = document.getElementById("progressBar");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const chapterSections = [...document.querySelectorAll(".story-section")];

function updateProgress(){
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${Math.min(100, pct)}%`;
}
window.addEventListener("scroll", updateProgress, {passive:true});
window.addEventListener("resize", updateProgress);
updateProgress();

function setMenuOpen(open) {
  mobileMenu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar navegação" : "Abrir navegação");
}

menuToggle.addEventListener("click", () => setMenuOpen(!mobileMenu.classList.contains("open")));
mobileMenu.addEventListener("click", event => {
  if (event.target.closest("a")) setMenuOpen(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const revealTargets = document.querySelectorAll(
  ".data-interlude, .manifesto, .lede, .closing"
);
revealTargets.forEach(el => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.07, rootMargin: "0px 0px -5% 0px"});
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add("is-visible"));
}

// Keep the chapter currently being read visible in the top navigation.
if ("IntersectionObserver" in window) {
  const chapterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      document.querySelectorAll('.desktop-nav a, .mobile-menu a').forEach(link => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, {threshold: 0.15, rootMargin: "-18% 0px -58% 0px"});
  chapterSections.forEach(section => chapterObserver.observe(section));
}

// Cinematic video: sharp when centered, blurs as it leaves viewport
function updateCinematicVideos() {
  document.querySelectorAll('.video-cinematic').forEach(el => {
    const video = el.querySelector('video, img');
    if (!video) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const dist = Math.abs(rect.top + rect.height / 2 - vh / 2) / vh;
    const p = Math.max(0, dist - 0.15) / 0.85;
    video.style.filter = `blur(${p * 10}px)`;
    video.style.opacity = String(1 - p * 0.65);
  });
}
const cinematicEffects = matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
function syncCinematicEffects() {
  if (cinematicEffects.matches) {
    window.addEventListener("scroll", updateCinematicVideos, { passive: true });
    updateCinematicVideos();
  } else {
    window.removeEventListener("scroll", updateCinematicVideos);
    document.querySelectorAll(".video-cinematic :is(img, video)").forEach(media => {
      media.style.removeProperty("filter");
      media.style.removeProperty("opacity");
    });
  }
}
cinematicEffects.addEventListener("change", syncCinematicEffects);
syncCinematicEffects();

// Chapter gate: chapters unlock on click (never on scroll). Jumping to a chapter also unlocks the ones before it.
function unlockChapter(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target?.matches(".story-section")) return;
  for (const section of chapterSections) {
    section.classList.remove("chapter-locked");
    if (section === target) break;
  }
}

// Reveal the destination before the browser follows the fragment link.
document.querySelectorAll('a[href^="#capitulo-"]').forEach(link => {
  link.addEventListener("click", () => unlockChapter(link.hash));
});
unlockChapter(location.hash);

// Navbar turns solid once the cover has scrolled under it.
const topbar = document.querySelector('.topbar');
const hero = document.querySelector('.hero');
if (topbar && hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    topbar.classList.toggle('is-scrolled', !entry.isIntersecting);
  }, {rootMargin: `-${topbar.offsetHeight}px 0px 0px 0px`}).observe(hero);
} else {
  topbar?.classList.add('is-scrolled');
}

