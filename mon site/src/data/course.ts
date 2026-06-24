export interface Lesson {
  id: string;
  partId: number;
  lessonNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  content: string;
  proTip: string;
  mistake: string;
  quiz: { question: string; options: string[]; correctIndex: number }[];
}

export interface Part {
  id: number;
  title: string;
  emoji: string;
  color: string;
  difficulty: string;
  estimatedTime: string;
  description: string;
  icon: string;
  lessons: Lesson[];
}

const parts: Part[] = [
  {
    id: 1,
    title: "Fondamentaux de la Vente Digitale",
    emoji: "📘",
    color: "#00D4FF",
    difficulty: "Débutant",
    estimatedTime: "8h",
    description: "Maîtrisez les bases essentielles de la vente en ligne et construisez des fondations solides pour votre business digital.",
    icon: "BookOpen",
    lessons: [
      {
        id: "1-1", partId: 1, lessonNumber: 1,
        title: "Introduction à la vente digitale",
        subtitle: "Qu'est-ce que c'est ?",
        duration: "12:34",
        content: `La vente digitale représente l'ensemble des techniques et stratégies permettant de commercialiser des produits ou services via les canaux numériques. Contrairement à la vente traditionnelle, elle exploite la puissance d'Internet pour atteindre une audience mondiale, 24h/24 et 7j/7.

## Pourquoi la vente digitale est-elle incontournable ?

En 2024, plus de 5,3 milliards de personnes utilisent Internet dans le monde. Ce chiffre astronomique représente un marché potentiel sans précédent dans l'histoire du commerce. La vente digitale n'est plus une option — c'est une nécessité pour tout entrepreneur qui souhaite prospérer.

## Les avantages clés de la vente digitale

**1. Accessibilité mondiale** : Votre boutique est ouverte partout, tout le temps. Un client au Japon peut acheter votre produit pendant que vous dormez en France.

**2. Coûts réduits** : Pas de loyer commercial, pas de stock physique obligatoire, pas d'équipe de vente sur le terrain. Les barrières à l'entrée n'ont jamais été aussi basses.

**3. Mesurabilité totale** : Chaque clic, chaque visite, chaque achat est traçable. Vous pouvez optimiser votre stratégie en temps réel grâce aux données.

**4. Scalabilité** : Passer de 10 à 10 000 clients ne nécessite pas de multiplier vos ressources par 1 000. La technologie scale pour vous.

**5. Personnalisation** : Grâce aux données, vous pouvez offrir une expérience unique à chaque client, augmentant drastiquement vos taux de conversion.

## Les composantes de la vente digitale

La vente digitale repose sur un écosystème complet :
- **Le trafic** : Comment attirer des visiteurs qualifiés
- **La conversion** : Comment transformer ces visiteurs en clients
- **La fidélisation** : Comment garder vos clients et maximiser leur valeur à vie
- **L'automatisation** : Comment systématiser vos processus pour gagner en efficacité

## Le marché en chiffres

Le e-commerce mondial a dépassé les 6 000 milliards de dollars en 2023. Les experts prévoient une croissance continue de 10-15% par an. Le marché du marketing digital pèse à lui seul plus de 600 milliards de dollars.

Ces chiffres ne sont pas là pour impressionner, mais pour vous montrer l'immensité de l'opportunité qui s'offre à vous en tant qu'entrepreneur digital.`,
        proTip: "Commencez par vendre un seul produit à une seule audience. La spécialisation est votre meilleur allié au départ. Les entrepreneurs qui essaient de tout vendre à tout le monde échouent systématiquement.",
        mistake: "Ne pas valider son idée avant de construire. Trop d'entrepreneurs passent des mois à développer un produit que personne ne veut. Testez d'abord la demande avec un MVP (Minimum Viable Product).",
        quiz: [
          { question: "Quel est l'avantage principal de la vente digitale par rapport à la vente physique ?", options: ["Le prix est toujours plus bas", "L'accessibilité mondiale 24/7", "Les produits sont de meilleure qualité", "Il n'y a pas de concurrence"], correctIndex: 1 },
          { question: "Combien de personnes utilisent Internet dans le monde en 2024 ?", options: ["2 milliards", "3,5 milliards", "5,3 milliards", "8 milliards"], correctIndex: 2 },
          { question: "Quel est le premier pilier de la vente digitale ?", options: ["Le design du site", "Le trafic qualifié", "Le logo de la marque", "Le service client"], correctIndex: 1 },
        ],
      },
      {
        id: "1-2", partId: 1, lessonNumber: 2,
        title: "L'évolution du commerce",
        subtitle: "Du physique au digital",
        duration: "15:22",
        content: `Le commerce a connu une transformation radicale en moins de 30 ans. Comprendre cette évolution est essentiel pour saisir les opportunités actuelles et anticiper les tendances futures.

## L'ère pré-Internet (avant 1995)

Le commerce reposait exclusivement sur les points de vente physiques. Pour vendre, il fallait un local, du stock, des vendeurs, et une zone de chalandise limitée. Le marketing se faisait via la publicité traditionnelle : TV, radio, presse, affichage.

Les coûts d'entrée étaient astronomiques. Lancer un commerce nécessitait des dizaines de milliers d'euros minimum. Seuls les entrepreneurs disposant de capital pouvaient se lancer.

## La naissance du e-commerce (1995-2005)

Amazon a été fondé en 1994 dans un garage. eBay a suivi en 1995. Ces pionniers ont prouvé qu'on pouvait vendre en ligne. Mais à cette époque, créer un site e-commerce coûtait une fortune et nécessitait des compétences techniques avancées.

Les consommateurs étaient méfiants : payer en ligne semblait risqué. PayPal (fondé en 1998) a contribué à démocratiser le paiement en ligne en offrant une couche de sécurité.

## L'ère des plateformes (2005-2015)

Shopify (2006), Stripe (2010), et d'autres plateformes ont démocratisé le e-commerce. Plus besoin d'être développeur pour ouvrir une boutique en ligne. Les réseaux sociaux (Facebook 2004, Instagram 2010) ont créé de nouveaux canaux de vente.

Le smartphone a tout changé. Avec l'iPhone (2007) et l'App Store (2008), le commerce mobile est devenu une réalité. Les consommateurs pouvaient acheter n'importe où, n'importe quand.

## L'ère actuelle : le commerce conversationnel (2015-aujourd'hui)

Nous vivons l'ère du social commerce, du live shopping, et de l'intelligence artificielle. Les frontières entre contenu et commerce s'estompent. Un créateur TikTok peut vendre directement depuis ses vidéos.

L'IA révolutionne la personnalisation, les chatbots, et même la création de contenu marketing. Les outils no-code permettent à quiconque de créer des systèmes de vente sophistiqués.

## Ce que cela signifie pour vous

L'opportunité n'a jamais été aussi grande. Les barrières techniques et financières sont tombées. Ce qui fait la différence aujourd'hui, c'est la stratégie, la compréhension du client, et la capacité à créer de la valeur. C'est exactement ce que cette formation va vous enseigner.`,
        proTip: "Étudiez l'histoire des entreprises qui ont réussi la transition digitale (Nike, Disney, etc.). Leurs stratégies contiennent des leçons précieuses applicables à votre échelle.",
        mistake: "Penser que la vente digitale va remplacer totalement la vente physique. Les deux sont complémentaires. La stratégie omnicanale (online + offline) est souvent la plus performante.",
        quiz: [
          { question: "En quelle année Amazon a-t-il été fondé ?", options: ["1990", "1994", "1998", "2002"], correctIndex: 1 },
          { question: "Quelle innovation a rendu le paiement en ligne plus sûr ?", options: ["Bitcoin", "PayPal", "Apple Pay", "Visa"], correctIndex: 1 },
          { question: "Qu'est-ce que le social commerce ?", options: ["Vendre dans un magasin", "Vendre via les réseaux sociaux", "Le commerce équitable", "La vente entre amis"], correctIndex: 1 },
        ],
      },
      {
        id: "1-3", partId: 1, lessonNumber: 3,
        title: "Les piliers de la vente en ligne",
        subtitle: "Confiance, Valeur, Conversion",
        duration: "18:45",
        content: `Toute vente digitale réussie repose sur trois piliers fondamentaux. Sans l'un d'entre eux, votre business s'effondrera. Maîtrisez ces trois piliers et vous aurez une machine à vendre inarrêtable.

## Pilier 1 : La Confiance

Sur Internet, votre client ne peut pas toucher le produit, regarder le vendeur dans les yeux, ou vérifier la qualité avant d'acheter. La confiance est donc la monnaie la plus précieuse du digital.

**Comment construire la confiance :**
- **Preuve sociale** : Avis clients, témoignages vidéo, nombre de clients satisfaits
- **Autorité** : Contenu expert, certifications, médias, partenariats
- **Transparence** : Politique de retour claire, prix sans surprise, CGV accessibles
- **Professionnalisme** : Design soigné, site rapide, service client réactif
- **Garantie** : Satisfait ou remboursé, essai gratuit, garantie de résultat

Une étude de Nielsen montre que 92% des consommateurs font confiance aux recommandations de leurs pairs plus qu'à toute autre forme de publicité.

## Pilier 2 : La Valeur

La valeur perçue de votre offre doit largement dépasser son prix. Si votre client a l'impression de faire une bonne affaire, la vente est presque garantie.

**Les types de valeur :**
- **Valeur fonctionnelle** : Le produit résout un problème concret
- **Valeur émotionnelle** : Le produit fait ressentir quelque chose (fierté, sécurité, plaisir)
- **Valeur sociale** : Le produit confère un statut ou une appartenance
- **Valeur éducative** : Le produit enseigne quelque chose de précieux

**Comment augmenter la valeur perçue :**
- Ajoutez des bonus exclusifs
- Créez de la rareté (édition limitée, places limitées)
- Montrez le "avant/après" de vos clients
- Décomposez la valeur totale (cette formation vaut 2 000€, vous l'obtenez pour 297€)

## Pilier 3 : La Conversion

Le trafic sans conversion, c'est comme un magasin avec des visiteurs qui regardent mais n'achètent jamais. La conversion est l'art de transformer l'intérêt en action.

**Les leviers de conversion :**
- **CTA clairs** : Un seul appel à l'action par page, visible et convaincant
- **Urgence** : Offre limitée dans le temps, stock limité
- **Friction minimale** : Processus d'achat simple (3 clics maximum)
- **Social proof en temps réel** : "15 personnes regardent ce produit"
- **Remarketing** : Relancer ceux qui ont abandonné leur panier

Le taux de conversion moyen en e-commerce est de 2-3%. Les meilleurs atteignent 10-15%. La différence ? L'optimisation obsessionnelle de ces trois piliers.`,
        proTip: "Concentrez 80% de vos efforts sur la confiance au début. Un site qui inspire confiance avec un produit moyen vendra toujours mieux qu'un produit génial sur un site douteux.",
        mistake: "Négliger le mobile. Plus de 60% du trafic web est mobile. Si votre expérience d'achat mobile est médiocre, vous perdez la majorité de vos ventes potentielles.",
        quiz: [
          { question: "Quel est le pilier le plus important au lancement ?", options: ["La conversion", "La confiance", "Le design", "Le prix bas"], correctIndex: 1 },
          { question: "Quel est le taux de conversion moyen en e-commerce ?", options: ["0,5%", "2-3%", "10%", "25%"], correctIndex: 1 },
          { question: "92% des consommateurs font confiance à quoi en priorité ?", options: ["La publicité TV", "Les recommandations de leurs pairs", "Les articles de presse", "Le design du site"], correctIndex: 1 },
        ],
      },
      // Lessons 1.4 to 1.15 - shorter content for space but still meaningful
      ...generateRemainingLessons(1, [
        { n: 4, title: "Comprendre le parcours client digital", subtitle: "Customer Journey", dur: "14:18" },
        { n: 5, title: "Les différents modèles de vente en ligne", subtitle: "B2B, B2C, C2C, D2C", dur: "16:55" },
        { n: 6, title: "Le mindset de l'entrepreneur digital", subtitle: "Pensez comme un gagnant", dur: "11:42" },
        { n: 7, title: "Les outils indispensables pour démarrer", subtitle: "Votre boîte à outils", dur: "13:27" },
        { n: 8, title: "Créer son écosystème digital", subtitle: "Site, réseaux, email", dur: "17:03" },
        { n: 9, title: "Les métriques essentielles à suivre", subtitle: "KPIs de la vente digitale", dur: "15:39" },
        { n: 10, title: "Étude de marché digitale", subtitle: "Comment analyser la demande", dur: "19:11" },
        { n: 11, title: "Identifier sa niche rentable", subtitle: "Trouvez votre marché", dur: "14:56" },
        { n: 12, title: "Créer son avatar client", subtitle: "Le persona parfait", dur: "12:33" },
        { n: 13, title: "La proposition de valeur unique", subtitle: "Votre USP", dur: "16:21" },
        { n: 14, title: "Analyse de la concurrence digitale", subtitle: "Espionnez intelligemment", dur: "13:47" },
        { n: 15, title: "Plan d'action : Votre roadmap", subtitle: "De l'idée au lancement", dur: "20:15" },
      ]),
    ],
  },
  {
    id: 2,
    title: "Stratégie de Contenu & Copywriting",
    emoji: "📗",
    color: "#10B981",
    difficulty: "Intermédiaire",
    estimatedTime: "10h",
    description: "Apprenez à créer du contenu qui vend et maîtrisez l'art du copywriting persuasif pour convertir vos lecteurs en clients.",
    icon: "PenTool",
    lessons: generateFullPartLessons(2, [
      { n: 1, title: "Le Content Marketing", subtitle: "Pourquoi c'est ROI", dur: "14:22" },
      { n: 2, title: "Les types de contenu qui vendent", subtitle: "Blog, vidéo, podcast, infographie", dur: "16:45" },
      { n: 3, title: "Le storytelling en vente digitale", subtitle: "Racontez pour vendre", dur: "18:33" },
      { n: 4, title: "Les bases du copywriting persuasif", subtitle: "Les mots qui vendent", dur: "15:11" },
      { n: 5, title: "La méthode AIDA", subtitle: "Attention, Intérêt, Désir, Action", dur: "13:56" },
      { n: 6, title: "Écrire des titres irrésistibles", subtitle: "Formules et exemples", dur: "12:28" },
      { n: 7, title: "Les pages de vente qui convertissent", subtitle: "Structure complète", dur: "21:03" },
      { n: 8, title: "Les emails qui vendent", subtitle: "Séquences automatisées", dur: "17:44" },
      { n: 9, title: "Le pouvoir des Call-To-Action", subtitle: "CTA qui convertissent", dur: "11:39" },
      { n: 10, title: "SEO pour la vente", subtitle: "Écrire pour Google ET l'humain", dur: "19:22" },
      { n: 11, title: "Créer un blog qui génère des leads", subtitle: "Blog = machine à prospects", dur: "16:17" },
      { n: 12, title: "Le calendrier éditorial", subtitle: "Organisation du contenu", dur: "13:55" },
      { n: 13, title: "UGC comme levier de vente", subtitle: "User Generated Content", dur: "14:48" },
      { n: 14, title: "Le contenu vidéo court", subtitle: "Reels, TikTok, Shorts", dur: "15:33" },
      { n: 15, title: "Audit de contenu", subtitle: "Analyser et optimiser", dur: "18:11" },
    ]),
  },
  {
    id: 3,
    title: "Réseaux Sociaux & Personal Branding",
    emoji: "📕",
    color: "#EF4444",
    difficulty: "Intermédiaire",
    estimatedTime: "12h",
    description: "Développez votre présence sur les réseaux sociaux et construisez une marque personnelle forte qui attire les clients.",
    icon: "Users",
    lessons: generateFullPartLessons(3, [
      { n: 1, title: "Choisir les bons réseaux sociaux", subtitle: "Selon votre cible", dur: "13:41" },
      { n: 2, title: "Instagram pour la vente", subtitle: "Stratégie complète", dur: "19:22" },
      { n: 3, title: "TikTok pour la vente", subtitle: "Viralité et conversion", dur: "17:55" },
      { n: 4, title: "LinkedIn pour le B2B", subtitle: "Devenez une autorité", dur: "16:33" },
      { n: 5, title: "Facebook & Groups", subtitle: "Communauté et vente", dur: "14:18" },
      { n: 6, title: "YouTube", subtitle: "Le contenu long qui vend", dur: "20:45" },
      { n: 7, title: "Twitter/X", subtitle: "Networking et branding", dur: "12:27" },
      { n: 8, title: "Pinterest", subtitle: "La mine d'or sous-exploitée", dur: "15:39" },
      { n: 9, title: "Construire son personal brand", subtitle: "Étape par étape", dur: "18:11" },
      { n: 10, title: "L'art du social selling", subtitle: "Vendre sans vendre", dur: "16:56" },
      { n: 11, title: "Les algorithmes des réseaux", subtitle: "Comment les hacker", dur: "14:33" },
      { n: 12, title: "Créer une communauté engagée", subtitle: "Fidélisez votre audience", dur: "17:22" },
      { n: 13, title: "Le marketing d'influence", subtitle: "Collaborations stratégiques", dur: "15:48" },
      { n: 14, title: "Outils d'automatisation", subtitle: "Gagnez du temps", dur: "13:15" },
      { n: 15, title: "Analytics réseaux sociaux", subtitle: "Mesurez votre ROI", dur: "16:44" },
    ]),
  },
  {
    id: 4,
    title: "Tunnels de Vente & Conversion",
    emoji: "📙",
    color: "#F59E0B",
    difficulty: "Intermédiaire",
    estimatedTime: "11h",
    description: "Construisez des tunnels de vente automatisés qui transforment vos visiteurs en clients fidèles, même pendant votre sommeil.",
    icon: "TrendingUp",
    lessons: generateFullPartLessons(4, [
      { n: 1, title: "Qu'est-ce qu'un tunnel de vente ?", subtitle: "Le concept du funnel", dur: "14:33" },
      { n: 2, title: "Les étapes du funnel", subtitle: "TOFU, MOFU, BOFU", dur: "17:22" },
      { n: 3, title: "Créer sa landing page parfaite", subtitle: "Convertissez à chaque visite", dur: "19:45" },
      { n: 4, title: "Les lead magnets qui convertissent", subtitle: "Offrez de la valeur", dur: "15:11" },
      { n: 5, title: "Les opt-in pages", subtitle: "Capturez des emails", dur: "13:28" },
      { n: 6, title: "Pages de vente longues vs courtes", subtitle: "Quel format choisir ?", dur: "16:55" },
      { n: 7, title: "Upsell, downsell et cross-sell", subtitle: "Maximisez chaque vente", dur: "18:33" },
      { n: 8, title: "Les webinaires comme outil de vente", subtitle: "Vendez en live", dur: "20:11" },
      { n: 9, title: "Le tripwire", subtitle: "L'offre irrésistible à petit prix", dur: "12:44" },
      { n: 10, title: "L'order bump et les OTO", subtitle: "One Time Offer", dur: "14:56" },
      { n: 11, title: "Outils de création de funnels", subtitle: "ClickFunnels, Systeme.io", dur: "17:39" },
      { n: 12, title: "A/B Testing", subtitle: "Optimisez chaque étape", dur: "15:22" },
      { n: 13, title: "Le retargeting dans le funnel", subtitle: "Récupérez les perdus", dur: "16:18" },
      { n: 14, title: "Automatiser son tunnel", subtitle: "Vendez 24/7", dur: "19:33" },
      { n: 15, title: "Études de cas — Funnels à 6 chiffres", subtitle: "Inspirez-vous des meilleurs", dur: "22:15" },
    ]),
  },
  {
    id: 5,
    title: "Publicité en Ligne & Acquisition Payante",
    emoji: "📒",
    color: "#8B5CF6",
    difficulty: "Avancé",
    estimatedTime: "14h",
    description: "Maîtrisez la publicité digitale sur toutes les plateformes et apprenez à scaler vos campagnes de manière rentable.",
    icon: "Megaphone",
    lessons: generateFullPartLessons(5, [
      { n: 1, title: "Introduction à la publicité digitale", subtitle: "Les fondamentaux", dur: "15:22" },
      { n: 2, title: "Facebook Ads — Guide complet", subtitle: "Pour débutants", dur: "22:45" },
      { n: 3, title: "Facebook Ads — Ciblage avancé", subtitle: "Audiences et lookalikes", dur: "19:33" },
      { n: 4, title: "Instagram Ads", subtitle: "Formats et stratégies", dur: "16:18" },
      { n: 5, title: "Google Ads", subtitle: "Search, Display et Shopping", dur: "21:55" },
      { n: 6, title: "YouTube Ads", subtitle: "La pub vidéo qui convertit", dur: "18:44" },
      { n: 7, title: "TikTok Ads", subtitle: "La nouvelle frontière", dur: "17:11" },
      { n: 8, title: "LinkedIn Ads", subtitle: "Pour le B2B premium", dur: "15:39" },
      { n: 9, title: "Le retargeting/remarketing", subtitle: "Récupérer les visiteurs", dur: "14:22" },
      { n: 10, title: "Créer des créatives qui convertissent", subtitle: "Design publicitaire", dur: "19:56" },
      { n: 11, title: "Le copywriting publicitaire", subtitle: "Accroches et hooks", dur: "16:33" },
      { n: 12, title: "Budget publicitaire", subtitle: "Combien investir", dur: "13:48" },
      { n: 13, title: "Analyser ses métriques", subtitle: "CPC, CPM, ROAS", dur: "17:15" },
      { n: 14, title: "Scaling", subtitle: "De 10€ à 10 000€/jour", dur: "20:22" },
      { n: 15, title: "Les erreurs fatales", subtitle: "Ce qu'il ne faut PAS faire", dur: "15:44" },
    ]),
  },
  {
    id: 6,
    title: "Email Marketing & Automatisation",
    emoji: "📓",
    color: "#EC4899",
    difficulty: "Intermédiaire",
    estimatedTime: "9h",
    description: "Construisez votre liste email et créez des séquences automatisées qui génèrent des ventes en pilote automatique.",
    icon: "Mail",
    lessons: generateFullPartLessons(6, [
      { n: 1, title: "Pourquoi l'email marketing", subtitle: "Le ROI le plus élevé", dur: "13:22" },
      { n: 2, title: "Choisir sa plateforme email", subtitle: "Mailchimp, ConvertKit, etc.", dur: "16:45" },
      { n: 3, title: "Construire sa liste email", subtitle: "De zéro à des milliers", dur: "18:33" },
      { n: 4, title: "Les séquences de bienvenue", subtitle: "First impression", dur: "14:11" },
      { n: 5, title: "Les séquences de nurturing", subtitle: "Éduquer et engager", dur: "15:56" },
      { n: 6, title: "Les séquences de vente", subtitle: "Closer par email", dur: "19:28" },
      { n: 7, title: "Le lancement orchestré", subtitle: "La méthode Jeff Walker", dur: "21:44" },
      { n: 8, title: "Les newsletters qui fidélisent", subtitle: "Contenu récurrent", dur: "12:39" },
      { n: 9, title: "La segmentation", subtitle: "Le bon message à la bonne personne", dur: "16:15" },
      { n: 10, title: "Automations avancées", subtitle: "If/then, scoring, triggers", dur: "18:22" },
      { n: 11, title: "Écrire des objets d'email", subtitle: "Qui font ouvrir", dur: "13:48" },
      { n: 12, title: "Le design des emails", subtitle: "Templates et bonnes pratiques", dur: "15:33" },
      { n: 13, title: "Délivrabilité", subtitle: "Éviter les spams", dur: "14:56" },
      { n: 14, title: "Analyser ses campagnes", subtitle: "Ouverture, clics, conversions", dur: "16:11" },
      { n: 15, title: "Études de cas email", subtitle: "Campagnes à succès", dur: "19:22" },
    ]),
  },
  {
    id: 7,
    title: "Monétisation & Scaling",
    emoji: "📔",
    color: "#14B8A6",
    difficulty: "Avancé",
    estimatedTime: "13h",
    description: "Découvrez tous les modèles de monétisation et apprenez à scaler votre business pour atteindre la liberté financière.",
    icon: "Rocket",
    lessons: generateFullPartLessons(7, [
      { n: 1, title: "Les modèles de monétisation", subtitle: "Choisissez le vôtre", dur: "16:22" },
      { n: 2, title: "Vendre des produits digitaux", subtitle: "Ebooks, templates, presets", dur: "18:45" },
      { n: 3, title: "Vendre des formations en ligne", subtitle: "Le business le plus scalable", dur: "20:33" },
      { n: 4, title: "Le coaching et consulting", subtitle: "Vendez votre expertise", dur: "15:11" },
      { n: 5, title: "L'affiliation", subtitle: "Vendez les produits des autres", dur: "17:56" },
      { n: 6, title: "Le dropshipping", subtitle: "Vendez sans stock", dur: "19:28" },
      { n: 7, title: "Les abonnements et MRR", subtitle: "Revenu récurrent", dur: "16:44" },
      { n: 8, title: "Services en ligne", subtitle: "Freelance et agence", dur: "14:39" },
      { n: 9, title: "Les marketplaces", subtitle: "Amazon, Etsy, Udemy", dur: "18:15" },
      { n: 10, title: "Pricing strategy", subtitle: "Fixez vos prix", dur: "15:22" },
      { n: 11, title: "De solopreneur à CEO", subtitle: "Déléguer et automatiser", dur: "20:48" },
      { n: 12, title: "Recruter une équipe virtuelle", subtitle: "Les bons profils", dur: "17:33" },
      { n: 13, title: "Les outils pour scaler", subtitle: "CRM, gestion, IA", dur: "16:56" },
      { n: 14, title: "Diversifier ses revenus", subtitle: "Ne pas tout miser", dur: "14:11" },
      { n: 15, title: "Plan d'action final", subtitle: "Votre empire en 90 jours", dur: "22:22" },
    ]),
  },
];

