const projets = [
  {
    id: 1,
    nom: "Accès à l’eau potable rural",
    secteur: "Hydraulique",
    pays: "Cameroun",
    statut: "En cours",
    debut: "2023-01-10",
    fin: "2025-12-20",
    description: "Amélioration de l’accès à l’eau potable en zones rurales.",
    financeurs: ["AFD", "UNICEF"],
    organismes: ["ONG Eau Vive"]
  },
  {
    id: 2,
    nom: "Assainissement urbain",
    secteur: "Assainissement",
    pays: "Sénégal",
    statut: "Terminé",
    debut: "2020-03-15",
    fin: "2023-06-10",
    description: "Modernisation des réseaux d’assainissement urbain.",
    financeurs: ["Banque Mondiale"],
    organismes: ["HydroTech"]
  },
  {
    id: 3,
    nom: "Gestion intégrée des ressources en eau",
    secteur: "Hydraulique",
    pays: "Maroc",
    statut: "En cours",
    debut: "2022-05-01",
    fin: "2026-11-30",
    description: "Gestion durable des bassins hydrauliques.",
    financeurs: ["UE"],
    organismes: ["Ministère Eau Maroc"]
  },
  {
    id: 4,
    nom: "Forages communautaires",
    secteur: "Hydraulique",
    pays: "Mali",
    statut: "En cours",
    debut: "2024-02-12",
    fin: "2026-09-18",
    description: "Installation de forages dans 25 villages.",
    financeurs: ["UNICEF"],
    organismes: ["WaterHelp"]
  },
  {
    id: 5,
    nom: "Station d’épuration régionale",
    secteur: "Assainissement",
    pays: "Côte d'Ivoire",
    statut: "Terminé",
    debut: "2019-04-10",
    fin: "2022-08-22",
    description: "Construction d’une station moderne d’épuration.",
    financeurs: ["BAD"],
    organismes: ["EcoClean Africa"]
  },
  {
    id: 6,
    nom: "Programme WASH scolaire",
    secteur: "Hygiène",
    pays: "Burkina Faso",
    statut: "En cours",
    debut: "2023-09-01",
    fin: "2025-07-15",
    description: "Amélioration des installations sanitaires scolaires.",
    financeurs: ["UNICEF", "USAID"],
    organismes: ["EduWater"]
  },
  {
    id: 7,
    nom: "Distribution eau périurbaine",
    secteur: "Hydraulique",
    pays: "RDC",
    statut: "En cours",
    debut: "2022-01-18",
    fin: "2026-03-10",
    description: "Extension du réseau de distribution d’eau.",
    financeurs: ["AFD"],
    organismes: ["AquaPlus"]
  },
  {
    id: 8,
    nom: "Latrines écologiques",
    secteur: "Assainissement",
    pays: "Niger",
    statut: "Terminé",
    debut: "2021-06-01",
    fin: "2023-12-01",
    description: "Installation de latrines écologiques communautaires.",
    financeurs: ["GIZ"],
    organismes: ["GreenSan"]
  },
  {
    id: 9,
    nom: "Réhabilitation réseau hydraulique",
    secteur: "Hydraulique",
    pays: "Togo",
    statut: "En cours",
    debut: "2023-03-12",
    fin: "2025-10-30",
    description: "Réhabilitation du réseau d’eau potable.",
    financeurs: ["Banque Mondiale"],
    organismes: ["HydroBuild"]
  },
  {
    id: 10,
    nom: "Sensibilisation hygiène communautaire",
    secteur: "Hygiène",
    pays: "Guinée",
    statut: "Terminé",
    debut: "2020-09-01",
    fin: "2022-11-20",
    description: "Campagnes de sensibilisation à l’hygiène.",
    financeurs: ["OMS"],
    organismes: ["HealthForAll"]
  },
  {
    id: 11,
    nom: "Barrages ruraux multi-usages",
    secteur: "Hydraulique",
    pays: "Bénin",
    statut: "En cours",
    debut: "2024-01-01",
    fin: "2027-12-31",
    description: "Construction de barrages pour irrigation et eau potable.",
    financeurs: ["BAD"],
    organismes: ["AgriWater"]
  },
  {
    id: 12,
    nom: "Modernisation drainage urbain",
    secteur: "Assainissement",
    pays: "Tunisie",
    statut: "En cours",
    debut: "2023-07-14",
    fin: "2026-04-20",
    description: "Modernisation des systèmes de drainage.",
    financeurs: ["UE"],
    organismes: ["UrbanFlow"]
  },
  {
    id: 13,
    nom: "Stations solaires de pompage",
    secteur: "Hydraulique",
    pays: "Madagascar",
    statut: "Terminé",
    debut: "2019-02-05",
    fin: "2022-10-10",
    description: "Installation de pompes solaires pour l’eau potable.",
    financeurs: ["AFD"],
    organismes: ["SolarWater"]
  },
  {
    id: 14,
    nom: "Assainissement rural intégré",
    secteur: "Assainissement",
    pays: "Tchad",
    statut: "En cours",
    debut: "2022-08-01",
    fin: "2025-12-15",
    description: "Approche intégrée pour l’assainissement rural.",
    financeurs: ["UNICEF"],
    organismes: ["RuralClean"]
  },
  {
    id: 15,
    nom: "Formation techniciens eau",
    secteur: "Formation",
    pays: "Sénégal",
    statut: "Terminé",
    debut: "2021-01-01",
    fin: "2023-05-30",
    description: "Programme de formation des techniciens hydrauliques.",
    financeurs: ["AFD"],
    organismes: ["Institut Eau Afrique"]
  }
];

const organismes = [
  {
    id: 1,
    nom: "ONG Eau Vive",
    pays: "Cameroun",
    secteur: "Hydraulique",
    contact: "contact@eauvive.org"
  },
  {
    id: 2,
    nom: "HydroTech",
    pays: "Sénégal",
    secteur: "Assainissement",
    contact: "info@hydrotech.sn"
  },
  {
    id: 3,
    nom: "GreenSan",
    pays: "Niger",
    secteur: "Assainissement",
    contact: "contact@greensan.org"
  }
];
const financeurs = [
  { id: 1, nom: "AFD", pays: "France" },
  { id: 2, nom: "UNICEF", pays: "International" },
  { id: 3, nom: "Banque Mondiale", pays: "International" }
];

const documents = [
  {
    id: 1,
    titre: "Rapport Annuel 2023",
    auteur: "AFD",
    annee: 2023,
    fichier: "#"
  },
  {
    id: 2,
    titre: "Étude Impact Eau Rurale",
    auteur: "UNICEF",
    annee: 2022,
    fichier: "#"
  }
];
