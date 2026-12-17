// Construction du tableau de synthèse à partir de js/docs-data.js (DOCS et COMPETENCES).
// Pour modifier les coches d'une réalisation, changer son champ comp dans docs-data.js.

// Lignes ajoutées en plus des comptes rendus (pas de PDF associé).
const EXTRA_ROWS = [
  { title: "Veille technologique", cat: "Veille", date: "2025 — 2027", link: "veille.html", comp: [6] }
];

// Légende : liste numérotée des compétences
const legend = document.getElementById("comp-legend");
COMPETENCES.forEach((c, i) => {
  const li = document.createElement("li");
  const code = document.createElement("span");
  code.className = "comp-code";
  code.textContent = "C" + (i + 1);
  li.append(code, " " + c);
  legend.appendChild(li);
});

const rows = DOCS.map(d => ({ title: d.title, cat: d.catLabel, date: d.date, link: d.file, comp: d.comp || [] }))
  .concat(EXTRA_ROWS);

const table = document.getElementById("synth-table");

// En-tête
const thead = document.createElement("thead");
const headRow = document.createElement("tr");
["Réalisation", "Domaine", "Date"].forEach(t => {
  const th = document.createElement("th");
  th.textContent = t;
  headRow.appendChild(th);
});
COMPETENCES.forEach((c, i) => {
  const th = document.createElement("th");
  th.className = "comp-col";
  th.textContent = "C" + (i + 1);
  th.title = c;
  headRow.appendChild(th);
});
thead.appendChild(headRow);

// Lignes
const tbody = document.createElement("tbody");
const totals = COMPETENCES.map(() => 0);
rows.forEach(r => {
  const tr = document.createElement("tr");

  const tdTitle = document.createElement("td");
  const a = document.createElement("a");
  a.href = r.link;
  if (r.link.endsWith(".pdf")) { a.target = "_blank"; a.rel = "noopener"; }
  a.textContent = r.title;
  tdTitle.appendChild(a);

  const tdCat = document.createElement("td");
  tdCat.className = "muted-cell";
  tdCat.textContent = r.cat;

  const tdDate = document.createElement("td");
  tdDate.className = "muted-cell nowrap";
  tdDate.textContent = r.date;

  tr.append(tdTitle, tdCat, tdDate);

  COMPETENCES.forEach((c, i) => {
    const td = document.createElement("td");
    td.className = "comp-col";
    if (r.comp.includes(i + 1)) {
      td.textContent = "✓";
      td.classList.add("checked");
      td.title = c;
      totals[i]++;
    }
    tr.appendChild(td);
  });
  tbody.appendChild(tr);
});

// Ligne des totaux
const tfoot = document.createElement("tfoot");
const footRow = document.createElement("tr");
const tdLabel = document.createElement("td");
tdLabel.colSpan = 3;
tdLabel.textContent = "Total des réalisations par compétence";
footRow.appendChild(tdLabel);
totals.forEach(n => {
  const td = document.createElement("td");
  td.className = "comp-col";
  td.textContent = n;
  footRow.appendChild(td);
});
tfoot.appendChild(footRow);

table.append(thead, tbody, tfoot);
