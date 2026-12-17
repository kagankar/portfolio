// Affichage des comptes rendus sur la page d'accueil : filtres, recherche et compteurs.
// La liste des documents se trouve dans js/docs-data.js.

const grid = document.getElementById("grid");
const emptyBox = document.getElementById("empty");
const searchInput = document.getElementById("search");
const filterBtns = document.querySelectorAll(".filter-btn");
let currentCat = "all";

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const list = DOCS.filter(d => {
    const okCat = currentCat === "all" || d.cat === currentCat;
    const text = (d.title + " " + d.desc + " " + d.catLabel + " " + d.tags.join(" ")).toLowerCase();
    return okCat && (!q || text.includes(q));
  });

  grid.innerHTML = "";
  emptyBox.style.display = list.length ? "none" : "block";

  list.forEach(d => {
    const card = document.createElement("article");
    card.className = "card";

    const top = document.createElement("div");
    top.className = "card-top";
    top.innerHTML = `<span class="badge">${d.catLabel}</span><span class="date">${d.date}</span>`;

    const h3 = document.createElement("h3");
    h3.className = "card-title";
    h3.textContent = d.title;

    const p = document.createElement("p");
    p.className = "card-desc";
    p.textContent = d.desc;

    const tagsDiv = document.createElement("div");
    tagsDiv.className = "tags";
    d.tags.forEach(t => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tagsDiv.appendChild(span);
    });

    const body = document.createElement("div");
    body.append(top, h3, p, tagsDiv);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const openLink = document.createElement("a");
    openLink.href = d.file;
    openLink.target = "_blank";
    openLink.rel = "noopener";
    openLink.className = "btn btn-primary btn-sm";
    openLink.textContent = "Consulter le PDF";

    const dlLink = document.createElement("a");
    dlLink.href = d.file;
    dlLink.setAttribute("download", "");
    dlLink.className = "btn btn-outline btn-sm";
    dlLink.title = "Télécharger le PDF";
    dlLink.textContent = "↓";

    actions.append(openLink, dlLink);
    card.append(body, actions);
    grid.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCat = btn.dataset.cat;
    render();
  });
});

// Compteurs calculés automatiquement à partir de la liste DOCS
document.getElementById("doc-count").textContent = DOCS.length;
filterBtns.forEach(btn => {
  const cat = btn.dataset.cat;
  const n = cat === "all" ? DOCS.length : DOCS.filter(d => d.cat === cat).length;
  btn.querySelector(".count").textContent = `(${n})`;
});

searchInput.addEventListener("input", render);
render();
