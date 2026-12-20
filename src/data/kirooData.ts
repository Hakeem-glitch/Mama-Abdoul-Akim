export type Lang = 'fr' | 'en';

export type AudienceSegment = 'pme' | 'ong' | 'oi';

export interface ExpertisePole {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  cta: string;
}

export interface MethodStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface MethodPhase {
  id: string;
  phaseNumber: string;
  phaseLabel: string;
  title: string;
  deliverable: string;
  steps: MethodStep[];
}

export interface AgileCycle {
  id: string;
  step: string;
  title: string;
  detail: string;
  outcome: string;
}

export interface MarketChallenge {
  challenge: string;
  response: string;
}

export interface CollaborationModel {
  id: string;
  title: string;
  cadence: string;
  audience: string;
  description: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  cta: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface RealisationItem {
  id: string;
  number: string;
  title: string;
  client: string;
  year: string;
  category: string;
  categoryLabel: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  impact: string;
  relatedPoleId: string;
}

export interface LocaleContent {
  nav: {
    about: string;
    expertise: string;
    realisations: string;
    method: string;
    plans: string;
    team: string;
    contact: string;
    cta: string;
  };
  hero: {
    headlineLead: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    studioAlt: string;
    metrics: { value: string; label: string }[];
    trustTitle: string;
    partners: { id: string; name: string }[];
    testimonials: { quote: string; author: string; role: string }[];
  };
  essence: {
    kicker: string;
    title: string;
    definition: string;
    commitmentsTitle: string;
    commitments: { number: string; title: string; detail: string }[];
    visionLabel: string;
    visionText: string;
    missionLabel: string;
    missionText: string;
    valuesTitle: string;
    values: { letter: string; name: string; description: string }[];
  };
  market: {
    kicker: string;
    title: string;
    segmentLabel: string;
    segments: { id: AudienceSegment; label: string }[];
    challengesBySegment: Record<AudienceSegment, MarketChallenge[]>;
  };
  expertise: {
    kicker: string;
    title: string;
    subtitle: string;
    heroTitle: string;
    heroIntro: string;
    viewAllCta: string;
    backHomeLabel: string;
    selectPoleHint: string;
    deliverablesLabel: string;
    requestPoleCta: string;
    poles: ExpertisePole[];
    complementaryTitle: string;
    complementary: { title: string; description: string }[];
  };
  realisations: {
    heroTitle: string;
    heroIntro: string;
    allLabel: string;
    viewCaseLabel: string;
    heroSlideCta: string;
    closeLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    deliverablesLabel: string;
    impactLabel: string;
    similarCta: string;
    viewAllCta: string;
    prevSlideLabel: string;
    nextSlideLabel: string;
    items: RealisationItem[];
  };
  method: {
    kicker: string;
    title: string;
    subtitle: string;
    deliverableLabel: string;
    phases: MethodPhase[];
    agileKicker: string;
    agileTitle: string;
    agileSubtitle: string;
    agileCycles: AgileCycle[];
  };
  booster: {
    kicker: string;
    title: string;
    boosterHighlightTitle: string;
    boosterHighlightBody: string;
    boosterFormats: string[];
    plansKicker: string;
    modelsTitle: string;
    modelsSubtitle: string;
    models: CollaborationModel[];
    teamKicker: string;
    teamTitle: string;
    teamSubtitle: string;
    team: TeamMember[];
  };
  contact: {
    kicker: string;
    title: string;
    leadLine1: string;
    leadLine2: string;
    subtitle: string;
    nextSteps: { num: string; title: string; detail: string }[];
    form: {
      orgTypeLabel: string;
      orgTypes: string[];
      polesLabel: string;
      planLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitCta: string;
      requiredNote: string;
      errors: {
        name: string;
        org: string;
        email: string;
        message: string;
      };
      successTitle: string;
      successBody: string;
      resetCta: string;
    };
  };
  footer: {
    signatureLead: string;
    signatureAccent: string;
    signatureEnd: string;
    location: string;
    rights: string;
  };
}

export const ASSETS = {
  logo: '/assets/aistudio/kiroo_logo_clean.png',
  logoWhite: '/assets/aistudio/kiroo_logo_white.png',
  pictogram: '/assets/aistudio/Logo_Kiroo_pictogramme_RS_E20261214-04-04_ac82a5f6.png',
  banner: '/assets/aistudio/Banni_re_facebook_kiroo_E20261214.jpg__1__6b618600.jpeg',
  studio: '/src/assets/images/kiroo_hero_studio_v2_1797767569591.jpg',
  expertise: {
    strategie: '/src/assets/images/expertise_strategy_board_1797766961975.jpg',
    identite: '/src/assets/images/expertise_brand_identity_1797766964111.jpg',
    audiovisuel: '/src/assets/images/expertise_video_photo_1797766964105.jpg',
    digital: '/src/assets/images/expertise_digital_marketing_1797766965503.jpg',
    impression: '/src/assets/images/expertise_print_collateral_1797766965212.jpg',
    evenementiel: '/src/assets/images/expertise_corporate_event_1797766966852.jpg',
    formation: '/src/assets/images/kiroo_hero_studio_v2_1797767569591.jpg',
  } as Record<string, string>,
  realisations: {
    karite: '/src/assets/images/realisation_packaging_karite_1797770143421.jpg',
    forum: '/src/assets/images/realisation_event_summit_1797770143032.jpg',
    cooperatives: '/src/assets/images/realisation_documentary_shoot_1797770145000.jpg',
    horizon: '/src/assets/images/realisation_editorial_report_1797770144659.jpg',
    bioexport: '/src/assets/images/expertise_digital_marketing_1797766965503.jpg',
    studio: '/src/assets/images/kiroo_hero_studio_v2_1797767569591.jpg',
  } as Record<string, string>,
  team: {
    strategy: '/src/assets/images/team_strategy_director_1797260793338.jpg',
    art: '/src/assets/images/team_art_director_1797260795819.jpg',
    audiovisual: '/src/assets/images/team_audiovisual_director_1797260794221.jpg',
    digital: '/src/assets/images/team_digital_lead_1797260795961.jpg',
    operations: '/src/assets/images/team_operations_director_1797260795294.jpg',
  },
};

export const KIROO_CONTENT: Record<Lang, LocaleContent> = {
  fr: {
    nav: {
      about: 'À propos',
      expertise: 'Expertises',
      realisations: 'Réalisations',
      method: 'Méthode',
      plans: 'Formules',
      team: 'Équipe',
      contact: 'Contact',
      cta: 'Démarrer un projet',
    },
    hero: {
      headlineLead: 'Ce qu’on retient,',
      headlineAccent: 'c’est vous !',
      subheadline: 'Agence de communication all-services.',
      primaryCta: 'En savoir plus',
      secondaryCta: 'Explorer les 7 domaines',
      studioAlt: 'Équipe créative Kiroo en studio travaillant sur des supports de marque et production vidéo',
      metrics: [
        { value: '7', label: "Domaines d'expertise" },
        { value: '8', label: 'Étapes clés' },
        { value: '4', label: 'Phases validées' },
        { value: '1', label: 'Guichet unique' },
      ],
      trustTitle: 'Nos partenaires',
      partners: [
        { id: 'agrinord', name: 'AgriNord' },
        { id: 'horizon', name: 'ONG Horizon' },
        { id: 'karite', name: 'Karité Borgou' },
        { id: 'bioexport', name: 'BioExport' },
        { id: 'santenord', name: 'Réseau Santé Nord' },
        { id: 'savoirs', name: 'Savoirs Bénin' },
      ],
      testimonials: [
        {
          quote: 'Kiroo a structuré toute notre image bilingue avec une réactivité rare dans le Nord.',
          author: 'Aminata S.',
          role: 'Directrice, AgriNord',
        },
        {
          quote: 'De la vidéo terrain aux ateliers Kiroo Booster, notre équipe est désormais autonome.',
          author: 'Marc K.',
          role: 'Coordinateur, ONG Horizon',
        },
      ],
    },
    essence: {
      kicker: 'À propos de nous',
      title: 'Kiroo, votre agence de communication all-services',
      definition:
        "Les entreprises et organisations manquent d'une agence de proximité, capable de tout coordonner et de former leurs équipes. Kiroo comble ce vide : une équipe locale, active dans tout le Nord, qui pilote l'ensemble de la chaîne, de la stratégie à la production, et transmet son savoir-faire grâce à Kiroo Booster, en français comme en anglais.",
      commitmentsTitle: 'Pourquoi Kiroo',
      commitments: [
        {
          number: '01',
          title: 'Bilingue FR / EN',
          detail: 'Projets natifs en français et anglais.',
        },
        {
          number: '02',
          title: 'Proximité terrain',
          detail: 'Active dans tout le Nord et à Cotonou.',
        },
        {
          number: '03',
          title: 'All-services',
          detail: 'Un seul guichet de A à Z.',
        },
        {
          number: '04',
          title: 'Autonomisation',
          detail: 'Vos équipes formées avec Kiroo Booster.',
        },
      ],
      visionLabel: '',
      visionText: '',
      missionLabel: '',
      missionText: '',
      valuesTitle: '',
      values: [],
    },
    market: {
      kicker: 'Ancrage terrain',
      title: 'Quatre freins levés',
      segmentLabel: 'Votre profil',
      segments: [
        { id: 'pme', label: 'PME & PMI' },
        { id: 'ong', label: 'ONG & Projets' },
        { id: 'oi', label: 'Organisations Internationales' },
      ],
      challengesBySegment: {
        pme: [
          {
            challenge: 'Agences éloignées',
            response: 'Équipe locale réactive Nord & Cotonou.',
          },
          {
            challenge: 'Barrière export',
            response: 'Supports bilingues prêts pour la région.',
          },
          {
            challenge: 'Prestataires dispersés',
            response: 'Guichet unique stratégie, design, vidéo, print.',
          },
          {
            challenge: 'Outils abandonnés',
            response: 'Coaching Kiroo Booster sur mesure.',
          },
        ],
        ong: [
          {
            challenge: 'Terrain méconnu',
            response: 'Déploiement Borgou, Alibori, Atacora, Donga.',
          },
          {
            challenge: 'Rapports exigeants',
            response: 'Édition soignée et tournage 4K.',
          },
          {
            challenge: 'Logistique lourde',
            response: 'Signalétique, photo/vidéo et presse.',
          },
          {
            challenge: 'Dépendance externe',
            response: 'Ateliers internes pour vos équipes.',
          },
        ],
        oi: [
          {
            challenge: 'Manque de relais local',
            response: 'Studio photo/vidéo 4K interne.',
          },
          {
            challenge: 'Standards bailleurs',
            response: 'Conformité et précision éditoriale.',
          },
          {
            challenge: 'Suivi fragmenté',
            response: 'Méthode 8 étapes et reporting KPI.',
          },
          {
            challenge: 'Pérennité post-projet',
            response: 'Transfert Kiroo Booster durable.',
          },
        ],
      },
    },
    expertise: {
      kicker: 'Guichet unique',
      title: 'Sept domaines d’expertise',
      subtitle: '',
      heroTitle: 'Excellence et simplicité, pour répondre à vos défis',
      heroIntro:
        'La complémentarité de notre équipe pluridisciplinaire, notre ancrage terrain et notre souci d’innover guident chacune des sept expertises que nous déployons pour les PME, ONG et organisations internationales.',
      viewAllCta: 'Découvrir nos expertises',
      backHomeLabel: 'Retour à l’accueil',
      selectPoleHint: 'Prestation',
      deliverablesLabel: 'Livrables clés',
      requestPoleCta: 'Inclure dans mon brief',
      poles: [
        {
          id: 'strategie',
          number: '01',
          title: 'Stratégie et Conseil',
          shortDesc: 'Audit de communication, positionnement de marque, plans stratégiques, campagnes 360°, communication institutionnelle, relations presse et publiques pour PME, ONG et organisations au Bénin.',
          deliverables: [
            'Audit & diagnostic',
            'Plans annuels & campagnes',
            'Communication institutionnelle',
            'Relations presse & publiques',
          ],
          cta: 'Lancer mon audit',
        },
        {
          id: 'identite',
          number: '02',
          title: 'Identité et Design',
          shortDesc: 'Création de logo, charte graphique, branding, identité visuelle, design éditorial, rapports annuels, brochures, packaging et étiquettes produits.',
          deliverables: [
            'Logo & charte graphique',
            'Rapports & brochures',
            'Design inclusif & corporate',
            'Packaging & étiquettes',
          ],
          cta: 'Créer mon identité',
        },
        {
          id: 'audiovisuel',
          number: '03',
          title: 'Vidéo et Photo',
          shortDesc: 'Production audiovisuelle 4K, films institutionnels, documentaires, reportages terrain, motion design, reels réseaux sociaux, photographie produit et portraits corporate.',
          deliverables: [
            'Films & documentaires',
            'Reportages terrain',
            'Motion design & reels',
            'Photos produits & portraits',
          ],
          cta: 'Planifier un tournage',
        },
        {
          id: 'digital',
          number: '04',
          title: 'Digital et Marketing',
          shortDesc: 'Création de sites web et e-commerce, référencement SEO, community management, publicité Google Ads et Meta Ads, WhatsApp Business, stratégie digitale et suivi des KPI.',
          deliverables: [
            'Sites web & e-commerce',
            'Apps & plateformes',
            'Google & WhatsApp Business',
            'Réseaux, Ads & SEO',
          ],
          cta: 'Gagner en visibilité',
        },
        {
          id: 'impression',
          number: '05',
          title: 'Impression',
          shortDesc: 'Imprimerie professionnelle, supports de communication print, cartes de visite, flyers, brochures, kakémonos, banderoles, packaging et signalétique grand format.',
          deliverables: [
            'Cartes, flyers et brochures',
            'Kakémonos et banderoles',
            'Packaging et étiquettes',
            'Signalétique grand format',
          ],
          cta: 'Commander mes supports',
        },
        {
          id: 'evenementiel',
          number: '06',
          title: 'Événementiel',
          shortDesc: 'Organisation de bout-en-bout d’événements professionnels : séminaires, conférences, lancements, habillage de stands, logistique événementielle, couverture photo/vidéo live et relations presse.',
          deliverables: [
            'Habillage de stands et scènes',
            'Organisation et logistique',
            'Couverture photo/vidéo live',
            'Accueil et relations presse',
          ],
          cta: 'Organiser mon événement',
        },
        {
          id: 'formation',
          number: '07',
          title: 'Kiroo Booster',
          shortDesc: 'Formation professionnelle en communication digitale, ateliers pratiques réseaux sociaux, vidéo mobile, outils collaboratifs, coaching dirigeants et renforcement de capacités des équipes.',
          deliverables: [
            'Ateliers digitaux',
            'Coaching dirigeants',
            'Formations sur mesure',
          ],
          cta: 'Former mon équipe',
        },
      ],
      complementaryTitle: '3 services complémentaires',
      complementary: [
        {
          title: 'Concept design',
          description: 'Formats signatures propres à votre marque.',
        },
        {
          title: 'RSE',
          description: 'Valorisation de vos engagements durables.',
        },
        {
          title: 'Advocacy marketing',
          description: 'Vos clients deviennent vos ambassadeurs.',
        },
      ],
    },
    method: {
      kicker: 'Méthodologie',
      title: 'Quatre phases jalonnées de validation',
      subtitle: '',
      deliverableLabel: 'Livrable',
      phases: [
        {
          id: 'immersion',
          phaseNumber: '01',
          phaseLabel: 'Phase 1',
          title: 'Immersion',
          deliverable: 'Audit et cahier des charges.',
          steps: [
            { stepNumber: '01', title: 'Rencontre diagnostic', description: 'Audit marque et digital.' },
            { stepNumber: '02', title: 'Formalisation', description: 'Cahier des charges validé.' },
          ],
        },
        {
          id: 'conception',
          phaseNumber: '02',
          phaseLabel: 'Phase 2',
          title: 'Conception',
          deliverable: 'Pistes créatives validées.',
          steps: [
            { stepNumber: '03', title: 'Brainstorming', description: 'Pistes créatives et stratégiques.' },
            { stepNumber: '04', title: 'Approche & validation', description: 'Validation avant production.' },
          ],
        },
        {
          id: 'production',
          phaseNumber: '03',
          phaseLabel: 'Phase 3',
          title: 'Production',
          deliverable: 'Contrôle qualité et livraison.',
          steps: [
            { stepNumber: '05', title: 'Mise en œuvre', description: 'Création, tournage ou code.' },
            { stepNumber: '06', title: 'Validation', description: 'Contrôle qualité et revue.' },
            { stepNumber: '07', title: 'Livraison', description: 'Remise de vos supports.' },
          ],
        },
        {
          id: 'performance',
          phaseNumber: '04',
          phaseLabel: 'Phase 4',
          title: 'Performance',
          deliverable: 'Bilan KPI et optimisation.',
          steps: [
            { stepNumber: '08', title: 'Suivi et mesure', description: 'Analyse KPI et conseils.' },
          ],
        },
      ],
      agileKicker: 'Agile',
      agileTitle: 'La méthode agile',
      agileSubtitle: 'Itérations rapides et transparentes.',
      agileCycles: [
        {
          id: 'cycles',
          step: '01',
          title: 'Cycles courts',
          detail: 'Versions testables à chaque étape.',
          outcome: 'Rapide',
        },
        {
          id: 'client',
          step: '02',
          title: 'Retours continus',
          detail: 'Vos retours guident chaque sprint.',
          outcome: 'Aligné',
        },
        {
          id: 'priorites',
          step: '03',
          title: 'Priorités flexibles',
          detail: 'Périmètre ajusté, budget maîtrisé.',
          outcome: 'Maîtrisé',
        },
      ],
    },
    booster: {
      kicker: 'Autonomie',
      title: 'Kiroo Booster',
      boosterHighlightTitle: 'Kiroo Booster',
      boosterHighlightBody: 'Vos équipes autonomes sur le terrain.',
      boosterFormats: [
        'Ateliers inter-entreprises',
        'Coaching dirigeants',
        'Renforcement équipes ONG',
      ],
      plansKicker: 'Formules',
      modelsTitle: 'Trois modalités de collaboration',
      modelsSubtitle: '',
      models: [
        {
          id: 'forfait',
          title: 'Prestations au forfait',
          cadence: 'À la mission',
          audience: '',
          description: 'Marque, site web, film ou événement.',
          features: [
            'Diagnostic de l’existant',
            'Stratégie de communication',
            'Identité, site, film 4K ou événement',
            'Cahier des charges et délais garantis',
          ],
          cta: 'Demander un devis',
        },
        {
          id: 'retainer',
          title: 'Accompagnement mensuel',
          cadence: '6 à 12 mois',
          audience: '',
          description: 'Votre équipe communication dédiée.',
          highlighted: true,
          badge: 'Recommandé',
          features: [
            'Diagnostic de l’existant',
            'Stratégie de communication',
            'Équipe multi-domaines dédiée',
            'Réseaux, Ads, SEO & reporting KPI',
          ],
          cta: 'Choisir ce suivi',
        },
        {
          id: 'formations',
          title: 'Formations Kiroo Booster',
          cadence: 'Sur mesure',
          audience: '',
          description: 'Autonomie digitale de vos équipes.',
          features: [
            'Diagnostic de l’existant',
            'Google & WhatsApp Business',
            'Vidéo mobile & coaching dirigeants',
            'Sessions intra-organisation',
          ],
          cta: 'Planifier une session',
        },
      ],
      teamKicker: 'Équipe',
      teamTitle: 'Notre équipe',
      teamSubtitle: '',
      team: [
        {
          id: 'strategy',
          name: 'Amina Bio',
          role: 'Direction Générale & Stratégie',
          avatar: ASSETS.team.strategy,
        },
        {
          id: 'art',
          name: 'Kévin Dossou',
          role: 'Direction Artistique & Design',
          avatar: ASSETS.team.art,
        },
        {
          id: 'audiovisual',
          name: 'Sébastien Orou',
          role: 'Audiovisuel & Production',
          avatar: ASSETS.team.audiovisual,
        },
        {
          id: 'digital',
          name: 'Nadia Toko',
          role: 'Digital & Acquisition',
          avatar: ASSETS.team.digital,
        },
        {
          id: 'operations',
          name: 'Brice Chabi',
          role: 'Finances & Opérations',
          avatar: ASSETS.team.operations,
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Parlons de ce qu’on retient de vous',
      leadLine1: 'Une idée en tête ?',
      leadLine2: 'Discutons-en !',
      subtitle: '',
      nextSteps: [
        { num: '01', title: 'Réception du brief', detail: 'Analyse de vos priorités.' },
        { num: '02', title: 'Rencontre diagnostic', detail: 'Échange sur vos cibles.' },
        { num: '03', title: 'Proposition claire', detail: 'Feuille de route et devis.' },
      ],
      form: {
        orgTypeLabel: 'Organisation',
        orgTypes: ['PME / PMI', 'ONG / Projet', 'Org. Internationale', 'Institution'],
        polesLabel: 'Domaines souhaités',
        planLabel: 'Formule envisagée',
        nameLabel: 'Nom et fonction',
        namePlaceholder: 'Ex. Aminata Bio — Directrice',
        orgLabel: 'Structure',
        orgPlaceholder: 'Ex. AgriNord / ONG Horizon',
        emailLabel: 'E-mail',
        emailPlaceholder: 'nom@organisation.org',
        phoneLabel: 'Téléphone / WhatsApp',
        phonePlaceholder: '+229 01 XX XX XX XX',
        messageLabel: 'Votre besoin',
        messagePlaceholder: 'Objectifs ou livrables...',
        submitCta: 'Envoyer la demande',
        requiredNote: 'Champs obligatoires *',
        errors: {
          name: 'Indiquez votre nom.',
          org: 'Indiquez votre structure.',
          email: 'E-mail invalide.',
          message: 'Précisez votre besoin (10 car. min.).',
        },
        successTitle: 'Demande enregistrée',
        successBody: 'Votre brief est prêt pour la phase d’immersion.',
        resetCta: 'Nouvelle demande',
      },
    },
    footer: {
      signatureLead: 'Ce qu’on retient,',
      signatureAccent: 'c’est vous',
      signatureEnd: ' !',
      location: 'République du Bénin',
      rights: '© 2026 KIROO SARL',
    },
    realisations: {
      heroTitle: 'Nos réalisations',
      heroIntro:
        'Découvrez une sélection de campagnes, identités de marque, productions audiovisuelles, éditions et événements conçus avec nos partenaires au Bénin.',
      allLabel: 'Tout',
      viewCaseLabel: 'Voir le projet',
      heroSlideCta: 'Découvrir la réalisation',
      closeLabel: 'Fermer',
      challengeLabel: 'Enjeu',
      solutionLabel: 'Approche Kiroo',
      deliverablesLabel: 'Livrables',
      impactLabel: 'Résultat',
      similarCta: 'Lancer un projet similaire',
      viewAllCta: 'Voir toutes nos réalisations',
      prevSlideLabel: 'Réalisation précédente',
      nextSlideLabel: 'Réalisation suivante',
      items: [
        {
          id: 'studio-direction',
          number: '01',
          title: 'Direction créative & refonte globale',
          client: 'AgriNord',
          year: '2026',
          category: 'strategie',
          categoryLabel: 'Stratégie & Conseil',
          image: ASSETS.realisations.studio,
          summary:
            'Repositionnement stratégique bilingue et harmonisation complète de la prise de parole institutionnelle et terrain.',
          challenge:
            'Fédérer plusieurs filières sous une voix claire et crédible auprès des partenaires techniques et financiers.',
          solution:
            'Audit d’image, ateliers d’immersion avec la direction, charte éditoriale bilingue et kit opérationnel pour les équipes.',
          deliverables: ['Audit de communication', 'Plateforme de marque', 'Charte éditoriale FR/EN'],
          impact: 'Une identité unifiée adoptée sur l’ensemble des supports commerciaux et institutionnels.',
          relatedPoleId: 'strategie',
        },
        {
          id: 'karite-packaging',
          number: '02',
          title: 'Identité & packaging cosmétique',
          client: 'Karité Borgou',
          year: '2026',
          category: 'identite',
          categoryLabel: 'Identité & Design',
          image: ASSETS.realisations.karite,
          summary:
            'Création d’une ligne d’emballages épurée et premium valorisant le karité brut du Nord Bénin pour l’export.',
          challenge:
            'Se démarquer sur les rayons internationaux avec une esthétique contemporaine tout en restant fidèle à l’origine artisanale.',
          solution:
            'Direction artistique minimaliste, choix de matières nobles, gamme de coffrets rigides et shooting produit en studio.',
          deliverables: ['Direction artistique', 'Design packaging', 'Shooting studio'],
          impact: 'Un positionnement haut de gamme salué dès le lancement auprès des distributeurs.',
          relatedPoleId: 'identite',
        },
        {
          id: 'forum-agrinord',
          number: '03',
          title: 'Scénographie & forum institutionnel',
          client: 'Forum AgriNord',
          year: '2025',
          category: 'evenementiel',
          categoryLabel: 'Événementiel',
          image: ASSETS.realisations.forum,
          summary:
            'Organisation de bout-en-bout d’un sommet annuel réunissant décideurs publics, coopératives et bailleurs internationaux.',
          challenge:
            'Garantir une expérience fluide, une scénographie marquante et une couverture médiatique coordonnée sur deux journées.',
          solution:
            'Conception de scène sur mesure, signalétique complète, gestion technique audio-lumière et captation multi-caméras.',
          deliverables: ['Scénographie & régie', 'Signalétique événementielle', 'Aftermovie officiel'],
          impact: 'Plus de 450 participants accueillis avec un taux de satisfaction remarquable des partenaires.',
          relatedPoleId: 'evenementiel',
        },
        {
          id: 'cooperatives-documentaire',
          number: '04',
          title: 'Film documentaire terrain',
          client: 'Réseau Coopératives',
          year: '2025',
          category: 'audiovisuel',
          categoryLabel: 'Vidéo & Photo',
          image: ASSETS.realisations.cooperatives,
          summary:
            'Tournage immersif au cœur des coopératives agricoles pour documenter l’impact concret des programmes de transformation.',
          challenge:
            'Raconter des histoires humaines authentiques destinées à la fois au plaidoyer institutionnel et aux réseaux sociaux.',
          solution:
            'Équipe légère sur site en lumière naturelle, prises stabilisées 4K, témoignages bilingues et déclinaisons courtes.',
          deliverables: ['Film 4K institutionnel', 'Capsules réseaux sociaux', 'Banque photo HD'],
          impact: 'Des contenus réutilisés sur les conférences bailleurs et la communication digitale annuelle.',
          relatedPoleId: 'audiovisuel',
        },
        {
          id: 'rapport-horizon',
          number: '05',
          title: 'Rapport annuel & édition prestige',
          client: 'ONG Horizon',
          year: '2025',
          category: 'impression',
          categoryLabel: 'Impression',
          image: ASSETS.realisations.horizon,
          summary:
            'Conception éditoriale, mise en page et impression reliée d’un ouvrage bilan mettant en lumière une décennie d’actions.',
          challenge:
            'Rendre des données de terrain complexes agréables à lire et dignes d’une diffusion auprès de ministères et ambassades.',
          solution:
            'Grille typographique rigoureuse, iconographie pleine page, couverture rigide toilée et contrôle qualité presse.',
          deliverables: ['Direction éditoriale', 'Maquette & infographies', 'Impression reliée'],
          impact: 'Un support de référence conservé et partagé lors des réunions stratégiques annuelles.',
          relatedPoleId: 'impression',
        },
        {
          id: 'campagne-bioexport',
          number: '06',
          title: 'Stratégie digitale & lancement',
          client: 'BioExport',
          year: '2026',
          category: 'digital',
          categoryLabel: 'Digital & Marketing',
          image: ASSETS.realisations.bioexport,
          summary:
            'Déploiement d’un écosystème digital orienté visibilité et génération de contacts B2B sur l’Afrique de l’Ouest et l’Europe.',
          challenge:
            'Accroître la notoriété en ligne rapidement tout en maintenant un pilotage transparent de chaque action média.',
          solution:
            'Ligne éditoriale mensuelle, créations social media sur mesure, campagnes sponsorisées ciblées et tableau KPI mensuel.',
          deliverables: ['Calendrier éditorial', 'Créations social media', 'Reporting KPI'],
          impact: 'Une croissance régulière de l’engagement et des demandes de devis qualifiées.',
          relatedPoleId: 'digital',
        },
      ],
    },
  },

  en: {
    nav: {
      about: 'About',
      expertise: 'Expertise',
      realisations: 'Work',
      method: 'Method',
      plans: 'Plans',
      team: 'Team',
      contact: 'Contact',
      cta: 'Start a Project',
    },
    hero: {
      headlineLead: 'What people remember,',
      headlineAccent: 'is you!',
      subheadline: 'All-services communication agency.',
      primaryCta: 'Learn more',
      secondaryCta: 'Explore 7 Domains',
      studioAlt: 'Kiroo creative team in studio reviewing brand boards and 4K video camera equipment',
      metrics: [
        { value: '7', label: 'Expertise Domains' },
        { value: '8', label: 'Key Steps' },
        { value: '4', label: 'Signed Phases' },
        { value: '1', label: 'Single Desk' },
      ],
      trustTitle: 'Our partners',
      partners: [
        { id: 'agrinord', name: 'AgriNord' },
        { id: 'horizon', name: 'Horizon NGO' },
        { id: 'karite', name: 'Karité Borgou' },
        { id: 'bioexport', name: 'BioExport' },
        { id: 'santenord', name: 'North Health Net' },
        { id: 'savoirs', name: 'Savoirs Benin' },
      ],
      testimonials: [
        {
          quote: 'Kiroo structured our entire bilingual brand identity with unmatched responsiveness.',
          author: 'Aminata S.',
          role: 'Director, AgriNord',
        },
        {
          quote: 'From field filming to Kiroo Booster workshops, our internal team now runs independently.',
          author: 'Marc K.',
          role: 'Coordinator, Horizon NGO',
        },
      ],
    },
    essence: {
      kicker: 'About Us',
      title: 'Kiroo, your all-services communication agency',
      definition:
        'Businesses and organizations lack a local agency able to coordinate every step and train their teams. Kiroo fills that gap: a local team active across northern Benin, managing the entire chain from strategy to production while transferring practical skills through Kiroo Booster, in both French and English.',
      commitmentsTitle: 'Why Kiroo',
      commitments: [
        {
          number: '01',
          title: 'Bilingual FR / EN',
          detail: 'Native French and English campaigns.',
        },
        {
          number: '02',
          title: 'Local Proximity',
          detail: 'Active across the North and Cotonou.',
        },
        {
          number: '03',
          title: 'All-services',
          detail: 'One single desk from A to Z.',
        },
        {
          number: '04',
          title: 'Autonomy',
          detail: 'Teams trained via Kiroo Booster.',
        },
      ],
      visionLabel: '',
      visionText: '',
      missionLabel: '',
      missionText: '',
      valuesTitle: '',
      values: [],
    },
    market: {
      kicker: 'Field Anchor',
      title: 'Four bottlenecks solved',
      segmentLabel: 'Your Profile',
      segments: [
        { id: 'pme', label: 'SMEs & Industry' },
        { id: 'ong', label: 'NGOs & Projects' },
        { id: 'oi', label: 'International Organizations' },
      ],
      challengesBySegment: {
        pme: [
          {
            challenge: 'Distant agencies',
            response: 'Local team serving North & Cotonou.',
          },
          {
            challenge: 'Export barriers',
            response: 'Bilingual brand assets built for trade.',
          },
          {
            challenge: 'Scattered vendors',
            response: 'One desk: strategy, design, video, print.',
          },
          {
            challenge: 'Abandoned tools',
            response: 'Custom Kiroo Booster coaching.',
          },
        ],
        ong: [
          {
            challenge: 'No field insight',
            response: 'Borgou, Alibori, Atacora & Donga reach.',
          },
          {
            challenge: 'Complex reporting',
            response: 'Sharp editorial & 4K filming.',
          },
          {
            challenge: 'Event logistics',
            response: 'Signage, photo/video & press.',
          },
          {
            challenge: 'External reliance',
            response: 'In-house team workshops.',
          },
        ],
        oi: [
          {
            challenge: 'No regional partner',
            response: 'In-house 4K photo/video studio.',
          },
          {
            challenge: 'Donor standards',
            response: 'Institutional editorial precision.',
          },
          {
            challenge: 'Fragmented tracking',
            response: '8-step method & KPI reporting.',
          },
          {
            challenge: 'Program continuity',
            response: 'Lasting Kiroo Booster skills.',
          },
        ],
      },
    },
    expertise: {
      kicker: 'Single Desk',
      title: 'Seven expertise domains',
      subtitle: '',
      heroTitle: 'Excellence and simplicity, built for your challenges',
      heroIntro:
        'Our multidisciplinary team, local field presence, and drive to innovate shape all seven expertise domains we deliver for SMEs, NGOs, and international organizations.',
      viewAllCta: 'Explore our expertise',
      backHomeLabel: 'Back to home',
      selectPoleHint: 'Selected',
      deliverablesLabel: 'Core Deliverables',
      requestPoleCta: 'Include in my brief',
      poles: [
        {
          id: 'strategie',
          number: '01',
          title: 'Strategy & Advisory',
          shortDesc: 'Communication audit, brand positioning, strategic planning, 360° campaigns, institutional communication, press relations, and public relations for SMEs, NGOs, and organizations in Benin.',
          deliverables: [
            'Audit & diagnosis',
            'Annual & campaign plans',
            'Institutional communication',
            'Press & public relations',
          ],
          cta: 'Book my audit',
        },
        {
          id: 'identite',
          number: '02',
          title: 'Identity & Design',
          shortDesc: 'Logo design, brand guidelines, visual identity, branding, editorial layout, annual reports, brochures, inclusive design, packaging, and product labels.',
          deliverables: [
            'Logo & brand guidelines',
            'Reports & brochures',
            'Inclusive & corporate design',
            'Packaging & labels',
          ],
          cta: 'Build my brand',
        },
        {
          id: 'audiovisuel',
          number: '03',
          title: 'Video & Photography',
          shortDesc: '4K audiovisual production, corporate films, documentaries, field reporting, motion design, social media reels, product photography, and executive portraits.',
          deliverables: [
            'Corporate films & docs',
            'Field reporting',
            'Motion & social reels',
            'Product & portrait photos',
          ],
          cta: 'Book a shoot',
        },
        {
          id: 'digital',
          number: '04',
          title: 'Digital & Marketing',
          shortDesc: 'Website and e-commerce development, SEO optimization, social media management, Google Ads and Meta Ads, WhatsApp Business, digital strategy, and KPI analytics.',
          deliverables: [
            'Websites & e-commerce',
            'Web apps & platforms',
            'Google & WhatsApp Business',
            'Social, Ads & SEO',
          ],
          cta: 'Grow my visibility',
        },
        {
          id: 'impression',
          number: '05',
          title: 'Print',
          shortDesc: 'Commercial printing, print collateral, business cards, flyers, brochures, roll-ups, banners, custom packaging, and large-format signage.',
          deliverables: [
            'Cards, flyers & brochures',
            'Roll-ups & banners',
            'Packaging & labels',
            'Large-format signage',
          ],
          cta: 'Order print materials',
        },
        {
          id: 'evenementiel',
          number: '06',
          title: 'Events',
          shortDesc: 'End-to-end corporate event management: seminars, conferences, product launches, booth and stage branding, event logistics, live photo/video coverage, and press hosting.',
          deliverables: [
            'Stage & booth branding',
            'Event planning & logistics',
            'Live photo/video coverage',
            'Press & guest hosting',
          ],
          cta: 'Plan my event',
        },
        {
          id: 'formation',
          number: '07',
          title: 'Kiroo Booster',
          shortDesc: 'Professional digital communication training, hands-on social media workshops, mobile video production, business tools, executive coaching, and team capacity building.',
          deliverables: [
            'Digital workshops',
            'Executive coaching',
            'Custom team training',
          ],
          cta: 'Train my team',
        },
      ],
      complementaryTitle: '3 complementary services',
      complementary: [
        {
          title: 'Concept Design',
          description: 'Signature formats unique to your brand.',
        },
        {
          title: 'CSR Advisory',
          description: 'Showcasing your sustainable commitments.',
        },
        {
          title: 'Advocacy Marketing',
          description: 'Turning clients into brand ambassadors.',
        },
      ],
    },
    method: {
      kicker: 'Method',
      title: 'Four phases with formal validation',
      subtitle: '',
      deliverableLabel: 'Deliverable',
      phases: [
        {
          id: 'immersion',
          phaseNumber: '01',
          phaseLabel: 'Phase 1',
          title: 'Immersion',
          deliverable: 'Audit and signed brief.',
          steps: [
            { stepNumber: '01', title: 'Discovery Meeting', description: 'Brand and digital audit.' },
            { stepNumber: '02', title: 'Formalization', description: 'Signed project brief.' },
          ],
        },
        {
          id: 'conception',
          phaseNumber: '02',
          phaseLabel: 'Phase 2',
          title: 'Design',
          deliverable: 'Approved creative direction.',
          steps: [
            { stepNumber: '03', title: 'Brainstorming', description: 'Creative & strategic options.' },
            { stepNumber: '04', title: 'Approval', description: 'Sign-off before production.' },
          ],
        },
        {
          id: 'production',
          phaseNumber: '03',
          phaseLabel: 'Phase 3',
          title: 'Production',
          deliverable: 'QA check and final handover.',
          steps: [
            { stepNumber: '05', title: 'Execution', description: 'Design, 4K shoot, or code.' },
            { stepNumber: '06', title: 'Validation', description: 'Internal QA and review.' },
            { stepNumber: '07', title: 'Delivery', description: 'Final asset handover.' },
          ],
        },
        {
          id: 'performance',
          phaseNumber: '04',
          phaseLabel: 'Phase 4',
          title: 'Performance',
          deliverable: 'KPI review and optimization.',
          steps: [
            { stepNumber: '08', title: 'Measurement', description: 'KPI audit & insights.' },
          ],
        },
      ],
      agileKicker: 'Agile',
      agileTitle: 'Agile delivery',
      agileSubtitle: 'Fast, transparent iterations.',
      agileCycles: [
        {
          id: 'cycles',
          step: '01',
          title: 'Short Cycles',
          detail: 'Testable releases at every step.',
          outcome: 'Fast',
        },
        {
          id: 'client',
          step: '02',
          title: 'Continuous Input',
          detail: 'Your feedback guides each sprint.',
          outcome: 'Aligned',
        },
        {
          id: 'priorites',
          step: '03',
          title: 'Flexible Scope',
          detail: 'Adjustable priorities, fixed budget.',
          outcome: 'Controlled',
        },
      ],
    },
    booster: {
      kicker: 'Autonomy',
      title: 'Kiroo Booster',
      boosterHighlightTitle: 'Kiroo Booster',
      boosterHighlightBody: 'Confident, self-reliant teams on the ground.',
      boosterFormats: [
        'Cross-company workshops',
        'Executive coaching',
        'NGO team capacity building',
      ],
      plansKicker: 'Plans',
      modelsTitle: 'Three collaboration plans',
      modelsSubtitle: '',
      models: [
        {
          id: 'forfait',
          title: 'Fixed-Scope Projects',
          cadence: 'Per project',
          audience: '',
          description: 'Brand, website, 4K film, or event.',
          features: [
            'Audit of existing assets',
            'Communication strategy',
            'Identity, website, 4K film, or event',
            'Locked brief & guaranteed schedule',
          ],
          cta: 'Request Quote',
        },
        {
          id: 'retainer',
          title: 'Monthly Retainer',
          cadence: '6 to 12 months',
          audience: '',
          description: 'Your dedicated monthly comms desk.',
          highlighted: true,
          badge: 'Recommended',
          features: [
            'Audit of existing assets',
            'Communication strategy',
            'Dedicated multi-domain team',
            'Social, Ads, SEO & KPI reports',
          ],
          cta: 'Choose Retainer',
        },
        {
          id: 'formations',
          title: 'Kiroo Booster Training',
          cadence: 'Custom format',
          audience: '',
          description: 'Digital autonomy for your staff.',
          features: [
            'Audit of existing capabilities',
            'Google & WhatsApp Business',
            'Mobile video & executive coaching',
            'In-house team sessions',
          ],
          cta: 'Schedule Session',
        },
      ],
      teamKicker: 'Team',
      teamTitle: 'Our Team',
      teamSubtitle: '',
      team: [
        {
          id: 'strategy',
          name: 'Amina Bio',
          role: 'General Management & Strategy',
          avatar: ASSETS.team.strategy,
        },
        {
          id: 'art',
          name: 'Kévin Dossou',
          role: 'Art Direction & Design',
          avatar: ASSETS.team.art,
        },
        {
          id: 'audiovisual',
          name: 'Sébastien Orou',
          role: 'Audiovisual & Production',
          avatar: ASSETS.team.audiovisual,
        },
        {
          id: 'digital',
          name: 'Nadia Toko',
          role: 'Digital & Acquisition',
          avatar: ASSETS.team.digital,
        },
        {
          id: 'operations',
          name: 'Brice Chabi',
          role: 'Finance & Operations',
          avatar: ASSETS.team.operations,
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Let’s shape what people remember about you',
      leadLine1: 'Have a project in mind?',
      leadLine2: 'Let’s talk!',
      subtitle: '',
      nextSteps: [
        { num: '01', title: 'Brief Review', detail: 'Analyze your priorities.' },
        { num: '02', title: 'Discovery Session', detail: 'Align on your targets.' },
        { num: '03', title: 'Clear Proposal', detail: 'Tailored roadmap & quote.' },
      ],
      form: {
        orgTypeLabel: 'Organization',
        orgTypes: ['SME / Industry', 'NGO / Project', 'Intl. Organization', 'Institution'],
        polesLabel: 'Relevant Domains',
        planLabel: 'Preferred Plan',
        nameLabel: 'Name & Role',
        namePlaceholder: 'e.g. Aminata Bio — Director',
        orgLabel: 'Organization Name',
        orgPlaceholder: 'e.g. AgriNord / Horizon NGO',
        emailLabel: 'Work Email',
        emailPlaceholder: 'name@organization.org',
        phoneLabel: 'Phone / WhatsApp',
        phonePlaceholder: '+229 01 XX XX XX XX',
        messageLabel: 'Your Needs',
        messagePlaceholder: 'Goals or deliverables...',
        submitCta: 'Send Request',
        requiredNote: 'Required fields *',
        errors: {
          name: 'Enter your name.',
          org: 'Enter your organization.',
          email: 'Invalid email.',
          message: 'Describe your needs (10 chars min.).',
        },
        successTitle: 'Request saved',
        successBody: 'Your brief is ready for our Immersion session.',
        resetCta: 'New request',
      },
    },
    footer: {
      signatureLead: 'What people remember,',
      signatureAccent: 'is you',
      signatureEnd: '!',
      location: 'Republic of Benin',
      rights: '© 2026 KIROO SARL',
    },
    realisations: {
      heroTitle: 'Our work',
      heroIntro:
        'Explore a curated selection of brand identities, campaigns, documentary productions, editorial editions, and summits crafted with our partners in Benin.',
      allLabel: 'All',
      viewCaseLabel: 'View project',
      heroSlideCta: 'Explore project',
      closeLabel: 'Close',
      challengeLabel: 'Challenge',
      solutionLabel: 'Kiroo Approach',
      deliverablesLabel: 'Deliverables',
      impactLabel: 'Outcome',
      similarCta: 'Start a similar project',
      viewAllCta: 'View all our work',
      prevSlideLabel: 'Previous project',
      nextSlideLabel: 'Next project',
      items: [
        {
          id: 'studio-direction',
          number: '01',
          title: 'Creative direction & full rebrand',
          client: 'AgriNord',
          year: '2026',
          category: 'strategie',
          categoryLabel: 'Strategy & Advisory',
          image: ASSETS.realisations.studio,
          summary:
            'Bilingual strategic repositioning and unified institutional voice across field and executive communications.',
          challenge:
            'Unite multiple agricultural value chains under one credible message for technical and financial partners.',
          solution:
            'Image audit, leadership immersion workshops, bilingual editorial guidelines, and team-ready communication toolkits.',
          deliverables: ['Communication audit', 'Brand platform', 'FR/EN editorial guide'],
          impact: 'A cohesive identity adopted across all institutional and commercial touchpoints.',
          relatedPoleId: 'strategie',
        },
        {
          id: 'karite-packaging',
          number: '02',
          title: 'Identity & skincare packaging',
          client: 'Karité Borgou',
          year: '2026',
          category: 'identite',
          categoryLabel: 'Identity & Design',
          image: ASSETS.realisations.karite,
          summary:
            'Minimalist export-ready packaging line elevating raw shea butter from northern Benin.',
          challenge:
            'Stand out on international shelves with contemporary minimalism while honoring artisanal provenance.',
          solution:
            'Refined art direction, tactile matte stocks, rigid gift boxes, and natural-light studio product photography.',
          deliverables: ['Art direction', 'Packaging design', 'Studio photography'],
          impact: 'Premium shelf positioning warmly received by launch distributors.',
          relatedPoleId: 'identite',
        },
        {
          id: 'forum-agrinord',
          number: '03',
          title: 'Stage design & institutional forum',
          client: 'AgriNord Forum',
          year: '2025',
          category: 'evenementiel',
          categoryLabel: 'Events',
          image: ASSETS.realisations.forum,
          summary:
            'End-to-end production of an annual summit gathering public leaders, cooperatives, and international donors.',
          challenge:
            'Deliver a seamless two-day experience with bold staging and coordinated multi-channel media coverage.',
          solution:
            'Custom geometric stage design, full venue signage, AV direction, and multi-camera coverage.',
          deliverables: ['Stage & production', 'Event signage', 'Official aftermovie'],
          impact: 'Over 450 attendees welcomed with standout partner feedback.',
          relatedPoleId: 'evenementiel',
        },
        {
          id: 'cooperatives-documentaire',
          number: '04',
          title: 'Field documentary production',
          client: 'Cooperative Network',
          year: '2025',
          category: 'audiovisuel',
          categoryLabel: 'Video & Photography',
          image: ASSETS.realisations.cooperatives,
          summary:
            'On-location filming inside agricultural cooperatives documenting real-world impact across processing programs.',
          challenge:
            'Tell authentic human stories suitable for both donor advocacy and digital channels.',
          solution:
            'Agile crew shooting in natural light, stabilized 4K visuals, bilingual interviews, and social cutdowns.',
          deliverables: ['4K institutional film', 'Social cutdowns', 'HD photo library'],
          impact: 'Visual assets reused across donor briefings and annual digital campaigns.',
          relatedPoleId: 'audiovisuel',
        },
        {
          id: 'rapport-horizon',
          number: '05',
          title: 'Annual report & hardcover edition',
          client: 'Horizon NGO',
          year: '2025',
          category: 'impression',
          categoryLabel: 'Print',
          image: ASSETS.realisations.horizon,
          summary:
            'Editorial design, layout, and clothbound print production celebrating a decade of field impact.',
          challenge:
            'Make dense field results effortless to read and worthy of ministries and embassies.',
          solution:
            'Structured typographic grid, full-bleed documentary photography, linen hardcover, and press-check QA.',
          deliverables: ['Editorial direction', 'Layout & infographics', 'Hardcover print'],
          impact: 'A flagship publication shared during key annual stakeholder meetings.',
          relatedPoleId: 'impression',
        },
        {
          id: 'campagne-bioexport',
          number: '06',
          title: 'Digital strategy & launch campaign',
          client: 'BioExport',
          year: '2026',
          category: 'digital',
          categoryLabel: 'Digital & Marketing',
          image: ASSETS.realisations.bioexport,
          summary:
            'Digital ecosystem engineered for visibility and qualified B2B inquiries across West Africa and Europe.',
          challenge:
            'Grow online awareness quickly while maintaining transparent performance tracking on every campaign.',
          solution:
            'Monthly content calendar, bespoke social assets, targeted paid campaigns, and monthly KPI reporting.',
          deliverables: ['Editorial calendar', 'Social media design', 'KPI reporting'],
          impact: 'Consistent engagement growth and qualified commercial inquiries.',
          relatedPoleId: 'digital',
        },
      ],
    },
  },
};
