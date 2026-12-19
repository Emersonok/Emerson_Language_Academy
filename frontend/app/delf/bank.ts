export const levels = ['A1', 'A2', 'B1', 'B2'] as const;
export type Level = typeof levels[number];
export type Skill = 'listening' | 'reading' | 'writing' | 'speaking';
export type Comprehension = 'listening' | 'reading';

export const skillNames = {
  listening: 'Compréhension de l’oral', reading: 'Compréhension des écrits',
  writing: 'Production écrite', speaking: 'Production orale',
};

export const formats = {
  A1: { listening: 20, reading: 30, writing: 30, speaking: '5 à 7 min · 10 min de préparation', words: 40 },
  A2: { listening: 25, reading: 30, writing: 45, speaking: '6 à 8 min · 10 min de préparation', words: 60 },
  B1: { listening: 25, reading: 45, writing: 45, speaking: '15 min · 10 min de préparation', words: 160 },
  B2: { listening: 30, reading: 60, writing: 60, speaking: '20 min · 30 min de préparation', words: 250 },
};

export const officialUrl = 'https://www.france-education-international.fr/diplome/delf-tout-public';
export const formCount = 5;

type Scenario = [title: string, place: string, schedule: string, activity: string, obstacle: string, response: string, benefit: string, risk: string, icon: string];
export const scenarios: Scenario[] = [
  ['Bibliothèque ouverte le dimanche','la médiathèque des Lilas','dimanche à 14 h','une lecture publique','une salle trop petite','organiser une seconde séance','accueillir davantage de lecteurs','répartir le public entre deux horaires','📚'],
  ['Un atelier de réparation','la maison des associations','samedi à 10 h','un atelier de réparation','un manque de pièces de rechange','demander aux visiteurs de signaler leur panne à l’avance','prolonger la vie des appareils','décourager les visites improvisées','🔧'],
  ['Le premier marché de quartier','la place du Marché','vendredi à 17 h','un marché de producteurs','des difficultés de circulation','réserver une voie aux livraisons','rendre les produits locaux accessibles','gêner les commerces voisins','🥕'],
  ['Une promenade à vélo','le parc des Peupliers','mercredi à 16 h','une sortie à vélo','une portion de piste endommagée','proposer un itinéraire plus long','éviter le passage dangereux','exclure les cyclistes les moins entraînés','🚲'],
  ['Des projections en plein air','la cour du musée','jeudi à 20 h','une projection en plein air','un risque de pluie','mettre une salle de secours à disposition','maintenir la projection en cas d’averse','réduire le nombre de places','🎬'],
  ['Un repas de voisinage','la salle du Canal','dimanche à midi','un repas partagé','plusieurs allergies alimentaires','demander une liste d’ingrédients pour chaque plat','permettre à davantage de voisins de participer','alourdir la préparation pour les bénévoles','🍲'],
  ['Un cours de photographie','le studio de la Gare','samedi à 9 h','une initiation à la photo','un nombre limité d’appareils','faire travailler les participants en binômes','permettre aux débutants sans appareil de participer','réduire le temps de pratique individuelle','📷'],
  ['Des fleurs pour le parc','le jardin de la mairie','mardi à 15 h','une plantation collective','une période de sécheresse','choisir des plantes qui demandent peu d’eau','limiter la consommation d’eau','réduire la variété des plantations','🌻'],
  ['Un concert acoustique','la salle des Érables','vendredi à 19 h','un concert acoustique','des plaintes pour le bruit','avancer la fin du concert','réduire la gêne pour les riverains','raccourcir les passages des artistes','🎵'],
  ['L’atelier de conversation','le café des Voyageurs','lundi à 18 h','une table de conversation','des écarts de niveau importants','répartir les participants en petits groupes','donner à chacun plus de temps de parole','limiter les échanges entre différents niveaux','💬'],
  ['Une visite du patrimoine','l’office de tourisme','samedi à 11 h','une visite guidée','des escaliers difficiles à emprunter','prévoir un second parcours de plain-pied','permettre l’accès à davantage de visiteurs','imposer un parcours différent à certains visiteurs','🏛️'],
  ['Le club de lecture','la librairie des Quais','mardi à 19 h','une rencontre littéraire','des exemplaires épuisés','prêter des versions numériques','éviter de reporter la rencontre','écarter les lecteurs qui ne lisent pas sur écran','📖'],
  ['Une sortie au lac','la base nautique','jeudi à 13 h','une sortie en canoë','des rafales annoncées','limiter le trajet à la baie abritée','maintenir la sortie en sécurité','restreindre les activités proposées','🛶'],
  ['Le service de prêt d’outils','le centre social du Moulin','lundi à 12 h','un prêt d’outils','des retours en retard','proposer des rappels avant l’échéance','mettre les outils à disposition plus souvent','multiplier les messages envoyés aux usagers','🧰'],
  ['Un festival de jeux','la halle du Nord','samedi à 15 h','un tournoi de jeux','une forte affluence','créer des créneaux de réservation','éviter une longue attente sur place','avantager les personnes qui réservent tôt','🎲'],
  ['Une collecte de vêtements','le gymnase municipal','mercredi à 9 h','une collecte de vêtements','un manque de place pour le tri','limiter les dons aux vêtements d’hiver','répondre aux besoins les plus urgents','refuser des dons encore utiles','🧥'],
  ['Une journée sans voiture','le boulevard central','dimanche à 9 h','une journée sans voiture','des difficultés pour les livraisons','autoriser les livraisons avant l’ouverture','libérer la rue pour les piétons','déplacer les nuisances vers le début de la journée','🚶'],
  ['Des cours de cuisine','l’école hôtelière','jeudi à 18 h','un cours de cuisine','un prix élevé pour certains habitants','créer un tarif réduit sur justificatif','élargir l’accès aux cours','compliquer l’inscription','🥄'],
  ['Une répétition ouverte','le théâtre des Quatre Vents','mercredi à 17 h','une répétition publique','des distractions pendant le travail','ouvrir seulement le dernier quart d’heure','faire découvrir le travail de la troupe','montrer une partie trop courte du processus','🎭'],
  ['Une course solidaire','le stade du Lac','samedi à 8 h','une course solidaire','des participants peu entraînés','proposer un parcours de marche','inclure davantage de participants','étaler les arrivées sur une plus longue période','👟'],
];

