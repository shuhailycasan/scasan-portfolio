const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

navLinks.addEventListener("click", (e) => {
  if (e.target.matches("a")) {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  }
});

const links = [...document.querySelectorAll(".nav-links a")];
const sections = links.map((link) => document.querySelector(link.hash));

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((link) => {
        link.classList.toggle("active", link.hash === `#${entry.target.id}`);
      });
    }
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => observer.observe(section));

const revealEls = document.querySelectorAll(
  "main section:not(#home) h2, main section:not(#home) .panel, main section:not(#home) .card"
);

revealEls.forEach((el) => {
  el.classList.add("reveal");
  const index = [...el.parentElement.children].indexOf(el);
  el.style.transitionDelay = `${Math.min(index, 4) * 80}ms`;
});

const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    }
  },
  { threshold: 0.15 }
);

revealEls.forEach((el) => revealObserver.observe(el));
