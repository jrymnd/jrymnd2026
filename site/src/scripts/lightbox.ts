if (typeof window !== "undefined") {
  const items = Array.from(document.querySelectorAll("[data-lightbox-item]"));

  if (!items.length) {
    console.warn("[lightbox] No items found.");
  } else {
    console.info(`[lightbox] Found ${items.length} items.`);
    const overlay = document.querySelector("#lightbox");
    const image = overlay?.querySelector("img");
    const caption = overlay?.querySelector("[data-lightbox-caption]");
    const closeButtons = overlay
      ? Array.from(overlay.querySelectorAll("[data-lightbox-close]"))
      : [];
    const prevButton = overlay?.querySelector("[data-lightbox-prev]");
    const nextButton = overlay?.querySelector("[data-lightbox-next]");

    let currentIndex = 0;

    const applyItem = (index) => {
      const item = items[index];
      const src = item.getAttribute("data-lightbox-src") || "";
      const alt = item.getAttribute("data-lightbox-alt") || "";
      const text = item.getAttribute("data-lightbox-caption") || "";

      console.info("[lightbox] applyItem", { index, src, alt, text });

      if (image) {
        image.src = src;
        image.alt = alt;
      }

      if (caption) {
        caption.textContent = text;
      }
    };

    const open = (index) => {
      if (!overlay || !image) {
        console.warn("[lightbox] Missing overlay or image element.");
        return;
      }

      if (!items[index].getAttribute("data-lightbox-src")) {
        console.warn("[lightbox] Missing data-lightbox-src on item", items[index]);
        return;
      }

      console.info("[lightbox] open", { index });
      currentIndex = index;
      applyItem(currentIndex);
      overlay.dataset.open = "true";
      overlay.setAttribute("aria-hidden", "false");
      document.body.dataset.lightboxOpen = "true";
    };

    const close = () => {
      if (!overlay) {
        console.warn("[lightbox] Missing overlay to close.");
        return;
      }

      console.info("[lightbox] close");
      overlay.dataset.open = "false";
      overlay.setAttribute("aria-hidden", "true");
      document.body.dataset.lightboxOpen = "false";
    };

    const showNext = () => {
      console.info("[lightbox] next");
      currentIndex = (currentIndex + 1) % items.length;
      applyItem(currentIndex);
    };

    const showPrev = () => {
      console.info("[lightbox] prev");
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      applyItem(currentIndex);
    };

    items.forEach((item, index) => {
      item.addEventListener("click", () => open(index));
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open(index);
        }
      });
    });

    closeButtons.forEach((button) => {
      button.addEventListener("click", close);
    });

    prevButton?.addEventListener("click", showPrev);
    nextButton?.addEventListener("click", showNext);

    window.addEventListener("keydown", (event) => {
      if (!overlay || overlay.dataset.open !== "true") {
        return;
      }

      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowRight") {
        showNext();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      }
    });

    console.info("[lightbox] Ready.");
  }
}
