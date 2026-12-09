/* ==========================================================================
   Sandeep R M — Portfolio Interactive Scripts (Vanilla JS)
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js-ready");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     1. Mobile Hamburger Navigation
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.classList.toggle("is-open", isOpen);
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const nextState = !navMenu.classList.contains("is-open");
      setMenuOpen(nextState);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("is-open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Active Navigation Link Highlight on Scroll
     ------------------------------------------------------------------------ */
  const trackedSections = navLinks
    .map((link) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return null;
      const section = document.querySelector(targetId);
      return section ? { link, section, id: targetId.slice(1) } : null;
    })
    .filter(Boolean);

  function setActiveNavLink(activeId) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", matches);
      if (matches) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSectionOnScroll() {
    if (trackedSections.length === 0) return;

    const scrollPosition = window.scrollY;
    const viewportBottom = scrollPosition + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;

    // Highlight last section when scrolled to the bottom of the page.
    if (viewportBottom >= pageHeight - 4) {
      setActiveNavLink(trackedSections[trackedSections.length - 1].id);
      return;
    }

    const offset = 130;
    let currentId = "";

    for (const item of trackedSections) {
      const top = item.section.offsetTop - offset;
      if (scrollPosition >= top) {
        currentId = item.id;
      }
    }

    setActiveNavLink(currentId);
  }

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          updateActiveSectionOnScroll();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateActiveSectionOnScroll();

  /* ------------------------------------------------------------------------
     3. Hero Typing Animation
     ------------------------------------------------------------------------ */
  const typingElement = document.getElementById("typing-text");
  const roles = [
    "Full-Stack Developer",
    "B.E. CSE Student at KPRIET",
    "Problem Solver",
  ];

  let typingTimerId = null;

  function startTypingAnimation() {
    if (!typingElement) return;

    if (typingTimerId !== null) {
      window.clearTimeout(typingTimerId);
      typingTimerId = null;
    }

    if (reducedMotionQuery.matches) {
      typingElement.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    function tick() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typingElement.textContent = currentRole.slice(0, charIndex);
      } else {
        charIndex += 1;
        typingElement.textContent = currentRole.slice(0, charIndex);
      }

      let delay = isDeleting ? 45 : 85;

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        delay = 1600;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 350;
      }

      typingTimerId = window.setTimeout(tick, delay);
    }

    typingTimerId = window.setTimeout(() => {
      isDeleting = true;
      tick();
    }, 1500);
  }

  startTypingAnimation();
  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", startTypingAnimation);
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll-Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  function revealAllImmediately() {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
    revealAllImmediately();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Prevent Placeholder GitHub "#" Links from Jumping to Top
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a.btn-github[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
})();

