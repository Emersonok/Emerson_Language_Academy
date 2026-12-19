export type Level = 'C1' | 'C2';
export type Comprehension = 'listening' | 'reading';
export const official = {
  C1: 'https://www.france-education-international.fr/article/dalf-c1',
  C2: 'https://www.france-education-international.fr/article/dalf-c2',
};
export const comprehension = {
  listening: { title: 'Compréhension de l’oral', minutes: 40 },
  reading: { title: 'Compréhension des écrits', minutes: 50 },
};
export const formCount = 5;
export const topicNames = ['Thèse et intention', 'Argumentation', 'Implication et nuance', 'Justification par le document'];

type Dossier = [title: string, initiative: string, benefit: string, caveat: string, safeguard: string, icon: string];
export const dossiers: Dossier[] = [
  ['La ville après la voiture', 'la réservation de certaines rues aux piétons', 'une baisse du bruit et des trajets plus sûrs autour des écoles', 'les reports de circulation se concentrent dans les quartiers moins favorisés', 'mesurer les reports rue par rue et renforcer les dessertes périphériques', '🚶'],
  ['Les archives à l’ère numérique', 'la mise en ligne des archives publiques', 'un accès simplifié pour les lecteurs éloignés des centres de conservation', 'la sélection des documents les plus faciles à numériser fausse l’image des fonds', 'publier la politique de sélection et donner accès aux inventaires complets', '🗄️'],
  ['Le travail sur quatre jours', 'la réduction du nombre de jours travaillés', 'un meilleur équilibre entre travail et vie personnelle', 'la compression du même volume horaire peut intensifier la fatigue', 'comparer les résultats en distinguant la réduction du temps et sa simple compression', '📅'],
  ['Tourisme et logements', 'l’encadrement des locations de courte durée', 'une remise sur le marché de certains logements permanents', 'les petites villes et les quartiers saturés ne connaissent pas les mêmes effets', 'moduler les règles à partir d’indicateurs locaux de tension locative', '🏠'],
  ['L’accès aux soins à distance', 'le recours à la téléconsultation', 'la possibilité de joindre rapidement un professionnel dans les territoires isolés', 'le manque de confidentialité ou de connexion écarte plusieurs publics', 'maintenir des consultations physiques et proposer des espaces équipés', '🩺'],
  ['L’université et ses frais', 'la modulation des frais universitaires selon les ressources', 'un financement plus redistributif des études', 'les situations familiales complexes sont mal saisies par un barème uniforme', 'créer un recours accessible pour les cas mal couverts', '🎓'],
  ['L’eau et ses tarifs', 'la tarification progressive de l’eau', 'une incitation à limiter les consommations très élevées', 'un compteur commun peut faire passer des foyers économes dans la tranche supérieure', 'corriger le calcul lorsque plusieurs logements partagent un compteur', '💧'],
  ['L’intelligence artificielle à l’école', 'l’introduction d’outils d’aide à la rédaction', 'une possibilité de reformuler et de réviser plus facilement', 'l’évaluation peut confondre maîtrise de la langue et maîtrise de l’outil', 'évaluer séparément les étapes de rédaction et les choix expliqués par l’élève', '💻'],
  ['Un musée pour tous', 'la gratuité de l’accès aux collections', 'une baisse de la barrière financière à l’entrée', 'le prix du trajet et le sentiment de ne pas être à sa place restent déterminants', 'associer la gratuité à des actions de médiation et à des facilités de déplacement', '🏛️'],
  ['Une alimentation de proximité', 'l’achat local pour la restauration collective', 'une relation plus stable entre producteurs et cuisines publiques', 'la provenance ne garantit à elle seule ni un faible impact ni de bonnes conditions de travail', 'publier des critères distincts pour le transport, la saison et les conditions de production', '🥕'],
  ['La ville et ses arbres', 'la plantation d’arbres dans les rues les plus chaudes', 'un rafraîchissement durable des espaces publics', 'la survie des jeunes arbres dépend du sol et du budget d’entretien', 'suivre les taux de survie et réserver des moyens pour l’arrosage', '🌳'],
  ['L’économie de la réparation', 'un droit d’accès aux pièces détachées', 'une durée de vie plus longue des objets du quotidien', 'les pièces peuvent rester trop chères par rapport au produit neuf', 'rendre publics le prix et la durée de disponibilité des pièces', '🧰'],
  ['La sécurité des déplacements nocturnes', 'la réduction de l’éclairage urbain tard le soir', 'une baisse de la consommation électrique et de la pollution lumineuse', 'certains trajets à pied deviennent moins rassurants', 'identifier les traversées sensibles et maintenir un éclairage ciblé', '🌙'],
  ['Les données des usagers', 'le partage de données de mobilité avec les municipalités', 'une meilleure connaissance des trajets peu desservis', 'les personnes qui ne se servent pas des applications restent invisibles', 'croiser les données numériques avec des enquêtes de terrain', '🚉'],
  ['L’information locale', 'un financement public des médias de proximité', 'la préservation d’un journalisme capable de couvrir les décisions locales', 'les organes subventionnés pourraient hésiter à critiquer leurs financeurs', 'confier les décisions à un jury indépendant et publier ses critères', '📰'],
  ['Langues et espace public', 'l’affichage multilingue dans les services essentiels', 'un meilleur accès aux consignes pour les personnes nouvellement arrivées', 'la quantité d’informations peut rendre les panneaux illisibles', 'hiérarchiser les consignes et tester la signalétique auprès des usagers', '💬'],
  ['L’école face à la compétition', 'le remplacement des classements par des retours individualisés', 'une meilleure compréhension des progrès propres à chaque élève', 'les appréciations peuvent devenir trop vagues pour guider le travail', 'fournir des critères explicites accompagnés d’exemples', '📘'],
  ['Les objets culturels et leur provenance', 'le retour de certaines œuvres dans leurs lieux d’origine', 'une reconnaissance de la manière dont des collections ont été constituées', 'la documentation est inégale et les revendications peuvent être concurrentes', 'publier la recherche de provenance et associer les parties à la décision', '🖼️'],
  ['La sobriété des services numériques', 'l’allongement de la durée de maintien des logiciels', 'une réduction des remplacements d’équipements encore utilisables', 'le maintien de nombreuses versions peut retarder certaines mises à jour', 'établir un calendrier public qui distingue correction de sécurité et nouvelle fonctionnalité', '🔌'],
  ['Les risques et la mémoire des inondations', 'la cartographie publique des zones inondables', 'une meilleure préparation des habitants et des services locaux', 'des cartes trop générales peuvent sous-estimer le rôle du bâti ou des accès', 'mettre en regard les cartes, les témoignages locaux et les relevés détaillés', '🗺️'],
];

