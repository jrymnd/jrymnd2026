if (typeof window !== "undefined") {
  const slideshow = document.querySelector<HTMLElement>("[data-slideshow]");
  const slides = slideshow ? Array.from(slideshow.querySelectorAll<HTMLElement>("[data-slide]")) : [];
  const interval = slideshow?.dataset.interval ? Number(slideshow.dataset.interval) : 5000;

  if (slides.length > 1) {
    let index = 0;
    slides[index].classList.add("is-active");

    window.setInterval(() => {
      slides[index].classList.remove("is-active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("is-active");
    }, Number.isFinite(interval) ? interval : 5000);
  }

  const toggle = document.querySelector<HTMLButtonElement>("[data-thumb-toggle]");
  const panel = document.querySelector<HTMLElement>("[data-thumb-panel]");

  if (toggle && panel) {
    const grid = panel.querySelector<HTMLElement>("[data-thumb-grid]");
    const thumbs = grid ? Array.from(grid.querySelectorAll<HTMLElement>("[data-thumb]")) : [];

    const updateDelays = () => {
      if (!grid || !thumbs.length) {
        return;
      }

      const firstThumb = thumbs[0];
      const gap = Number.parseFloat(getComputedStyle(grid).columnGap || "0");
      const thumbWidth = firstThumb.getBoundingClientRect().width || 1;
      const columns = Math.max(
        1,
        Math.round((grid.clientWidth + gap) / (thumbWidth + gap))
      );

      thumbs.forEach((thumb, index) => {
        const row = Math.floor(index / columns);
        thumb.style.setProperty("--delay", `${row * 140}ms`);
      });
    };

    const setOpen = (open: boolean) => {
      panel.dataset.open = open ? "true" : "false";
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      panel.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.textContent = open ? "View Slideshow" : "Show Thumbnails";
      document.body.dataset.thumbOpen = open ? "true" : "false";
      if (open) {
        window.requestAnimationFrame(updateDelays);
      }
    };

    setOpen(false);

    toggle.addEventListener("click", () => {
      const isOpen = panel.dataset.open === "true";
      setOpen(!isOpen);
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && panel.dataset.open === "true") {
        setOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (panel.dataset.open === "true") {
        updateDelays();
      }
    });
  }
}
