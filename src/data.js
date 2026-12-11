// Tout le contenu du site est ici. Modifiez ce fichier, pas les composants.
// Les textes entre crochets « [À COMPLÉTER ...] » s'affichent en surbrillance sur le site :
// remplacez-les par une information réelle, ou supprimez la ligne.

export const identite = {
  nom: 'Meriem Kherbache',
  titre: 'Consultante et formatrice indépendante en IA et cybersécurité',
  intro:
    "Je propose aux entreprises, aux écoles et aux organismes de formation des ateliers pratiques pour utiliser l'IA générative au travail, reconnaître le phishing et analyser les journaux d'événements (logs) et les alertes avec Wazuh. J'accompagne aussi les équipes pédagogiques qui veulent intégrer l'IA générative dans leurs formations.",
  email: 'kherbache.meriem1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/meriem-k-1a092b153/',
  scholar: 'https://scholar.google.com/citations?user=5Uo5veIAAAAJ',
  cv: 'cv-meriem-kherbache.pdf',
  statut: '',
  objetMail: 'Demande de renseignements',
  corpsMail: `Bonjour Meriem,

Je vous contacte au sujet d’une intervention.

Organisation ou équipe :
Besoin :
Période souhaitée :

Merci et à bientôt.`,
}

// Les trois univers de la page d'accueil. Le premier est le plus mis en avant.
export const univers = [
  {
    id: 'prestations',
    nom: 'Prestations',
    phrase: "Acculturation à l'IA, sensibilisation au phishing, analyse de logs avec Wazuh, ingénierie pédagogique et intégration de l'IA.",
    preuve: "Parcours de 140 h en acculturation à l'IA, Simplon Chambéry, 2026.",
  },
  {
    id: 'recherche',
    nom: 'Recherche',
    phrase: "Docteure en informatique : détection d'intrusions par apprentissage automatique.",
    preuve: 'Thèse soutenue en 2023, trois publications.',
  },
  {
    id: 'enseignement',
    nom: 'Enseignement',
    phrase: "ATER à l'université, puis formatrice en école du numérique.",
    preuve: "Environ 192 h de TD et de TP à l'UBO, formatrice depuis 2023.",
  },
]

export const prestations = [
  {
    titre: "Acculturation à l'IA générative",
    pitch: "Découvrir les outils d'IA générative et les appliquer à des situations de travail.",
    saurez: [
      "Utiliser un assistant d'IA sur des tâches de son métier",
      "Savoir quelles informations ne jamais lui confier",
      'Vérifier une réponse avant de s\'en servir',
    ],
    preuve:
      "J'anime en ce moment le parcours « Acculturation à l'IA » à Simplon Chambéry : 20 jours, 140 heures, 10 séquences, fil rouge sur une entreprise fictive. Règles du parcours : aucune donnée réelle dans un outil d'IA, vérification des réponses, entraide.",
    format: '',
  },
  {
    titre: 'Sensibilisation à la cybersécurité et au phishing',
    pitch: "Repérer les signes d'un message de phishing et savoir comment réagir.",
    saurez: [
      'Reconnaître un message suspect',
      "Choisir des mots de passe solides et activer l'authentification multifacteur",
      'Savoir à qui signaler et que faire ensuite',
    ],
    preuve:
      "J'anime des ateliers de cybersécurité auprès d'apprenants en reconversion : mots de passe, authentification multifacteur, phishing, bonnes pratiques d'usage.",
    format: 'Atelier d\'une matinée, pour 10 personnes.',
  },
  {
    titre: "Analyse de logs et d'alertes avec Wazuh",
    pitch:
      "Lire les alertes de Wazuh et retrouver les événements qui les ont déclenchées.",
    saurez: [
      "Lire une alerte et comprendre pourquoi elle s'est déclenchée",
      'Retrouver les journaux associés',
      "Distinguer une vraie alerte d'un faux positif",
    ],
    preuve:
      "J'enseigne la supervision et la détection (Wazuh, Suricata, Sysmon) dans un parcours d'administration d'infrastructures sécurisées, et j'ai rédigé un atelier public en 11 modules : déploiement de Wazuh, agent Windows, Sysmon, lecture des alertes, analyse d'un hash de malware, règles YARA et Sigma, intégration de Suricata. Ma thèse portait sur la détection d'intrusions et l'analyse des faux positifs.",
    format: '',
  },
  {
    titre: "Ingénierie pédagogique et intégration de l'IA",
    pitch: "Accompagner les équipes qui souhaitent intégrer l'IA générative dans leurs formations.",
    saurez: [
      "Concevoir des briefs (consignes) clairs pour guider l'IA et les apprenants",
      "Créer des activités adaptées au métier des participants",
      "Évaluer les productions réalisées avec l'IA",
    ],
    preuve:
      "J'ai conçu le parcours « Acculturation à l'IA » de Simplon Chambéry : activités tirées du poste de chaque stagiaire, exercices sur une entreprise fictive, grille d'évaluation à trois niveaux. J'ai aussi conçu un parcours complet CDA et assuré la coordination pédagogique à l'école Cifep.",
    format: '',
  },
]