export function sourcesFor(index: number, series: number) {
  const [title, project, gain, limit, action] = dossiers[index];
  const editorial = `La discussion autour de ${project} tend à opposer des partisans d’une généralisation rapide à ceux qui redoutent ses effets indirects. Dans le premier camp, on rappelle le bénéfice attendu : ${gain}. Ce bénéfice explique l’intérêt du projet, mais il ne dit ni à qui il profitera, ni à quel prix. Le désaccord porte donc moins sur la finalité que sur les conditions de sa réalisation.`;
  const report = `Le rapport de suivi invite à relativiser les premiers chiffres. Une difficulté ressort des retours de terrain : ${limit}. Or la plupart des indicateurs retenus jusqu’ici décrivent des moyennes. Les auteurs invitent à ${action}. Ils recommandent de rendre publics les résultats de cette vérification avant toute décision définitive, afin que les personnes concernées puissent en discuter les critères.`;
  const counter = series === 0
    ? `Une association rappelle que retarder indéfiniment une décision a aussi un coût. À ses yeux, une expérimentation limitée permettrait de vérifier certaines hypothèses sans engager immédiatement l’ensemble des moyens disponibles. Elle demande que la date de révision soit fixée dès le départ et que les critères soient communiqués à ceux qui subiront directement les effets de la mesure.`
    : `Une chronique critique l’idée qu’il suffirait de collecter des données supplémentaires. Le choix de l’indicateur traduit déjà une conception de ce qui compte. Plutôt que de recueillir tous les chiffres possibles, l’autrice invite à définir avec les publics concernés les situations qui signaleraient une amélioration réelle, ainsi que celles qui justifieraient une révision du dispositif.`;
  const interview = `Bienvenue dans notre émission. Notre sujet : ${title.toLowerCase()}. On entend souvent présenter ${project} comme une solution évidente. Il faut comprendre cet enthousiasme : on attend ${gain}. Cela étant dit, la promesse d’un résultat moyen n’équivaut pas à un résultat partagé. Un premier retour signale que ${limit}. Les responsables voudraient donc ${action}. Qu’est-ce qui distinguerait cette nouvelle démarche de la précédente ? La réponse tient à l’usage que l’on fera des résultats : il faut convenir à l’avance de ce qui entraînera une correction du projet. Un bilan qui ne peut infléchir aucune décision risque de n’être qu’un geste de communication. ${counter}`;
  return { title, editorial, report, counter, interview };
}