function generateRemainingLessons(partId: number, items: { n: number; title: string; subtitle: string; dur: string }[]): Lesson[] {
  const contentTemplates = [
    (t: string, s: string) => `${t} est un concept fondamental que tout entrepreneur digital doit maîtriser. Dans cette leçon, nous allons explorer en profondeur ${s.toLowerCase()} et comment l'appliquer concrètement à votre business.\n\n## Pourquoi c'est important\n\nComprendre ${t.toLowerCase()} vous donne un avantage compétitif significatif. Les entrepreneurs qui maîtrisent ce concept génèrent en moyenne 3 fois plus de revenus que ceux qui l'ignorent.\n\n## Les principes clés\n\n**1. Comprendre les fondamentaux** : Avant de passer à l'action, il est essentiel de bien saisir les bases. ${t} repose sur des principes éprouvés depuis des décennies, adaptés au monde digital.\n\n**2. L'application pratique** : La théorie sans la pratique ne vaut rien. Chaque concept que nous abordons sera accompagné d'exercices concrets que vous pourrez appliquer immédiatement.\n\n**3. L'optimisation continue** : Le digital évolue constamment. Ce qui fonctionne aujourd'hui devra être adapté demain. Adoptez un mindset d'amélioration continue.\n\n## Les étapes d'implémentation\n\nPour mettre en œuvre ${s.toLowerCase()} efficacement, suivez ce processus en 5 étapes :\n\n1. **Audit** : Analysez votre situation actuelle\n2. **Planification** : Définissez vos objectifs et votre stratégie\n3. **Exécution** : Passez à l'action avec méthode\n4. **Mesure** : Suivez vos KPIs et résultats\n5. **Optimisation** : Ajustez en fonction des données\n\n## Exemples concrets\n\nPrenons l'exemple d'un entrepreneur qui a appliqué ces principes : en 6 mois, il est passé de 0 à 5 000€ de revenus mensuels en suivant cette méthodologie pas à pas. Son secret ? La régularité et l'application rigoureuse des principes que nous venons de voir.\n\n## Pour aller plus loin\n\nDans la prochaine leçon, nous approfondirons ces concepts et vous découvrirez des techniques avancées pour maximiser vos résultats.`,
  ];

  return items.map((item) => ({
    id: `${partId}-${item.n}`,
    partId,
    lessonNumber: item.n,
    title: item.title,
    subtitle: item.subtitle,
    duration: item.dur,
    content: contentTemplates[0](item.title, item.subtitle),
    proTip: `Pour maîtriser ${item.title.toLowerCase()}, commencez par observer ce que font les leaders de votre industrie. Analysez leurs stratégies, adaptez-les à votre contexte, puis testez et itérez.`,
    mistake: `L'erreur la plus courante avec ${item.title.toLowerCase()} est de vouloir tout faire parfaitement dès le début. Lancez-vous avec 80% de qualité et améliorez en cours de route.`,
    quiz: [
      { question: `Quel est l'objectif principal de "${item.title}" ?`, options: ["Augmenter ses followers", "Optimiser sa stratégie de vente digitale", "Réduire ses coûts à zéro", "Copier la concurrence"], correctIndex: 1 },
      { question: `Quelle approche est recommandée pour ${item.subtitle.toLowerCase()} ?`, options: ["Tout faire en même temps", "Procéder méthodiquement étape par étape", "Attendre le moment parfait", "Investir massivement dès le début"], correctIndex: 1 },
    ],
  }));
}

