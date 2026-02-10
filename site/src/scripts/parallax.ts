if (typeof window !== "undefined") {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced) {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"))
      .map((element) => ({
        element,
        speed: Number(element.dataset.parallax ?? 0.08)
      }))
      .filter((item) => Number.isFinite(item.speed));

    if (items.length) {
      let ticking = false;

      const update = () => {
        const y = window.scrollY || window.pageYOffset;
        items.forEach(({ element, speed }) => {
          element.style.transform = `translateY(${y * speed}px)`;
        });
        ticking = false;
      };

      const onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      };

      update();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }
}
