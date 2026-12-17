// Liste des comptes rendus du portfolio : utilisée par la page d'accueil ET par le tableau de synthèse.
// Pour en ajouter un : déposer le PDF dans docs/ puis copier un bloc { ... } ci-dessous.
// cat  : "reseau", "systeme", "windows" ou "projet" (les compteurs se mettent à jour seuls).
// comp : numéros des compétences du bloc 1 mobilisées (voir la liste COMPETENCES en bas du fichier).
const DOCS = [
  {
    title: "Compte Rendu d'Alternance — CAN Strasbourg (CND)",
    cat: "projet",
    catLabel: "Alternance & Projets",
    date: "2026",
    file: "docs/KARAKUS-Kagan_Rapport-Alternance.pdf",
    comp: [1, 2, 5, 6],
    desc: "Missions au Centre d'Appui au Numérique : brassage, configuration de switches en atelier (Cisco, HPE, Allied Telesis) et déploiements sur sites militaires.",
    tags: ["Ministère des Armées", "Cisco", "Allied Telesis", "HPE"]
  },
  {
    title: "Architecture Réseau Multi-Sites — VLAN & Router-on-a-Stick",
    cat: "reseau",
    catLabel: "Réseau & Sécurité",
    date: "17/04/2026",
    file: "docs/KARAKUS-Kagan_TP-VLAN-Multi-Sites.pdf",
    comp: [1, 5],
    desc: "Découpage VLSM (172.16.10.0/23), propagation VTP, liens Trunk 802.1Q, routage inter-VLAN sur Cisco 2811, pools DHCP, Wi-Fi WPA2-PSK et routage statique inter-sites.",
    tags: ["Cisco Packet Tracer", "VLAN", "VTP", "Router-on-a-Stick"]
  },
  {
    title: "Pare-feu OPNsense — Déploiement & Filtrage (TP1 & TP2)",
    cat: "reseau",
    catLabel: "Réseau & Sécurité",
    date: "2026",
    file: "docs/KARAKUS-Kagan_TP-OPNsense-Filtrage.pdf",
    comp: [5],
    desc: "Installation sous VMware, configuration des interfaces WAN/LAN et DHCP, mise en place de règles de filtrage IP/port (forçage HTTPS) et analyse des journaux.",
    tags: ["OPNsense", "Firewall", "Filtrage", "VMware"]
  },
  {
    title: "Pare-feu pfSense — Installation, NAT & Routage",
    cat: "reseau",
    catLabel: "Réseau & Sécurité",
    date: "2026",
    file: "docs/KARAKUS-Kagan_TP-pfSense.pdf",
    comp: [5],
    desc: "Déploiement d'une passerelle pfSense avec système de fichiers ZFS, configuration des interfaces réseau, serveur DHCP et règles NAT.",
    tags: ["pfSense", "ZFS", "NAT", "DHCP"]
  },
  {
    title: "Certificats SSL/TLS & Sécurisation HTTPS sous Apache",
    cat: "reseau",
    catLabel: "Réseau & Sécurité",
    date: "07/07/2026",
    file: "docs/KARAKUS-Kagan_TP-Certificats-TLS.pdf",
    comp: [3, 5],
    desc: "Capture tcpdump d'identifiants HTTP en clair, génération d'un certificat X.509 RSA 2048 bits via OpenSSL, activation HTTPS/TLS 1.3 et analyse d'empreintes SHA-256.",
    tags: ["OpenSSL", "HTTPS", "TLS 1.3", "tcpdump"]
  },
  {
    title: "Proxy Squid sur OPNsense — Inspection HTTPS & Filtrage Web",
    cat: "reseau",
    catLabel: "Réseau & Sécurité",
    date: "30/10/2026",
    file: "docs/KARAKUS-Kagan_TP-Proxy-Squid.pdf",
    comp: [5],
    desc: "Mise à jour d'OPNsense et installation du plugin Squid, autorité de certification interne pour l'inspection SSL, proxy manuel puis transparent (redirections NAT 80/443) et blocage des réseaux sociaux via la blacklist de l'Université de Toulouse.",
    tags: ["OPNsense", "Squid", "Proxy transparent", "ACL"]
  },
  {
    title: "Infrastructure Réseau TPE — Projet BYFECT (V1 & V2)",
    cat: "reseau",
    catLabel: "Réseau & Sécurité",
    date: "2026",
    file: "docs/KARAKUS-Kagan_Projet-Reseau-TPE-BYFECT.pdf",
    comp: [1, 4, 5],
    desc: "Conception évolutive sous Packet Tracer : segmentation en VLANs (10, 20, 30), Trunking 802.1Q, DHCP multi-scopes, listes de contrôle d'accès (ACL) et intégration NAS/GLPI.",
    tags: ["Packet Tracer", "VLAN", "ACL", "GLPI"]
  },
  {
    title: "Active Directory — Gestion des droits par méthode AGDLP",
    cat: "windows",
    catLabel: "Windows & AD",
    date: "24/04/2026",
    file: "docs/KARAKUS-Kagan_TP-Active-Directory-AGDLP.pdf",
    comp: [5],
    desc: "Application de la chaîne A → G → DL → P sous Windows Server 2025 : structuration des UO, groupes Globaux/Domaine Local, héritage NTFS et matrice de validation.",
    tags: ["Windows Server 2025", "Active Directory", "AGDLP", "NTFS"]
  },
  {
    title: "Stratégies de Groupe — Mappage de lecteurs réseau par service",
    cat: "windows",
    catLabel: "Windows & AD",
    date: "26/11/2026",
    file: "docs/KARAKUS-Kagan_TP-GPO-Lecteurs-Reseau.pdf",
    comp: [5],
    desc: "Création de la GPO_Lecteurs_Reseau sur le domaine learn.local : montage automatique du lecteur U: vers le partage de chaque service, avec ciblage au niveau de l'élément selon le groupe de sécurité (Informatique, Direction, Achat, Production).",
    tags: ["GPO", "Active Directory", "Lecteurs réseau", "Ciblage"]
  },
  {
    title: "Stratégies de Groupe — Blocage du Panneau de configuration",
    cat: "windows",
    catLabel: "Windows & AD",
    date: "26/11/2026",
    file: "docs/KARAKUS-Kagan_TP-GPO-Restrictions.pdf",
    comp: [5],
    desc: "GPO_Blocage_Parametres interdisant l'accès au Panneau de configuration et aux Paramètres Windows, avec filtrage de sécurité limité aux groupes Achat, Production et Direction ; le service Informatique conserve ses droits.",
    tags: ["GPO", "Active Directory", "Filtrage de sécurité", "Restrictions"]
  },
  {
    title: "Serveur DNS — Zones Directe, Inversée & Cache",
    cat: "windows",
    catLabel: "Windows & AD",
    date: "15/04/2026",
    file: "docs/KARAKUS-Kagan_TP-DNS.pdf",
    comp: [5],
    desc: "Configuration des zones lab.intra et 1.168.192.in-addr.arpa, enregistrements A, CNAME, PTR et MX, redirecteur externe et diagnostic via nslookup / flushdns.",
    tags: ["Windows Server", "DNS", "PTR / CNAME", "nslookup"]
  },
  {
    title: "TrueNAS SCALE — Stockage ZFS Mirror & Partages SMB",
    cat: "systeme",
    catLabel: "Systèmes & Stockage",
    date: "18/02/2026",
    file: "docs/KARAKUS-Kagan_TP-TrueNAS.pdf",
    comp: [1, 5],
    desc: "Déploiement de TrueNAS SCALE 25.10.1, création d'un pool ZFS redondant (Mirror), datasets hiérarchisés, permissions UNIX et validation des accès SMB depuis Windows.",
    tags: ["TrueNAS SCALE", "ZFS Mirror", "SMB", "Stockage NAS"]
  },
  {
    title: "Veeam Backup & Replication 12.3 — Sauvegarde & PRA",
    cat: "systeme",
    catLabel: "Systèmes & Stockage",
    date: "19/02/2026",
    file: "docs/KARAKUS-Kagan_TP-Veeam.pdf",
    comp: [1, 5],
    desc: "Déploiement d'un serveur Veeam avec dépôt NTFS dédié, sauvegarde complète avec rétention 7 jours, création d'ISO de secours et restauration Bare Metal Recovery.",
    tags: ["Veeam 12.3", "Sauvegarde", "Bare Metal Recovery", "PRA"]
  },
  {
    title: "Déploiement Stack LAMP & CMS WordPress",
    cat: "systeme",
    catLabel: "Systèmes & Stockage",
    date: "2026",
    file: "docs/KARAKUS-Kagan_TP-LAMP-WordPress.pdf",
    comp: [3, 5],
    desc: "Installation sous Ubuntu Server d'Apache2, MySQL, PHP et phpMyAdmin avec cloisonnement des privilèges SQL et déploiement d'un site WordPress.",
    tags: ["Ubuntu Server", "Apache2", "MySQL", "phpMyAdmin"]
  },
  {
    title: "Services Réseaux Linux — Serveur Web Nginx & Samba",
    cat: "systeme",
    catLabel: "Systèmes & Stockage",
    date: "23/01/2026",
    file: "docs/KARAKUS-Kagan_TP-Nginx-Samba.pdf",
    comp: [3, 5],
    desc: "Installation et mise en service de Nginx, filtrage des ports via le pare-feu UFW (Nginx Full, SSH, Samba) et partage de fichiers authentifié sous Linux.",
    tags: ["Nginx", "Samba", "UFW", "Debian / Ubuntu"]
  },
  {
    title: "Serveur de fichiers Samba sous Linux",
    cat: "systeme",
    catLabel: "Systèmes & Stockage",
    date: "2026",
    file: "docs/KARAKUS-Kagan_Procedure-Samba.pdf",
    comp: [5],
    desc: "Configuration du service SMB, gestion fine des propriétaires et droits UNIX (chown/chmod), comptes smbpasswd et accès inter-systèmes Windows/Linux.",
    tags: ["Samba", "Linux", "Permissions UNIX", "Partage Réseau"]
  },
  {
    title: "Scripting Bash — Aide-mémoire interactif Linux",
    cat: "systeme",
    catLabel: "Systèmes & Stockage",
    date: "19/03/2026",
    file: "docs/KARAKUS-Kagan_TP-Script-Bash.pdf",
    comp: [6],
    desc: "Développement d'un script shell structuré par conditions (if/then) et saisie clavier (read) pour la révision des commandes d'administration fichiers et réseau.",
    tags: ["Bash", "Scripting", "Linux", "Automatisation"]
  },
  {
    title: "Hébergement Web Statique sous Ubuntu Server",
    cat: "systeme",
    catLabel: "Systèmes & Stockage",
    date: "2026",
    file: "docs/KARAKUS-Kagan_Procedure-Hebergement-CV.pdf",
    comp: [3],
    desc: "Mise en ligne en ligne de commande d'une page d'accueil et d'un CV HTML/CSS dans l'arborescence /var/www/ sous serveur Linux.",
    tags: ["Ubuntu", "Apache", "HTML/CSS", "CLI"]
  },
  {
    title: "Gestion de Projet — Infrastructure Partagée (Projet Lycée)",
    cat: "projet",
    catLabel: "Alternance & Projets",
    date: "2026",
    file: "docs/KARAKUS-Kagan_Projet-Lycee.pdf",
    comp: [4],
    desc: "Cadrage technique, planification sur 6 semaines (GanttProject, Trello), analyse des risques, matrice de tests et suivi de communication.",
    tags: ["Gestion de projet", "Gantt", "Trello", "Analyse des risques"]
  },
  {
    title: "Roadmap Opérationnelle — Déploiement Nginx & Samba",
    cat: "projet",
    catLabel: "Alternance & Projets",
    date: "21/05/2026",
    file: "docs/KARAKUS-Kagan_Roadmap-Nginx-Samba.pdf",
    comp: [4],
    desc: "Préparation méthodologique d'intervention : recensement des prérequis, séquençage des étapes, matrice des risques et cahier de recettes.",
    tags: ["Méthodologie", "Roadmap", "Nginx", "Samba"]
  }
];

// Compétences du bloc 1 du BTS SIO (colonnes du tableau de synthèse).
const COMPETENCES = [
  "Gérer le patrimoine informatique",
  "Répondre aux incidents et aux demandes d'assistance et d'évolution",
  "Développer la présence en ligne de l'organisation",
  "Travailler en mode projet",
  "Mettre à disposition des utilisateurs un service informatique",
  "Organiser son développement professionnel"
];