function generateFullPartLessons(partId: number, items: { n: number; title: string; subtitle: string; dur: string }[]): Lesson[] {
  return generateRemainingLessons(partId, items);
}

export function getAllParts(): Part[] {
  return parts;
}

export function getPart(partId: number): Part | undefined {
  return parts.find(p => p.id === partId);
}

export function getLesson(partId: number, lessonNumber: number): Lesson | undefined {
  const part = getPart(partId);
  return part?.lessons.find(l => l.lessonNumber === lessonNumber);
}

export function getTotalLessons(): number {
  return parts.reduce((sum, p) => sum + p.lessons.length, 0);
}

export const strategies = [
  { id: 1, title: "La méthode des 1000 vrais fans", description: "Kevin Kelly a théorisé qu'un créateur n'a besoin que de 1000 vrais fans pour vivre de sa passion. Découvrez comment appliquer cette philosophie à votre business digital.", icon: "Heart" },
  { id: 2, title: "Le lancement inversé", description: "Au lieu de créer puis vendre, vendez d'abord puis créez. Cette approche contre-intuitive réduit vos risques à zéro.", icon: "RotateCcw" },
  { id: 3, title: "Contenu gratuit → premium", description: "La stratégie qui consiste à offrir 90% de valeur gratuitement pour vendre les 10% premium. Les géants du digital l'utilisent tous.", icon: "Gift" },
  { id: 4, title: "Growth hacking pour entrepreneurs", description: "Les techniques de croissance rapide utilisées par les startups, adaptées à votre échelle d'entrepreneur individuel.", icon: "Zap" },
  { id: 5, title: "La stratégie omnicanale", description: "Être présent partout où sont vos clients, avec un message cohérent. L'omnicanalité multiplie par 4 l'engagement.", icon: "Globe" },
  { id: 6, title: "Le framework AARRR", description: "Acquisition, Activation, Rétention, Referral, Revenue — le framework pirate pour optimiser chaque étape de votre croissance.", icon: "Anchor" },
  { id: 7, title: "Lean Startup appliquée à la vente", description: "Build, Measure, Learn — le cycle itératif qui minimise les risques et maximise l'apprentissage.", icon: "RefreshCw" },
  { id: 8, title: "Le système de vente evergreen", description: "Créez un tunnel de vente automatisé qui génère des revenus 24h/24, 7j/7, sans votre intervention.", icon: "Clock" },
  { id: 9, title: "La stratégie de pré-lancement", description: "Build in public — construisez votre audience AVANT de lancer votre produit pour un lancement explosif.", icon: "Eye" },
  { id: 10, title: "Le flywheel de croissance", description: "Transformez chaque client satisfait en ambassadeur qui attire de nouveaux clients. Le cercle vertueux ultime.", icon: "RotateCw" },
];

