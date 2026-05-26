(function () {
  const body = document.body;
  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.getElementById("site-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function closeMenu() {
    if (!menuButton || !menu) return;
    menu.classList.remove("is-open");
    body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Menu openen");
  }

  function openMenu() {
    if (!menuButton || !menu) return;
    menu.classList.add("is-open");
    body.classList.add("menu-open");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Menu sluiten");
  }

  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      expanded ? closeMenu() : openMenu();
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          navLinks.forEach((link) => link.classList.toggle("is-active", link === active));
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxFit = document.getElementById("lightbox-fit");
  const lightboxZoomIn = document.getElementById("lightbox-zoom-in");
  const lightboxZoomOut = document.getElementById("lightbox-zoom-out");
  const lightboxZoomStatus = document.getElementById("lightbox-zoom-status");
  const lightboxStage = document.getElementById("lightbox-stage");
  let lastFocusedElement = null;
  let currentZoom = 1;

  function clampZoom(value) {
    return Math.min(3, Math.max(0.25, value));
  }

  function updateZoomStatus(label) {
    if (lightboxZoomStatus) {
      lightboxZoomStatus.textContent = label || `${Math.round(currentZoom * 100)}%`;
    }
  }

  function setImageZoom(value) {
    if (!lightbox || !lightboxImage) return;
    currentZoom = clampZoom(value);
    lightbox.classList.remove("is-fit");
    lightboxImage.style.width = lightboxImage.naturalWidth
      ? `${Math.round(lightboxImage.naturalWidth * currentZoom)}px`
      : "";
    lightboxFit?.setAttribute("aria-pressed", "false");
    if (lightboxFit) lightboxFit.textContent = "Pas in beeld";
    updateZoomStatus();
  }

  function setImageFit() {
    if (!lightbox || !lightboxImage) return;
    lightbox.classList.add("is-fit");
    lightboxImage.style.width = "";
    lightboxFit?.setAttribute("aria-pressed", "true");
    if (lightboxFit) lightboxFit.textContent = "Toon 100%";
    updateZoomStatus("Passend");
  }

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImage || !lightboxTitle) return;

    const src = trigger.dataset.lightboxSrc;
    if (!src) return;

    lastFocusedElement = document.activeElement;
    lightboxImage.src = src;
    lightboxImage.alt = trigger.dataset.lightboxAlt || "";
    lightboxTitle.textContent = trigger.dataset.lightboxTitle || "Afbeelding";
    lightbox.hidden = false;
    lightbox.classList.remove("is-fit");
    body.classList.add("menu-open");
    const startZoom = Number.parseFloat(trigger.dataset.lightboxZoom || "1");
    currentZoom = Number.isFinite(startZoom) ? clampZoom(startZoom) : 1;
    lightboxImage.style.width = "";
    if (lightboxImage.complete) {
      setImageZoom(currentZoom);
    } else {
      lightboxImage.addEventListener("load", () => setImageZoom(currentZoom), { once: true });
      updateZoomStatus();
    }
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    lightboxImage.src = "";
    lightboxImage.style.width = "";
    body.classList.remove("menu-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openLightbox(trigger);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);

  lightboxFit?.addEventListener("click", () => {
    if (!lightbox) return;
    const fit = !lightbox.classList.contains("is-fit");
    fit ? setImageFit() : setImageZoom(1);
  });

  lightboxZoomIn?.addEventListener("click", () => {
    setImageZoom(currentZoom + 0.25);
  });

  lightboxZoomOut?.addEventListener("click", () => {
    setImageZoom(currentZoom - 0.25);
  });

  lightboxStage?.addEventListener("click", (event) => {
    if (event.target === lightboxStage) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeMenu();
    closeLightbox();
  });
})();
