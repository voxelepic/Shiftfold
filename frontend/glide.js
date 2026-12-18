if (CSS.supports("appearance: base-select") && CSS.supports("selector(select::picker(select))")) {
  function pointAt(option) {
    const menu = option?.closest("select:open");
    if (!menu || option.disabled) return;
    const offset = option.getBoundingClientRect().top - menu.options[0].getBoundingClientRect().top;
    menu.style.setProperty("--glide-y", offset + "px");
    menu.style.setProperty("--glide-height", option.offsetHeight + "px");
    if (menu.querySelector("[data-glide]") !== option) {
      menu.querySelector("[data-glide]")?.removeAttribute("data-glide");
      option.setAttribute("data-glide", "");
    }
  }
  document.addEventListener("pointerover", e => {
    if (e.target instanceof HTMLOptionElement) pointAt(e.target);
  });
  document.addEventListener("focusin", e => {
    if (e.target instanceof HTMLOptionElement) pointAt(e.target);
  });
  document.addEventListener("toggle", e => {
    const menu = e.target;
    if (!(menu instanceof HTMLSelectElement)) return;
    if (e.newState === "open") pointAt(menu.selectedOptions[0]);
    else menu.querySelector("[data-glide]")?.removeAttribute("data-glide");
  }, true);
}
