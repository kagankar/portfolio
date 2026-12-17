// Articles de la veille technologique, affichés dans la section « Articles & Actualités ».
// Pour en ajouter un, copier ce modèle dans la liste ARTICLES ci-dessous (sans les //) :
//
//   {
//     title: "Titre de l'article",
//     source: "Nom du site ou de l'organisme",
//     date: "JJ/MM/AAAA",
//     url: "https://adresse-de-l-article",
//     summary: "Résumé de l'article en deux ou trois phrases, avec ce qu'il apporte au sujet.",
//     tags: ["Mot-clé 1", "Mot-clé 2"]
//   },
//
// Les articles s'affichent dans l'ordre de la liste : mettre le plus récent en premier.
const ARTICLES = [
  {
    title: "Windows Version Market Share Worldwide",
    source: "StatCounter",
    date: "Nov. 2026",
    url: "https://gs.statcounter.com/windows-version-market-share",
    summary: "En novembre 2026, Windows 10 équipe encore 25,6 % des PC sous Windows dans le monde, contre 73,81 % pour Windows 11. Plus d'un an après la fin du support, environ un poste Windows sur quatre n'a pas migré.",
    tags: ["Statistiques", "Parc informatique"]
  },
  {
    title: "Programme de mises à jour de sécurité étendues (ESU) pour Windows 10",
    source: "Microsoft Learn",
    date: "12/11/2026",
    url: "https://learn.microsoft.com/fr-fr/windows/whats-new/extended-security-updates",
    summary: "La documentation officielle confirme la fin du support au 14 octobre 2025. Les entreprises peuvent acheter l'ESU : 61 USD par appareil la première année (à partir de novembre 2025), un prix qui double chaque année, pour trois ans au maximum.",
    tags: ["Microsoft", "ESU", "Coûts"]
  },
  {
    title: "La fin de Windows 10 pèse sur les budgets et les politiques RSE",
    source: "Le Monde Informatique",
    date: "23/01/2026",
    url: "https://www.lemondeinformatique.fr/actualites/lire-la-fin-de-windows-10-pese-sur-les-budgets-et-les-politiques-rse-99120.html",
    summary: "Jusqu'à 400 millions de machines pourraient être mises au rebut dans le monde selon les estimations les plus hautes. La région Île-de-France a dû remplacer 500 des 2 400 postes de son siège, et le coût pour les lycées français est estimé à 100 M€.",
    tags: ["Budget", "RSE", "Secteur public"]
  },
  {
    title: "Microsoft cède à la pression : en Europe, les mises à jour de sécurité Windows 10 seront gratuites !",
    source: "IT-Connect",
    date: "26/09/2025",
    url: "https://www.it-connect.fr/windows-10-esu-mises-a-jour-gratuites-europe/",
    summary: "Les particuliers de l'Espace économique européen obtiennent un an de mises à jour de sécurité gratuites, avec un compte Microsoft, au lieu de 30 $. Pour les entreprises, rien ne change : l'ESU reste payant.",
    tags: ["Europe", "ESU", "Particuliers"]
  },
  {
    title: "Fin de Windows 10 : une course contre la montre pour les entreprises mal préparées",
    source: "TechRadar Pro",
    date: "28/04/2025",
    url: "https://global.techradar.com/fr-fr/pro/fin-de-windows-10-une-course-contre-la-montre-pour-les-entreprises-mal-preparees",
    summary: "Selon un sondage Canalys, 35 % des revendeurs disent que leurs clients PME ignorent la fin du support ou n'ont prévu aucune migration : 21 % la connaissent sans rien prévoir, 14 % ne sont pas au courant.",
    tags: ["PME", "Migration", "Anticipation"]
  }
];

const articlesGrid = document.getElementById("articles-grid");
const articlesEmpty = document.getElementById("articles-empty");

articlesEmpty.style.display = ARTICLES.length ? "none" : "block";

ARTICLES.forEach(a => {
  const card = document.createElement("article");
  card.className = "card";

  const top = document.createElement("div");
  top.className = "card-top";
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = a.source;
  const date = document.createElement("span");
  date.className = "date";
  date.textContent = a.date;
  top.append(badge, date);

  const h3 = document.createElement("h3");
  h3.className = "card-title";
  h3.textContent = a.title;

  const p = document.createElement("p");
  p.className = "card-desc";
  p.textContent = a.summary;

  const tagsDiv = document.createElement("div");
  tagsDiv.className = "tags";
  a.tags.forEach(t => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = t;
    tagsDiv.appendChild(span);
  });

  const body = document.createElement("div");
  body.append(top, h3, p, tagsDiv);

  const actions = document.createElement("div");
  actions.className = "card-actions";
  const link = document.createElement("a");
  link.href = a.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.className = "btn btn-primary btn-sm";
  link.textContent = "Lire l'article";
  actions.append(link);

  card.append(body, actions);
  articlesGrid.appendChild(card);
});
