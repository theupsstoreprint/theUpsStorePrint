// Shared navigation for every page
(() => {
  function setupNavigation() {
    const header = document.querySelector(".site-header");

    if (!header) return;

    const button = header.querySelector(".nav-toggle");
    const navigation = header.querySelector(".site-nav");

    if (!button || !navigation) return;

    // Use the hamburger icon on every page.
    button.textContent = "☰";
    button.setAttribute("aria-label", "Open navigation menu");
    button.setAttribute("aria-expanded", "false");

    header.classList.add("nav-ready");

    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";

    navigation.querySelectorAll("a").forEach(link => {
      const linkedPage =
        new URL(link.href).pathname.split("/").pop();

      if (linkedPage === currentPage) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    function setMenu(open) {
      navigation.classList.toggle("is-open", open);

      button.setAttribute("aria-expanded", String(open));

      button.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );

      button.textContent = open ? "×" : "☰";
    }

    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      setMenu(!open);
    });

    navigation.addEventListener("click", event => {
      if (event.target.closest("a")) setMenu(false);
    });

    header.addEventListener("keydown", event => {
      if (
        event.key === "Escape" &&
        button.getAttribute("aria-expanded") === "true"
      ) {
        setMenu(false);
        button.focus();
      }
    });

    document.addEventListener("click", event => {
      if (!header.contains(event.target)) setMenu(false);
    });

    const mobileLayout = window.matchMedia("(max-width: 1100px)");

    mobileLayout.addEventListener("change", () => {
      setMenu(false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupNavigation);
  } else {
    setupNavigation();
  }
})();
/* Greeting card hero slideshow */
(() => {
  function setupGreetingSlideshow() {
    const slideshow = document.querySelector(".gc-slideshow");

    if (!slideshow) return;

    const slides = [...slideshow.querySelectorAll(".gc-slide")];
    const dots = [...slideshow.querySelectorAll(".gc-slide-dots button")];
    const toggle = slideshow.querySelector(".gc-slide-toggle");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let current = 0;
    let timer = null;
    let paused = reducedMotion.matches;
    let hovered = false;
    let focused = false;

    function showSlide(index) {
      current = index;

      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === current;

        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });

      dots.forEach((dot, dotIndex) => {
        if (dotIndex === current) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    function updatePlayback() {
      window.clearInterval(timer);
      timer = null;

      toggle.textContent = paused ? "Play" : "Pause";
      toggle.setAttribute(
        "aria-label",
        paused ? "Play slideshow" : "Pause slideshow"
      );

      if (paused || hovered || focused || document.hidden) return;

      timer = window.setInterval(() => {
        showSlide((current + 1) % slides.length);
      }, 4500);
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        updatePlayback();
      });
    });

    toggle.addEventListener("click", () => {
      paused = !paused;
      updatePlayback();
    });

    slideshow.addEventListener("mouseenter", () => {
      hovered = true;
      updatePlayback();
    });

    slideshow.addEventListener("mouseleave", () => {
      hovered = false;
      updatePlayback();
    });

    slideshow.addEventListener("focusin", () => {
      focused = true;
      updatePlayback();
    });

    slideshow.addEventListener("focusout", event => {
      if (!slideshow.contains(event.relatedTarget)) {
        focused = false;
        updatePlayback();
      }
    });

    document.addEventListener("visibilitychange", updatePlayback);

    reducedMotion.addEventListener("change", event => {
      paused = event.matches;
      updatePlayback();
    });

    showSlide(0);
    updatePlayback();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      setupGreetingSlideshow,
      { once: true }
    );
  } else {
    setupGreetingSlideshow();
  }
})();
