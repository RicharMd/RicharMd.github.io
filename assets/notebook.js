(() => {
  const home = document.querySelector(".home");
  if (!home) return;

  // Bind hover to the stationary wrapper so the rotation can't retrigger it.
  const print = home.querySelector(".polaroid");
  const snapshot = print.closest(".snapshot");
  function showPortrait(alternate) {
    print.classList.toggle("is-alt", alternate);
    print.setAttribute("aria-pressed", String(alternate));
  }
  snapshot.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") showPortrait(true);
  });
  snapshot.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse") showPortrait(false);
  });
  print.addEventListener("click", () => showPortrait(!print.classList.contains("is-alt")));
  print.addEventListener("blur", () => showPortrait(false));

  const mast = document.querySelector(".mast");
  const links = [...document.querySelectorAll("nav [data-section]")];
  links.forEach(link => link.setAttribute("href", "#" + link.dataset.section));
  function highlightSection() {
    const top = mast.offsetHeight + 50;
    const visible = links.filter(link =>
      document.getElementById(link.dataset.section).getBoundingClientRect().top <= top
    );
    const bottom = Math.ceil(window.scrollY + innerHeight) >= document.documentElement.scrollHeight;
    const current = bottom && window.scrollY > 0 ? links[links.length - 1] : visible.pop() || links[0];
    for (const link of links) {
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  let active;
  let showTimer, hideTimer;
  function closePreview() {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    if (active) active.hidden = true;
    active = null;
  }
  function positionPreview() {
    if (!active) return;
    const card = active.closest(".paper");
    const box = card.getBoundingClientRect();
    if (box.bottom < mast.offsetHeight || box.top > innerHeight) return closePreview();

    // Keep both titles clickable, even after jumping to the publications anchor.
    const group = card.closest(".papers").getBoundingClientRect();
    const top = mast.offsetHeight + 22;
    const bottom = innerHeight - 22;
    const room = Math.max(group.top - top, bottom - group.bottom);
    const edge = room >= 150 ? group : box;
    const above = edge.top - top;
    const below = bottom - edge.bottom;
    const useBelow = above < active.scrollHeight + 2 && below > above;
    const space = useBelow ? below : above;
    const offset = useBelow ? edge.bottom - box.bottom : box.top - edge.top;
    active.classList.toggle("below", useBelow);
    active.style.setProperty("--clearance", offset + "px");
    active.style.maxHeight = Math.max(0, space) + "px";
    active.style.overflowY = active.scrollHeight + 2 > space ? "auto" : "";
  }
  for (const card of home.querySelectorAll(".paper")) {
    const panel = card.querySelector(".preview");
    const title = card.querySelector(".paper-link");
    function open() {
      closePreview();
      active = panel;
      panel.hidden = false;
      positionPreview();
    }
    card.addEventListener("pointerenter", event => {
      if (event.pointerType === "touch" || innerHeight < 470) return;
      clearTimeout(hideTimer);
      if (active === panel) return;
      closePreview();
      showTimer = setTimeout(open, 170);
    });
    card.addEventListener("pointerleave", () => {
      clearTimeout(showTimer);
      hideTimer = setTimeout(closePreview, 100);
    });
    title.addEventListener("focus", () => {
      if (title.matches(":focus-visible") && innerHeight >= 470) open();
    });
    title.addEventListener("blur", closePreview);
  }
  function reset() {
    closePreview();
    showPortrait(false);
  }
  window.addEventListener("blur", reset);
  window.addEventListener("pagehide", reset);
  window.addEventListener("keydown", event => {
    if (event.key === "Escape") reset();
  });
  function refresh() {
    highlightSection();
    positionPreview();
  }
  window.addEventListener("scroll", refresh, {passive: true});
  window.addEventListener("resize", refresh);
  refresh();
})();
