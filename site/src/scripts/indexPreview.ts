if (typeof window !== "undefined") {
  const preview = document.querySelector<HTMLElement>("[data-index-preview]");
  const image = preview?.querySelector<HTMLImageElement>("img");
  const links = Array.from(document.querySelectorAll<HTMLElement>("[data-preview-src]"));

  if (preview && image && links.length) {
    const activate = (target: HTMLElement) => {
      const src = target.dataset.previewSrc;
      const alt = target.dataset.previewAlt || "Project cover";
      if (src) {
        image.src = src;
        image.alt = alt;
      }

      links.forEach((link) => link.classList.remove("is-active"));
      target.classList.add("is-active");
    };

    links.forEach((link) => {
      link.addEventListener("mouseenter", () => activate(link));
      link.addEventListener("focus", () => activate(link));
    });
  }
}