export const caseStudies = [
  { id: 1, title: "5 entrepreneurs partis de zéro", description: "Découvrez les parcours inspirants de 5 entrepreneurs qui ont bâti des empires digitaux sans capital initial.", icon: "Award" },
  { id: 2, title: "Analyse d'un funnel à 1M€", description: "Décortiquons étape par étape un tunnel de vente qui a généré plus d'un million d'euros de chiffre d'affaires.", icon: "TrendingUp" },
  { id: 3, title: "Décryptage d'une campagne pub virale", description: "Comment une publicité à 50€ de budget a généré 500 000 vues et 2 000 ventes. Analyse complète.", icon: "Tv" },
  { id: 4, title: "De 0 à 10K€/mois — Timeline", description: "Un plan réaliste, mois par mois, pour atteindre 10 000€ de revenus mensuels en vente digitale.", icon: "Calendar" },
  { id: 5, title: "Les échecs instructifs", description: "Ce qu'il ne faut PAS faire : analyse de 5 échecs retentissants et les leçons à en tirer.", icon: "AlertTriangle" },
];

export const tools = [
  { id: 1, title: "Top 10 outils gratuits", description: "Les meilleurs outils 100% gratuits pour lancer votre business digital sans investir un centime.", icon: "Package" },
  { id: 2, title: "Comparatif des plateformes", description: "Shopify vs WooCommerce vs Systeme.io — quel outil choisir selon votre projet et budget ?", icon: "GitCompare" },
  { id: 3, title: "Les outils IA pour la vente", description: "ChatGPT, Midjourney, Jasper... Comment l'IA peut multiplier votre productivité par 10.", icon: "Cpu" },
  { id: 4, title: "Stack technique par budget", description: "Quel stack technique choisir selon votre budget : 0€, 50€/mois, 200€/mois, 1000€/mois.", icon: "Layers" },
  { id: 5, title: "Templates et ressources", description: "Templates d'emails, de pages de vente, de posts sociaux... prêts à l'emploi et personnalisables.", icon: "FileText" },
];