export const recherche = {
  these: {
    titre: 'Anomaly-Based Intrusion Detection in Networks',
    detail:
      'Thèse de doctorat en informatique (réseaux et systèmes distribués), soutenue le 4 juillet 2023. Université de Bretagne Occidentale (Brest) et Université de Béjaïa. Directeurs : David Espes et Kamal Amroun. Laboratoires Lab-STICC et LIMED.',
  },
  points: [
    "Sélection de caractéristiques (wrapper, PCA, chi-carré, ANOVA F-test, information mutuelle).",
    'Comparaison de SVM, Random Forest, XGBoost, KNN, CNN et LSTM sur trois jeux de données réels : NSL-KDD, UNSW-NB15 et CICIDS2017.',
    "Modèle hybride : +12 % de taux de détection des attaques sur NSL-KDD.",
    'Analyse des faux positifs.',
  ],
  publications: [
    {
      titre: 'A new wrapper feature selection model for anomaly-based intrusion detection systems',
      ou: 'International Journal of Security and Networks, 17(2), 2022',
      doi: 'https://doi.org/10.1504/IJSN.2022.123298',
    },
    {
      titre: 'An enhanced approach of the k-means clustering for anomaly-based intrusion detection systems',
      ou: 'International Conference on Computing, Computational Modelling and Applications (ICCMA), 2021',
      doi: 'https://doi.org/10.1109/ICCMA53594.2021.00021',
    },
    {
      titre: 'New wrapper feature selection algorithm for anomaly-based intrusion detection systems',
      ou: 'International Symposium on Foundations and Practice of Security (FPS 2020), actes publiés en 2021',
      doi: 'https://doi.org/10.1007/978-3-030-70881-8_1',
    },
  ],
}