type Question = { prompt: string; choices: string[]; correct: number; skill: number };
export type Document = { source: string; questions: Question[] };
export const focusAreas: Record<Level, string[]> = {
  A1: ['Activité et situation', 'Lieux et repères', 'Jours et horaires', 'Prix et conditions'],
  A2: ['But du message', 'Dates et horaires', 'Causes du changement', 'Consignes'],
  B1: ['Thème principal', 'Objectif des acteurs', 'Décisions et conséquences', 'Conditions et point de vue'],
  B2: ['Intention et argumentation', 'Contexte et difficulté', 'Conséquences implicites', 'Démarche de l’auteur'],
};

export function getDocuments(level: Level, skill: Comprehension, form: number): Document[] {
  const listening = skill === 'listening';
  return Array.from({ length: 10 }, (_, index) => {
    const slot = (index * 7 + form * 3) % scenarios.length;
    const [title, place, time, activity, obstacle, response, benefit, risk] = scenarios[slot];
    const [other, second, third] = [1, 4, 9].map(offset => scenarios[(slot + offset) % scenarios.length]);
    const price = ['L’entrée est gratuite.', 'L’entrée coûte cinq euros.', 'L’entrée coûte dix euros.', 'Le prix dépend de l’âge.'];
    const instructions = ['Confirmer leur présence.', 'Venir quinze minutes en avance.', 'Présenter leur confirmation à l’accueil.', 'Signaler une éventuelle absence.'];
    const detail = (slot + form) % 4;
    const command = instructions[detail][0].toLowerCase() + instructions[detail].slice(1);
    const sources = {
      A1: listening
        ? `Bonjour ! Rendez-vous ${time}. Le lieu du rendez-vous est ${place}. Au programme, il y a ${activity}. ${price[detail]}`
        : `${title}\nRendez-vous : ${time}. Lieu : ${place}. Activité : ${activity}. ${price[detail]}`,
      A2: listening
        ? `Bonjour, je vous appelle au sujet de notre prochaine activité, ${activity}. Rendez-vous ${time}. Le lieu reste ${place}. On a dû adapter le programme pour cette raison : ${obstacle}. Merci de ${command}`
        : `Objet : votre inscription — ${title}\nVotre rendez-vous est confirmé pour ${time}. L’activité prévue est ${activity}. Nous nous retrouverons au lieu habituel : ${place}. Le programme a été modifié en raison de ce problème : ${obstacle}. Merci de ${command}`,
      B1: listening
        ? `Dans la chronique du quartier, il est aujourd’hui question de ${title.toLowerCase()}. L’équipe qui prépare ${activity} a rencontré un obstacle : ${obstacle}. Elle voulait réagir sans renoncer à son objectif, qui est de ${benefit}. Sa décision est la suivante : ${response}. Une habitante que nous avons interrogée approuve l’idée, à condition qu’un bilan soit présenté après l’essai.`
        : `${title}\nL’équipe à l’origine de cette initiative a dû revoir son projet après avoir signalé une difficulté : ${obstacle}. Elle a d’abord envisagé d’annuler l’activité. Elle a finalement décidé de ${response} pour ${benefit}. Des habitants soutiennent le changement, pourvu que les organisateurs fassent le bilan de cette première tentative avant de prendre une décision définitive.`,
      B2: listening
        ? `Faut-il juger cette expérience sur ses intentions, ou sur ce qu’elle change au quotidien ? Prenons le dossier intitulé « ${title} ». Les organisateurs souhaitent ${benefit}. Face à une difficulté concrète, à savoir ${obstacle}, ils ont choisi de ${response}. Cette réponse paraît raisonnable, mais elle risque de ${risk}. La question est donc de savoir qui bénéficie réellement du changement. Le nombre d’inscriptions, à lui seul, ne permet pas de trancher : il faudrait aussi connaître l’avis des personnes qui ont renoncé à participer.`
        : `${title} : que faut-il mesurer ?\nOn présente volontiers cette initiative comme un progrès, puisqu’elle vise à ${benefit}. Face à une difficulté concrète — ${obstacle} — les organisateurs ont choisi de ${response}. Il serait imprudent d’en conclure que le problème est résolu : la réponse pourrait aussi ${risk}. Pour apprécier le résultat, le nombre d’inscriptions ne suffit pas. Il faudrait interroger les personnes qui renoncent à participer, puis distinguer les difficultés propres au dispositif des obstacles qui existaient déjà. Cette vérification pourrait conduire à aménager la mesure plutôt qu’à l’abandonner.`,
    };
    const rows = level === 'A1' ? [
      ['Quelle activité est proposée ?', activity, other[3], second[3], third[3]],
      ['Où se trouve le rendez-vous ?', place, other[1], second[1], third[1]],
      ['Quand a lieu le rendez-vous ?', time, other[2], second[2], third[2]],
      ['Quelle information est donnée sur le prix ?', price[detail], ...price.filter((_, position) => position !== detail)],
    ] : level === 'A2' ? [
      ['Pourquoi a-t-on envoyé ce message ?', `Pour donner des nouvelles de ${activity}.`, 'Pour clôturer les inscriptions.', 'Pour demander un remboursement.', 'Pour recruter un nouvel animateur.'],
      ['À quel moment est prévu le rendez-vous ?', time, other[2], second[2], third[2]],
      ['Qu’est-ce qui a entraîné le changement ?', obstacle, other[4], second[4], third[4]],
      ['Que doivent faire les participants ?', instructions[detail], ...instructions.filter((_, position) => position !== detail)],
    ] : level === 'B1' ? [
      ['Quel est le thème principal ?', title, other[0], second[0], third[0]],
      ['Quel objectif les organisateurs cherchent-ils à préserver ?', benefit, other[6], second[6], third[6]],
      ['Quelle mesure l’équipe a-t-elle retenue ?', response, other[5], second[5], third[5]],
      ['À quelle condition des habitants soutiennent-ils la mesure ?', 'Qu’un bilan soit réalisé après l’essai.', 'Que le programme d’origine soit immédiatement rétabli.', 'Que les tarifs soient modifiés avant l’essai.', 'Que l’essai soit limité aux organisateurs.'],
    ] : [
      ['Quel objectif explique le soutien à cette initiative ?', benefit, other[6], second[6], third[6]],
      ['À quelle difficulté répond la mesure décrite ?', obstacle, other[4], second[4], third[4]],
      ['Quel effet indésirable est envisagé ?', risk, other[7], second[7], third[7]],
      detail % 2
        ? ['Quelle démarche l’auteur recommande-t-il implicitement ?', 'Évaluer les effets avant de juger la mesure.', 'Rejeter le projet dès qu’une difficulté apparaît.', 'S’en tenir à l’intention des organisateurs.', 'Calculer le coût sans consulter les usagers.']
        : ['Pourquoi les chiffres d’inscription sont-ils insuffisants ?', 'Ils ne renseignent pas sur les personnes qui ont renoncé.', 'Ils comptent chaque participant plusieurs fois.', 'Ils ne couvrent que les personnes ayant renoncé.', 'Ils donnent uniquement le coût de l’initiative.'],
    ];
    return {
      source: sources[level],
      questions: rows.map(([prompt, answer, ...choices], skillIndex) => {
        const correct = (slot * 3 + index + skillIndex * (index % 2 ? 3 : 1)) % 4;
        choices.splice(correct, 0, answer);
        return { prompt, choices, correct, skill: skillIndex };
      }),
    };
  });
}
