(() => {
  const shelves = [...document.querySelectorAll(".shelf")];
  const filters = [...document.querySelectorAll(".filters button")];
  const films = [...document.querySelectorAll(".film")];
  const search = document.querySelector(".search-box input");
  const empty = document.querySelector(".empty");
  const dialog = document.querySelector(".feature");
  let category = "all";
  let selection = films;
  let index = 0;

  const normalize = text => text.normalize("NFKD").toLowerCase()
    .replace(/[\u0300-\u036f’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const names = new Map(films.map(film => {
    const shelf = film.closest(".shelf");
    return [film, normalize([film.textContent, film.dataset.original, film.dataset.terms,
      film.dataset.credit, shelf.dataset.terms].join(" "))];
  }));
  function matches(film, key) {
    return key === "all" || film.dataset.category === key;
  }
  function filterBy(key) {
    category = key;
    const tokens = normalize(search.value).split(" ");
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === category));
    }
    selection = films.filter(film => {
      const found = matches(film, key) && tokens.every(token => names.get(film).includes(token));
      film.parentElement.hidden = !found;
      return found;
    });
    for (const shelf of shelves) {
      const count = shelf.querySelectorAll("li:not([hidden])").length;
      shelf.querySelector(".quantity").textContent = count;
      shelf.hidden = count === 0;
    }
    empty.hidden = selection.length > 0;
    document.getElementById("results").textContent = selection.length === 1 ? "1 title" : selection.length + " titles";
  }
  for (const button of filters) {
    const count = document.createElement("span");
    count.textContent = films.filter(film => matches(film, button.dataset.filter)).length;
    button.append(count);
    button.addEventListener("click", () => filterBy(button.dataset.filter));
  }
  search.addEventListener("input", () => filterBy(category));
  empty.querySelector("button").addEventListener("click", () => {
    search.value = "";
    filterBy("all");
    search.focus();
  });
  document.querySelector(".browse").hidden = false;
  filterBy(category);

  // Browsers without a native dialog can follow each film's original listing.
  if (typeof dialog.showModal !== "function") return;
  function display(nextIndex) {
    index = (nextIndex + selection.length) % selection.length;
    const film = selection[index];
    const title = film.querySelector(".film-name").textContent;
    const image = dialog.querySelector(".feature-art");
    image.src = film.querySelector("img").src;
    image.alt = title + " cover";
    dialog.querySelector(".kicker").textContent = film.dataset.credit + " · " + film.querySelector(".film-year").textContent;
    dialog.querySelector("h2").textContent = title;
    dialog.querySelector(".original").textContent = film.dataset.original;
    dialog.querySelector(".original").lang = film.dataset.originalLang || (film.dataset.category === "anime" ? "ja" : "zh");
    const source = dialog.querySelector(".listing");
    source.href = film.href;
    const sites = {"www.imdb.com":"IMDb", "www.tvmaze.com":"TVmaze", "myanimelist.net":"MyAnimeList", "www.tbs.co.jp":"TBS", "jojo-portal.com":"JoJo Portal"};
    source.textContent = (sites[film.hostname] || "Details") + " ↗";
    dialog.querySelector(".art-link").href = film.dataset.cover;
    dialog.querySelector(".series-art").hidden = !film.matches(".shelf-jojo li:nth-child(-n+2) .film");
    dialog.querySelector(".slide-controls").hidden = selection.length < 2;
    dialog.querySelector(".slide-controls span").textContent = (index + 1) + " / " + selection.length;
    dialog.scrollTop = 0;
  }
  for (const film of films) {
    film.setAttribute("aria-haspopup", "dialog");
    film.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      display(selection.indexOf(film));
      dialog.showModal();
    });
  }
  dialog.querySelector(".dismiss").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector(".prev").addEventListener("click", () => display(index - 1));
  dialog.querySelector(".next").addEventListener("click", () => display(index + 1));
  dialog.addEventListener("keydown", event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      display(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
})();