export const enseignement = [
  {
    periode: "À partir du début de l'année 2027",
    poste: 'Modules FM04 et FM06 (à venir)',
    lieu: 'UFA. Statut : prestataire',
    points: [
      'FM04 « Audit de sécurité et conformité » : étude d\'un cas d\'entreprise, recherche de preuves, rédaction d\'un mini-rapport d\'audit.',
      'FM06 « Ethical Hacking et sécurité défensive » : sensibilisation au phishing, analyse d\'alertes avec Wazuh.',
    ],
  },
  {
    periode: "À partir du début de l'année 2027",
    poste: 'Intervention en algorithmique, JavaScript, Node.js et bases de données',
    lieu: 'Université Savoie Mont Blanc',
    points: [
      'Algorithmique, JavaScript, Node.js et bases de données.',
      "Public : professionnels d'entreprise et enseignants en électronique, groupe de 10 participants.",
    ],
  },
  {
    periode: 'Depuis octobre 2025',
    poste: "Formatrice en infrastructures sécurisées, bases de données et développement d'applications",
    lieu: 'Campus Numérique, Les Papeteries, Annecy',
    points: [
      "Promotion Administration d'infrastructures sécurisées : Linux et SSH, OpenLDAP, Samba, PKI, pare-feu nftables, supervision avec Wazuh, Suricata et Sysmon, sauvegarde BorgBackup (stratégie 3-2-1), Docker, GitLab CI.",
      "Promotion AI & Data Engineer, pour des docteurs et chercheurs en reconversion : architecture et sécurisation de bases de données (SQL Server, PostgreSQL, MySQL), gestion des accès et des droits, sauvegarde et restauration.",
      "Parcours concepteur développeur d'applications avec IA : front-end (Vue.js, React), sécurité applicative, agents de codage, LLM en local, RAG.",
    ],
  },
  {
    periode: 'Depuis mars 2025',
    poste: "Formatrice en conception et développement d'applications (CDA)",
    lieu: 'Simplon, Grenoble',
    points: [
      "Formatrice référente. Conception d'un parcours complet CDA et du planning d'une formation CDA Java.",
      'Node.js et Express, API REST, authentification JWT, tests unitaires, sécurité applicative.',
      'React, Git et GitLab CI, intégration et déploiement continus, Docker, méthodes Agile (Scrum, Kanban, user stories).',
    ],
  },
  {
    periode: 'Depuis février 2023 [À COMPLÉTER : 2023 ou 2024]',
    poste: 'Formatrice en développement web et web mobile (DWWM)',
    lieu: 'Simplon, Chambéry',
    points: [
      'HTML, CSS, JavaScript, développement front-end et back-end, bases de données, Git, bonnes pratiques de développement et de sécurité web.',
      "Ateliers pratiques, études de cas, évaluations, suivi des apprenants sur un LMS. Depuis le 23 novembre 2026, parcours « Acculturation à l'IA » de 140 heures.",
    ],
  },
  {
    periode: 'Juin à juillet 2023',
    poste: 'Responsable pédagogique',
    lieu: 'École Cifep, Chambéry',
    points: ['Coordination des activités pédagogiques, du planning et des intervenants.'],
  },
  {
    periode: 'Septembre 2021 à septembre 2022',
    poste: "Attachée temporaire d'enseignement et de recherche en informatique",
    lieu: 'Université de Bretagne Occidentale, Brest',
    points: [
      'Environ 192 heures de TD et de TP : algorithmique, développement web, réseaux (TCP/IP, SDN), sécurité, supervision avec Nagios.',
      "Encadrement et évaluation de projets d'étudiants, mise en place d'environnements de simulation réseau.",
    ],
  },
]

