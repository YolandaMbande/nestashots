document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".side-menu");
  const overlay = document.querySelector(".menu-overlay");

  if (!toggle || !menu || !overlay) return;

  let lastFocused = null;

  function setMenu(open) {
    if (open) lastFocused = document.activeElement;

    toggle.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
    overlay.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);

    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );

    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;

    if (open) {
      menu.querySelector("a")?.focus({ preventScroll: true });
    } else if (lastFocused) {
      lastFocused.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener("click", () => {
    setMenu(!menu.classList.contains("is-open"));
  });

  overlay.addEventListener("click", () => setMenu(false));

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", event => {
    if (!menu.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      setMenu(false);
    }

    if (event.key === "Tab") {
      const focusable = [
        toggle,
        ...menu.querySelectorAll("a")
      ];
      const index = focusable.indexOf(document.activeElement);

      if (event.shiftKey && index <= 0) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey &&
                 index === focusable.length - 1) {
        event.preventDefault();
        focusable[0].focus();
      }
    }
  });
});