export type Question = { source: number; prompt: string; answer: string; choices?: string[]; topic: number; explanation: string };

export function getComprehension(section: Comprehension, form: number) {
  const listening = section === 'listening';
  const documents: string[] = [];
  const questions: Question[] = [];
  for (let group = 0; group < 10; group++) {
    const index = (form * 3 + group * 7 + (listening ? 2 : 0)) % dossiers.length;
    const variant = (group + form) % 2;
    const { title, editorial, report, counter, interview } = sourcesFor(index, variant);
    const [, , benefit, caveat, safeguard] = dossiers[index];
    documents.push(listening ? interview : `${title}\n\n${editorial}\n\n${report}\n\n${counter}`);
    const choices = (order: number, answer: string, distractors: string[]) => {
      const options = [...distractors];
      options.splice((form + group * 3 + order) % 4, 0, answer);
      return options;
    };
    const thesis = listening ? 'Le résultat moyen ne suffit pas à juger qui bénéficie réellement du projet.' : 'L’objectif du projet est partagé, mais les modalités de son application font débat.';
    const inference = variant === 0 ? 'Convenir à l’avance de la façon de réviser la mesure.' : 'Discuter de ce que les indicateurs doivent réellement mesurer.';
    const target = group % 2 === 0 ? caveat : safeguard;
    questions.push(
      { source: group, prompt: listening ? 'Quelle réserve structure le propos ?' : 'Comment le document définit-il le désaccord principal ?', answer: thesis, choices: choices(0, thesis, ['Les effets du projet sont déjà identiques pour tous.', 'Le projet a été abandonné faute de volonté politique.', 'Les acteurs rejettent l’objectif pour les mêmes raisons.']), topic: 0, explanation: listening ? 'L’intervenant distingue explicitement le résultat moyen et sa répartition.' : 'Le premier paragraphe oppose les modalités, avec une finalité partagée.' },
      { source: group, prompt: 'Quel bénéfice explique que le projet soit soutenu ?', answer: benefit, choices: choices(1, benefit, [2, 5, 11].map(offset => dossiers[(index + offset) % dossiers.length][2])), topic: 1, explanation: 'Le bénéfice annoncé est présenté avant les limites de la mesure.' },
      { source: group, prompt: 'Quel principe peut-on tirer de la dernière intervention ?', answer: inference, choices: choices(2, inference, ['Éviter de publier un bilan avant de généraliser le projet.', 'S’en remettre aux seules impressions des promoteurs.', 'Considérer le volume de données comme une preuve de réussite.']), topic: 2, explanation: variant === 0 ? 'La date et les critères de révision doivent être annoncés dès le départ.' : 'Le choix des indicateurs doit être discuté avec les personnes concernées.' },
      { source: group, prompt: group % 2 === 0 ? 'Reformulez en une phrase la difficulté mise en évidence par le retour de terrain.' : 'Reformulez la mesure proposée pour mieux évaluer ou ajuster le projet.', answer: target, topic: 3, explanation: 'Une formulation différente convient si elle conserve toutes les informations essentielles de la réponse de référence.' },
    );
  }
  return { documents, questions };
}
