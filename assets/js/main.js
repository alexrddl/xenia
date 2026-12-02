/* ============================================
   KSENIA SHLEPOTINA — PORTFOLIO 2026
   Interactions: menu, reveals, lightbox, reels
   ============================================ */

(() => {
  "use strict";

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const pad = (number) => String(number).padStart(2, "0");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header ---------- */

  const header = $("#header");
  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  /* ---------- Body scroll lock ---------- */

  const updateBodyLock = () => {
    const locked =
      $("#mobile-menu")?.classList.contains("is-open") ||
      $("#lightbox")?.classList.contains("is-open") ||
      $("#video-modal")?.classList.contains("is-open");
    document.body.classList.toggle("is-locked", Boolean(locked));
  };

  /* ---------- Mobile menu ---------- */

  const menu = $("#mobile-menu");
  const menuToggle = $("#menu-toggle");
  let menuLastFocus = null;

  const openMenu = () => {
    if (!menu || !menuToggle) return;
    menuLastFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.querySelector(".sr-only").textContent = "Закрыть меню";
    updateBodyLock();
    const firstLink = $("a", menu);
    if (firstLink) firstLink.focus();
  };

  const closeMenu = (returnFocus = true) => {
    if (!menu || !menuToggle || !menu.classList.contains("is-open")) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Открыть меню";
    updateBodyLock();
    if (returnFocus && menuLastFocus) menuLastFocus.focus();
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      if (menu.classList.contains("is-open")) closeMenu();
      else openMenu();
    });
  }

  if (menu) {
    $$("a", menu).forEach((link) => link.addEventListener("click", () => closeMenu(false)));
  }

  /* ---------- Scroll spy ---------- */

  const navLinks = $$(".nav a[data-nav]");
  const spySections = ["about", "work", "reels", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === entry.target.id);
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    spySections.forEach((section) => spy.observe(section));
  }

  /* ---------- Reveal on scroll ---------- */

  const revealItems = $$(".reveal, .shot");
  const stagger = (element) => {
    const parent = element.parentElement;
    if (!parent) return 0;
    const siblings = Array.from(parent.children).filter(
      (child) => child.classList.contains("reveal") || child.classList.contains("shot")
    );
    const index = siblings.indexOf(element);
    return Math.min(Math.max(index, 0), 4) * 80;
  };

  const revealAll = () => {
    revealItems.forEach((element) => element.classList.add("is-visible"));
  };

  if (reduceMotion) {
    revealAll();
  } else {
    const revealNow = () => {
      const trigger = window.scrollY + window.innerHeight * 0.92;
      revealItems.forEach((element) => {
        if (element.classList.contains("is-visible")) return;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top > trigger) return;
        element.style.setProperty("--delay", `${stagger(element)}ms`);
        element.classList.add("is-visible");
      });
    };

    let revealQueued = false;
    const requestReveal = () => {
      if (revealQueued) return;
      revealQueued = true;
      window.requestAnimationFrame(() => {
        revealNow();
        revealQueued = false;
      });
    };

    window.addEventListener("scroll", requestReveal, { passive: true });
    window.addEventListener("resize", requestReveal);
    requestReveal();
  }

  /* ---------- Reels rail ---------- */

  const rail = $("#reels-rail");
  const railPrev = $("#reels-prev");
  const railNext = $("#reels-next");

  const scrollRail = (direction) => {
    if (!rail) return;
    const card = $(".reel", rail);
    if (!card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap || "0") || 0;
    const step = (card.getBoundingClientRect().width + gap) * 2;
    rail.scrollBy({ left: direction * step, behavior: reduceMotion ? "auto" : "smooth" });
  };

  if (railPrev) railPrev.addEventListener("click", () => scrollRail(-1));
  if (railNext) railNext.addEventListener("click", () => scrollRail(1));

  if (rail) {
    rail.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollRail(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollRail(-1);
      }
    });
  }

  /* ---------- Lightbox ---------- */

  const figures = $$("[data-lightbox]");
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightbox-img");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxCount = $("#lightbox-count");
  let lightboxIndex = 0;
  let lightboxLastFocus = null;

  const showImage = (index) => {
    if (!figures.length) return;
    lightboxIndex = (index + figures.length) % figures.length;
    const figure = figures[lightboxIndex];
    const source = $("img", figure);
    if (!source) return;

    lightboxImage.src = source.currentSrc || source.src;
    lightboxImage.alt = source.alt || "";
    lightboxCaption.textContent = figure.dataset.caption || "";
    lightboxCount.textContent = `${pad(lightboxIndex + 1)} / ${pad(figures.length)}`;

    const preloadIndex = (lightboxIndex + 1) % figures.length;
    const preloadSource = $("img", figures[preloadIndex]);
    if (preloadSource) {
      const preload = new Image();
      preload.src = preloadSource.currentSrc || preloadSource.src;
    }
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    lightboxLastFocus = document.activeElement;
    showImage(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    updateBodyLock();
    $("#lightbox-close")?.focus();
  };

  const closeLightbox = (returnFocus = true) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    updateBodyLock();
    if (returnFocus && lightboxLastFocus) lightboxLastFocus.focus();
  };

  figures.forEach((figure, index) => {
    const visibleLabel = figure
      .querySelector("figcaption")
      ?.textContent.replace(/\s+/g, " ")
      .trim();
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("role", "button");
    figure.setAttribute(
      "aria-label",
      `Открыть изображение: ${visibleLabel || figure.dataset.caption || "работа"}`
    );
    figure.addEventListener("click", () => openLightbox(index));
    figure.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });

  $("#lightbox-prev")?.addEventListener("click", () => showImage(lightboxIndex - 1));
  $("#lightbox-next")?.addEventListener("click", () => showImage(lightboxIndex + 1));
  $("#lightbox-close")?.addEventListener("click", () => closeLightbox());

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target.classList.contains("lightbox__stage")) {
        closeLightbox();
      }
    });

    let touchStartX = null;
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0]?.clientX ?? null;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (event) => {
        if (touchStartX === null) return;
        const delta = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
        if (Math.abs(delta) > 55) {
          showImage(lightboxIndex + (delta < 0 ? 1 : -1));
        }
        touchStartX = null;
      },
      { passive: true }
    );
  }

  /* ---------- Video modal ---------- */

  const videoModal = $("#video-modal");
  const videoPlayer = $("#video-player");
  const videoCaption = $("#video-caption");
  const videoIndexLabel = $("#video-index");
  const reels = $$(".reel");
  let videoLastFocus = null;

  const openVideo = (button) => {
    if (!videoModal || !videoPlayer) return;
    const source = button.dataset.video;
    if (!source) return;

    videoLastFocus = document.activeElement;
    videoPlayer.poster = button.dataset.poster || "";
    videoPlayer.src = source;
    videoCaption.textContent = button.dataset.caption || "";
    const index = reels.indexOf(button);
    videoIndexLabel.textContent = `${pad(index + 1)} / ${pad(reels.length)}`;

    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    updateBodyLock();
    $("#video-close")?.focus();

    videoPlayer.muted = false;
    const playPromise = videoPlayer.play();
    if (playPromise) playPromise.catch(() => {});
  };

  const closeVideo = () => {
    if (!videoModal || !videoModal.classList.contains("is-open")) return;
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
    updateBodyLock();
    if (videoLastFocus) videoLastFocus.focus();
  };

  reels.forEach((button) => {
    button.addEventListener("click", () => openVideo(button));
  });

  $("#video-close")?.addEventListener("click", closeVideo);

  if (videoModal) {
    videoModal.addEventListener("click", (event) => {
      if (event.target === videoModal) closeVideo();
    });
  }

  /* ---------- Focus trap ---------- */

  const trapFocus = (container, event) => {
    if (event.key !== "Tab") return;
    const focusable = $$(
      'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
      container
    ).filter((element) => element.offsetParent !== null || element === document.activeElement);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  /* ---------- Global keyboard ---------- */

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) {
        closeLightbox();
        return;
      }
      if (videoModal?.classList.contains("is-open")) {
        closeVideo();
        return;
      }
      if (menu?.classList.contains("is-open")) {
        closeMenu();
        return;
      }
    }

    if (lightbox?.classList.contains("is-open")) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showImage(lightboxIndex + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showImage(lightboxIndex - 1);
      }
      trapFocus(lightbox, event);
    }

    if (videoModal?.classList.contains("is-open")) {
      trapFocus(videoModal, event);
    }

    if (menu?.classList.contains("is-open")) {
      trapFocus(menu, event);
    }
  });

  /* ---------- Graceful image fallback ---------- */

  $$("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.style.opacity = "0.2";
      image.alt = image.alt || "Изображение недоступно";
    });
  });
})();