export const realisations = [
  {
    titre: "Parcours « Acculturation à l'IA »",
    resume: 'Simplon Chambéry, du 23 novembre au 18 décembre 2026 (en cours).',
    details: [
      '20 jours, 140 heures (137 h de séquences et 3 h de bilan à mi-parcours), 10 séquences : positionnement, prise de poste, découverte de l\'IA, données et usages responsables, laïcité, système numérique prêt pour l\'IA, IA au quotidien, IA dans mon métier, valorisation des compétences numériques, projet final collectif.',
      "Fil rouge : MecaPrécis, un atelier d'usinage fictif de 45 salariés. Toutes les données d'exercice sont fictives.",
      "Jour 1 : « mon poste en 5 tâches », projet professionnel en trois phrases, jeu de dix cartes « peut-on donner cette information à une IA ? », routine quotidienne de veille.",
      "Évaluation : bilan initial en trois mises en situation, grille à trois niveaux (débute, se débrouille, à l'aise). Les stagiaires sont observés, pas notés.",
    ],
  },
  {
    titre: 'Atelier de sensibilisation au phishing',
    resume: "Pour des apprenants en reconversion : mots de passe, authentification multifacteur, bonnes pratiques.",
    details: [
      "Cette page présente la démarche pédagogique uniquement, sans message d'hameçonnage réaliste.",
    ],
  },
  {
    titre: 'Ingénierie pédagogique',
    resume: 'Conception de parcours, de séquences, d\'ateliers et d\'évaluations.',
    details: [
      'Parcours CDA complet et planning d\'une formation CDA Java, en tant que formatrice référente.',
      "Coordination pédagogique à Cifep : planning, intervenants.",
    ],
  },
  {
    titre: 'Atelier Wazuh : déployer un SIEM et lire ses alertes',
    resume: 'Atelier pratique public en 11 modules, publié sur GitHub.',
    lien: { url: 'https://github.com/meriem31Ya/wazuh-soc-workshop', texte: "Voir l'atelier sur GitHub" },
    details: [
      "Déploiement de Wazuh avec l'appliance officielle sur VirtualBox, configuration réseau, machine Windows 10 surveillée avec son agent.",
      "Installation de Sysmon, génération d'un événement de test et vérification de l'alerte dans le tableau de bord.",
      "Analyse d'un hash de malware, étude d'un domaine et d'une adresse IP, exercice d'écriture de règles YARA et Sigma, intégration de Suricata avec l'agent Wazuh.",
      "Usage pédagogique en laboratoire isolé.",
    ],
  },
  {
    titre: 'Projet DAREST : analyse de logs',
    resume: "Projet de 6 mois : création d'un SOC avec Grafana et la pile ELK. J'ai assuré le prétraitement des données.",
    details: [
      "Contexte : création d'un SOC (centre opérationnel de sécurité) avec Grafana et la pile ELK.",
      'Durée : 6 mois.',
      'Mon rôle : prétraitement des données (journaux d\'événements).',
    ],
  },
  {
    titre: "Tableau de bord d'analyse de logs et de détection d'intrusions avec IA",
    resume: 'Projet personnel, prolongement de ma thèse et de mon enseignement de Wazuh et Suricata.',
    details: [
      "Une démonstration d'analyse de logs avec des données fictives est présentée plus haut.",
    ],
  },
]

export const competences = [
  { groupe: 'Pédagogie', items: ['Conception de parcours, de supports et d\'ateliers', 'Accompagnement individuel', 'Évaluation de la progression', 'LMS : Moodle et plateforme Simplon'] },
  { groupe: 'IA', items: ['IA générative et usages responsables', 'Agents de codage', 'LLM en local', 'RAG', 'Prompt engineering'] },
  { groupe: 'Cybersécurité', items: ['Durcissement Linux et Windows', 'Greenbone, Lynis, Trivy', 'Wazuh, Suricata, Sysmon', 'PKI, OpenLDAP, nftables'] },
  { groupe: 'Développement', items: ['Python', 'Node.js et API REST', 'React', 'Authentification JWT', 'Git et GitLab CI'] },
]

export const certifications = ['Microsoft SC-200 (décembre 2024)', 'Microsoft AZ-900 (août 2024)']

export const formation = [
  {
    periode: '2018 à 2023 [À CONFIRMER : dates, LinkedIn indique aussi 2016 à 2019]',
    titre: 'Doctorat en informatique, spécialité réseaux et systèmes distribués',
    lieu: 'Université de Béjaïa et Université de Bretagne Occidentale (Brest). Soutenance le 4 juillet 2023.',
  },
  {
    periode: '2013 à 2016',
    titre: 'Master 2 en administration et sécurité des réseaux',
    lieu: 'Université de Béjaïa, Algérie. Diplôme reconnu par l\'ENIC-NARIC.',
  },
  {
    periode: '2022 à 2024',
    titre: 'Formation suivie : Data Analyst (400 heures)',
    lieu: 'Global Knowledge, Lyon. Power BI, ETL avec Talend, SQL et NoSQL. Certificat obtenu.',
  },
]
