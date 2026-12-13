// =====================================================================
//  Liste des séminaires du laboratoire LABMIA-SI
//  Pour ajouter un séminaire : copier un bloc { ... }, le coller en haut
//  de la liste et modifier les champs. Mettre l'affiche dans le dossier
//  "affiches" sous le nom AAAA-MM-JJ.pdf (+ AAAA-MM-JJ.jpg pour la vignette).
//  type : "seminaire", "conference" ou "evenement"
//  theme : "crypto", "numerique", "ia", "optim", "geo" ou "maths"
// =====================================================================
const SEMINAIRES = [
  {
    date: "2026-12-17", heure: "11:00", type: "seminaire", theme: "numerique",
    intervenant: "Mr. Anas EL HACHIMI",
    affiliation: "CEA Cadarache, France",
    titre: "Tensors: From Data Recovery to Multiscale PDEs",
    resume: "Many scientific problems involve objects that are too large to store or compute with directly, yet retain a strong multidimensional structure. Tensor decompositions offer a language for exploiting this structure. This seminar follows that idea through two settings: recovering information from data and resolving fine scales in partial differential equations.\n\nWe first build the necessary tensor vocabulary, then introduce the t-product and tensor singular value decomposition. A medical-image example motivates a sequence of increasingly refined questions: how can we fill in missing entries, remove corruptions, and retain only the most informative components? Tensor completion, robust denoising, and partial tensor SVD answer these questions; nonnegative tensor factorization then provides a way to identify constituents in hyperspectral data.\n\nThe second part considers a multiscale elliptic equation whose oscillatory coefficients require a prohibitively fine grid for full-field simulation. Quantized Tensor Trains (QTT) represent such a grid compactly, but compression by itself does not ensure a stable solver. We explain how the ranks of matrix product states behave under sums and products, and how a Helmholtz–Leray formulation yields a stable QTT approach with manageable operator ranks. The two parts illustrate a common principle: effective tensor methods depend as much on choosing the right mathematical formulation as on compressing the resulting arrays."
  },
  {
    date: "2026-07-16", heure: "14:00", type: "evenement", theme: "maths",
    intervenant: "Hajar DKHISSI · Issame AHIZOUNE · Omar RHOUNI",
    affiliation: "FS Rabat (UM5) · FS Kénitra (UIT)",
    titre: "Demi-journée scientifique de clôture du séminaire hebdomadaire",
    resume: "Demi-journée consacrée aux échanges scientifiques et aux perspectives de recherche en mathématiques, leurs applications et en informatique.\n\n• Hajar DKHISSI (FS Rabat, UM5) : On Fractional Solutions of the Fractional-Order Hermite Equation\n• Issame AHIZOUNE (FS Kénitra, UIT) : Réalisation spectrale des espaces poly-Bargmann bicomplexes\n• Omar RHOUNI (FS Rabat, UM5) : Recent Advances in Numerical Approaches to Polynomial Interpolation"
  },
  {
    date: "2026-07-09", heure: "14:30", type: "seminaire", theme: "ia",
    intervenant: "Mr. Rachid KARRA",
    affiliation: "École Supérieure de Technologie, EST Salé",
    titre: "Introduction aux réseaux de neurones convolutifs (CNN)",
    resume: ""
  },
  {
    date: "2026-07-02", heure: "14:30", type: "seminaire", theme: "crypto",
    intervenant: "Mme Meryem CHERKAOUI SEMMOUNI",
    affiliation: "École nationale des sciences appliquées de Fès",
    titre: "Attaque basée sur LLL appliquée à RSA",
    resume: ""
  },
  {
    date: "2026-06-25", heure: "14:30", type: "seminaire", theme: "optim",
    intervenant: "Mme Chaymaa BENEICH",
    affiliation: "Faculté des Sciences de Rabat, Université Mohammed V",
    titre: "Résolution des problèmes de routage de véhicules multi-compartiments dans des environnements statiques et dynamiques",
    resume: "Cette présentation porte sur les problèmes de routage de véhicules multi-compartiments, qui visent à optimiser la distribution de plusieurs types de produits transportés simultanément dans des compartiments distincts. Une première approche basée sur un algorithme Hybrid Simulated Annealing (HSA) est proposée pour le contexte statique. Cette approche intègre une méthode de génération de solution initiale et des mécanismes de recherche locale permettant d'améliorer la qualité des solutions obtenues. Dans un second temps, le problème est étendu à un environnement dynamique où les demandes et les conditions de transport peuvent évoluer au cours du temps. Pour ce contexte, une approche Hybrid Adaptive Variable Neighborhood Search (HAVNS) est développée afin de s'adapter efficacement aux changements de l'environnement. Les résultats obtenus mettent en évidence la performance des approches proposées dans différents scénarios de routage."
  },
  {
    date: "2026-06-18", heure: "14:30", type: "seminaire", theme: "geo",
    intervenant: "Pr. Ali OUADFEL",
    affiliation: "Faculté des Sciences, Université Mohammed V de Rabat",
    titre: "Algèbres de Lie symplectiques et de Lie-Frobenius. Liens avec la géométrie symplectique. Exemple du groupe affine",
    resume: ""
  },
  {
    date: "2026-06-11", heure: "14:30", type: "seminaire", theme: "numerique",
    intervenant: "Mme Salma OUAHIDI",
    affiliation: "Faculté des Sciences de Rabat, Université Mohammed V",
    titre: "Tensor Lagrange Interpolation",
    resume: "Tensors have become increasingly relevant in numerical analysis, here we develop the Lagrange tensor interpolation. We define tensorial jordanisation which gives us a practical method to calculate the coefficients of our tensor interpolating polynomial. We use the T-product and develop a new product which is most suitable for our work, we determine the coefficients of our interpolating polynomial as well as give the expression of the Lagrange tensor interpolating polynomial. Furthermore, we will give examples of the effectiveness of this method in interpolating tensorial functions."
  },
  {
    date: "2026-06-04", heure: "14:30", type: "seminaire", theme: "numerique",
    intervenant: "Mr. Mohammed ERRACHID",
    affiliation: "Centre Régional des Métiers de l'Éducation et de la Formation (CRMEF Rabat)",
    titre: "Control of a Polynomial Interpolation Curve",
    resume: "In this seminar, we focus on interpolation curves viewed as Bézier curves. The main objective is to construct control points from interpolation points. A historical overview of the De Casteljau algorithm together with several numerical applications and geometric illustrations will also be presented."
  },
  {
    date: "2026-04-23", heure: "14:30", type: "seminaire", theme: "crypto",
    intervenant: "Mr. Rida ABDELHAKIM",
    affiliation: "Faculté des Sciences, Université Mohammed V de Rabat",
    titre: "Module-Lattice-Based Key-Encapsulation Mechanism",
    resume: "A key-encapsulation mechanism (KEM) is a set of algorithms that, under certain conditions, can be used by two parties to establish a shared secret key over a public channel. A shared secret key that is securely established using a KEM can then be used with symmetric-key cryptographic algorithms to perform basic tasks in secure communications, such as encryption and authentication. The security of ML-KEM is related to the computational difficulty of the Module Learning with Errors problem. At present, ML-KEM is believed to be secure, even against adversaries who possess a quantum computer. In this presentation, we will provide a breakdown of this algorithm, focusing on its security and efficiency."
  },
  {
    date: "2026-04-09", heure: "14:30", type: "conference", theme: "crypto",
    intervenant: "Charles BARRÉ · Matteo GOBBÉ",
    affiliation: "Académie militaire de Saint-Cyr Coëtquidan, France",
    titre: "Keccak optimization for ARM Cortex M55 · A Contribution to Robust Steganography from Large Language Models",
    resume: "Conférence scientifique à deux voix.\n\n• Charles Barré : Keccak optimization for ARM Cortex M55\n• Matteo Gobbé : A Contribution to Robust Steganography from Large Language Models\n\nDes attestations officielles ont été délivrées aux participants ayant assisté à l'intégralité de la conférence."
  },
  {
    date: "2026-04-02", heure: "14:30", type: "seminaire", theme: "ia",
    intervenant: "Mme Karima EL HACHIMI",
    affiliation: "Faculté des Sciences, Université Mohammed V de Rabat",
    titre: "SV2LSTM: A credit card fraud detection model based on optimized Long Short-Term Memory",
    resume: "Credit card fraud has an exponential increase with the explosion of modern technologies and the global communication superhighways leading to disastrous financial losses and sensitive data breaches. Building a secure credit card fraud detection system is still an important concern in the modern payment industry. The crux of credit card transactions lies in the high false positive/negative rates and significantly unbalanced datasets. This study provides a new approach based on optimized feature selection and an improved sequential hybridization of soft voting and Autoencoder–Long Short-Term Memory (LSTM), named Soft voting to LSTM (SV2LSTM). It first applies an optimized soft voting ensemble of five base learners to generate trustworthy meta-level features, which are compressed via an Autoencoder and then processed by an optimized LSTM to model temporal dependencies and dynamic transaction behaviors. The results demonstrated outstanding performance regardless of the datasets, achieving 99.99% to 100% accuracy, 99.99% to 100% precision, and 1.00 recall."
  },
  {
    date: "2026-04-01", heure: "14:30", type: "conference", theme: "geo",
    intervenant: "Pr. Nelson José RODRIGUES FAUSTINO",
    affiliation: "Department of Mathematics, University of Aveiro, Portugal (CIDMA)",
    titre: "Hypercomplex Paley-Wiener Theorems: from Hardy Spaces to Spectral Bandwidth",
    resume: "Conférence du Professeur Nelson José Rodrigues Faustino, chercheur au département de mathématiques de l'Université d'Aveiro (Portugal) et titulaire de la chaire CIDMA en analyse hypercomplexe. Mercredi 1er avril 2026, salle des séminaires du département de mathématiques."
  },
  {
    date: "2026-03-26", heure: "14:30", type: "seminaire", theme: "crypto",
    intervenant: "Mr. Abdessamad ESSABAR",
    affiliation: "Faculté des Sciences, Université Mohammed V de Rabat",
    titre: "Falcon, a Post-Quantum Cryptographic Signature Algorithm",
    resume: ""
  },
  {
    date: "2026-02-19", heure: "14:30", type: "seminaire", theme: "crypto",
    intervenant: "Pr. El Mamoun SOUIDI",
    affiliation: "Faculté des Sciences, Université Mohammed V de Rabat",
    titre: "Applications des courbes elliptiques en cryptographie",
    resume: ""
  },
  {
    date: "2026-02-12", heure: "14:30", type: "seminaire", theme: "numerique",
    intervenant: "Mr. Omar RHOUNI",
    affiliation: "Faculté des Sciences, Université Mohammed V de Rabat",
    titre: "What news about polynomial interpolation",
    resume: "Polynomial interpolation is a fundamental tool in numerical analysis and approximation theory, with applications in fields as diverse as scientific computing, signal processing, and data science. This seminar will begin with a concise overview of the classical framework, revisiting the theoretical foundations of existence, uniqueness, and error analysis for polynomial interpolants, alongside a discussion of well-known challenges. We will then present recent advances in the field, with a particular emphasis on our own contributions to the Birkhoff interpolation problem. These contributions include new results on numerical stability and new recursive computational algorithms for constructing both univariate interpolants in high-dimensional settings and multivariate interpolants on structured nodes. A synthesis will provide a comparative analysis of the algorithmic complexity of the proposed methods. The seminar will conclude with an outline of current research questions, aiming to stimulate discussion on future directions in interpolation theory."
  },
  {
    date: "2026-01-22", heure: "15:00", type: "seminaire", theme: "ia",
    intervenant: "Mme Hanin CHARIFA",
    affiliation: "Institut National des Postes et Télécommunications (INPT Rabat)",
    titre: "AI-Driven Detection of XSS Attacks: Analysis, Evaluation, and Challenges",
    resume: "The rapid expansion of web applications has been accompanied by a growing landscape of security threats, among which injection attacks, particularly Cross-Site Scripting (XSS), remain highly prevalent and dangerous. Traditional defense mechanisms, including rule-based and signature-based detection systems, have shown limitations in addressing the evolving complexity of modern web attacks. Recent advancements in machine learning (ML) have introduced promising alternatives for enhancing web security. In this seminar, we present an extended analysis of XSS attack detection, covering attack categories, existing defense strategies, and the role of intelligent systems in mitigating such threats. We compare state-of-the-art ML-based detection techniques, examining their strengths, limitations, and practical challenges. Furthermore, we introduce a two-phase assessment system for evaluating ML-based XSS detection models: the first phase analyzes the model architecture, and the second tests generalization performance using unseen datasets."
  }
];

const CONFIG = {
  lieu: "Salle des séminaires, Département de Mathématiques, Faculté des Sciences de Rabat",
  formulaire: "https://forms.gle/UJT5LQH1Dc7dMWY3A",
  responsable: "Pr. Abdelouahed ALLA HAMOU",
  email: "a.hamou@um5r.ac.ma"
};
