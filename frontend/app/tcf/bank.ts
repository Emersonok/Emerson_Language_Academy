export const officialUrl = 'https://www.france-education-international.fr/test/tcf-canada';
export const formCount = 5;
export const comprehension = { listening: { title: 'Compréhension orale', minutes: 35 }, reading: { title: 'Compréhension écrite', minutes: 60 } };
export type Comprehension = keyof typeof comprehension;
export const bands = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

// Short notices, practical decisions and public debates cover progressively harder tasks.
type Situation = readonly [activity: string, place: string, hour: string, object: string, aim: string, issue: string, solution: string, icon: string];
export const situations: readonly Situation[] = [
  ['une bourse aux plantes','la serre municipale','samedi à dix heures','des boutures','échanger sans dépenser','les échanges se concentrent parmi les collectionneurs','prévoir une table réservée aux débutants','🌿'],
  ['un accueil des nouveaux locataires','le hall des Cèdres','mardi à dix-huit heures','une preuve de résidence','présenter les services du quartier','les personnes qui travaillent le soir sont absentes','diffuser un compte rendu et organiser une seconde rencontre','🔑'],
  ['une permanence de quartier','la maison civique','lundi à neuf heures','un dossier papier','répondre aux demandes sans rendez-vous','les dossiers complexes bloquent la file','prévoir une orientation rapide à l’entrée','📋'],
  ['une exposition sur les métiers','le pavillon des Métiers','vendredi à quatorze heures','une carte scolaire','faire découvrir les formations','les démonstrations attirent plus que les échanges avec les professionnels','réserver du temps pour les questions après chaque démonstration','🛠️'],
  ['un atelier d’astronomie','l’observatoire du Moulin','jeudi à vingt et une heures','une lampe de poche','observer les étoiles','l’éclairage du parking gêne l’observation','éteindre les lampes pendant les observations','🔭'],
  ['un atelier de couture','l’atelier des Fils','mercredi à seize heures','un vêtement usagé','apprendre des réparations simples','les machines sont prises par les personnes les plus expérimentées','répartir l’usage des machines entre les groupes','🧵'],
  ['une permanence d’aide numérique','la bibliothèque du Pont','mardi à quinze heures','un téléphone portable','accompagner les démarches en ligne','les visiteurs ne peuvent pas tous apporter leur propre appareil','mettre quelques appareils à disposition','💻'],
  ['un atelier de cartographie','la salle des Cartes','samedi à onze heures','un carnet','documenter les difficultés de déplacement','les relevés ne couvrent que les axes fréquentés','demander aussi des relevés dans les petites rues','🗺️'],
  ['une visite d’un atelier de verre','l’ancienne verrerie','vendredi à dix heures','des chaussures fermées','faire connaître un savoir-faire','le bruit empêche certains visiteurs d’entendre','proposer un parcours commenté à l’extérieur','🏺'],
  ['une collecte de matériel sportif','le dojo du Quai','dimanche à neuf heures','un article en bon état','équiper les jeunes à moindre coût','les tailles reçues ne correspondent pas aux demandes','publier une liste des tailles recherchées','🏀'],
  ['une rencontre sur les économies d’énergie','le centre Beausoleil','lundi à dix-neuf heures','une facture récente','aider les ménages à réduire leurs dépenses','une partie des conseils concerne seulement les propriétaires','préparer aussi des conseils adaptés aux locataires','💡'],
  ['une initiation au journalisme','la rédaction du Courrier','mercredi à quatorze heures','un stylo','comprendre comment vérifier une information','les exercices privilégient les personnes habituées à parler en public','prévoir un temps individuel avant les échanges','🎙️'],
  ['une rencontre sur les horaires des autobus','la gare routière','jeudi à dix-sept heures','un titre de transport','adapter les horaires aux usages','les personnes qui renoncent déjà au bus ne figurent pas dans les sondages','interroger aussi les habitants qui utilisent un autre moyen de transport','🚌'],
  ['un essai de livraison à vélo','le dépôt des Ormes','mardi à onze heures','un colis léger','réduire le bruit dans le centre','les trajets périphériques restent assurés par des camionnettes','mesurer séparément les effets au centre et en périphérie','🚲'],
  ['un service de réservation pour les soins','le centre médical des Forges','vendredi à neuf heures','une carte d’assurance','réduire le temps passé au téléphone','les créneaux sont attribués avant que certains patients puissent se connecter','garder quelques créneaux accessibles par téléphone','🩺'],
  ['une visite des archives sonores','le studio du Fleuve','samedi à quinze heures','un casque audio','rendre les témoignages anciens accessibles','la qualité des enregistrements nécessite une transcription','publier une transcription et conserver l’enregistrement original','🎧'],
  ['une réunion sur la restauration scolaire','la cantine du Levant','jeudi à dix-huit heures','un questionnaire','réduire le gaspillage','les chiffres ne distinguent pas les restes des portions non servies','séparer les deux mesures dans le prochain bilan','🍽️'],
  ['un lancement de navette fluviale','l’embarcadère du Canal','dimanche à quatorze heures','un billet de réservation','faciliter les trajets entre les rives','les correspondances du soir ne sont pas assurées','ajuster les départs aux derniers autobus','⛴️'],
  ['une séance sur le logement partagé','le bureau des Logis','mercredi à dix-sept heures','une copie de bail','rendre certaines locations plus abordables','les petites annonces omettent parfois les charges','exiger un prix qui inclut tous les frais fixes','🏠'],
  ['un projet de signalétique accessible','la station des Pins','lundi à treize heures','une carte du réseau','simplifier l’orientation des voyageurs','les informations sont claires de près mais difficiles à lire à distance','tester les panneaux avec des voyageurs malvoyants','🚉'],
  ['une expérimentation de consigne','le marché des Écluses','samedi à huit heures','un contenant vide','réemployer les emballages','les retours sont compliqués dès que certains commerces ferment','installer un point de retour indépendant des horaires des magasins','♻️'],
  ['une rencontre sur la médiation culturelle','la galerie du Phare','mardi à dix-neuf heures','une invitation','attirer des publics peu familiers des expositions','le questionnaire final ne recueille que les avis des visiteurs convaincus','interroger les personnes venues une seule fois','🎨'],
  ['un forum sur les travaux de rue','la salle des Faubourgs','vendredi à seize heures','un plan du quartier','repérer les obstacles au passage','les itinéraires proposés évitent les escaliers mais allongent les trajets','tester les deux parcours avec des usagers aux besoins différents','🚧'],
  ['une collecte de témoignages','le kiosque des Jardins','mercredi à midi','une photographie ancienne','conserver la mémoire du quartier','les récits disponibles reflètent surtout les familles installées depuis longtemps','inviter les nouveaux habitants à raconter leur arrivée','📸'],
  ['un essai de tarifs modulés','le théâtre de la Rive','jeudi à vingt heures','une réservation','élargir l’accès aux spectacles','les places les moins chères sont prises dès la mise en vente','réserver une seconde mise en vente à un autre horaire','🎭'],
  ['une réunion sur la cour d’école','le préau des Saules','lundi à seize heures','une proposition écrite','partager l’espace entre davantage d’activités','les zones calmes sont proches de la partie la plus bruyante','essayer une répartition différente avant les travaux','🏫'],
];

export type Question = { source: string; prompt: string; choices: string[]; correct: number; band: number; topic: string };

export function getQuestions(section: Comprehension, form: number): Question[] {
  const listening = section === 'listening';
  return Array.from({ length: 39 }, (_, index) => {
    const band = Math.min(5, Math.floor(index / 7));
    const variant = (index + form) % 3;
    const slot = (index * 7 + form * 5 + (listening ? 3 : 0)) % situations.length;
    const [activity, place, hour, object, aim, issue, solution] = situations[slot];
    const alternatives = [1, 4, 9].map(offset => situations[(slot + offset) % situations.length]);
    const intro = listening ? 'Bonjour. Voici notre annonce.' : 'Information aux participants';
    const basic = [
      [`${intro} Au programme : ${activity}. Rendez-vous ${hour}.`, 'Quelle activité est annoncée ?', activity, 0],
      [`${intro} Pour ${activity}, rendez-vous à cet endroit : ${place}. La porte ouvre cinq minutes avant l’activité.`, 'Où faut-il aller ?', place, 1],
      [`${intro} Pensez à apporter ceci pour participer : ${object}. Le reste du matériel est fourni.`, 'Que faut-il apporter ?', object, 3],
    ] as const;
    const notices = [
      [`Message à l’attention des personnes inscrites à ${activity}. L’heure précédente n’est plus valable. Le nouveau rendez-vous est fixé à ce moment : ${hour}. Votre inscription reste valable.`, 'Quand faut-il se présenter ?', hour, 2],
      [`L’activité de demain change de lieu. Elle se tiendra ici : ${place}. Les personnes inscrites ne doivent pas refaire leur réservation.`, 'Quel est le nouveau lieu ?', place, 1],
      [`Le matériel sur place peut être utilisé gratuitement. On vous demande toutefois d’apporter ceci : ${object}. Sans cela, le personnel ne pourra pas vous accueillir.`, 'Quelle condition faut-il respecter ?', object, 3],
    ] as const;
    const middle = [
      [`Après plusieurs échanges, la municipalité confirme ${activity}. Les organisateurs espèrent surtout ${aim}. Ils publieront un premier bilan après la phase d’essai.`, 'Quel objectif motive l’initiative ?', aim, 4],
      [`Un premier bilan a été dressé. La difficulté principale est la suivante : ${issue}. L’équipe souhaite donc ${solution}, pour poursuivre l’activité dans de meilleures conditions.`, 'Quelle mesure est proposée ?', solution, 6],
      [`La rencontre devait permettre de ${aim}. Une première consultation a cependant fait ressortir un problème : ${issue}. Les organisateurs veulent résoudre cette difficulté avant de poursuivre.`, 'Quel frein a été relevé ?', issue, 5],
    ] as const;
    const advanced = [
      [`Dans le dossier concernant ${activity}, l’ambition affichée est de ${aim}. Le bilan initial a l’avantage de mettre en lumière un point qu’on avait négligé : ${issue}. La mesure envisagée consiste à ${solution}. Avant de parler de succès, encore faudrait-il savoir si cette mesure profite précisément aux personnes que l’on cherchait à atteindre.`, 'Sur quel problème le bilan invite-t-il à agir ?', issue, 5],
      [`Pour ${aim}, la solution de départ privilégiait la simplicité. Les responsables ne remettent pas cette ambition en cause, mais un angle mort a été relevé : ${issue}. Ils suggèrent désormais de ${solution}. C’est à la portée réelle de cet ajustement, plutôt qu’au succès de l’annonce, qu’il faudra juger l’essai.`, 'Quel changement traduit la position des responsables ?', solution, 6],
      [`Le débat autour de ${activity} oppose deux diagnostics. Les uns pensent que le dispositif fonctionne dès lors que la participation progresse. Les autres jugent ce seul indice trompeur, notamment pour cette raison : ${issue}. Ils sont favorables à une vérification qui consisterait à ${solution}, dans la mesure où cela permettrait de savoir si le projet atteint sa finalité : ${aim}.`, 'Quelle finalité doit guider l’évaluation ?', aim, 4],
    ] as const;
    const row: readonly [string, string, string, number] = [basic, notices, middle, middle, advanced, advanced][band][variant];
    let [source, prompt, answer, column] = row;
    let distractors: string[] = alternatives.map(other => other[column]);
    if (band >= 3 && (index + form) % 2 === 0) {
      const inference = band === 3 ? [
        'Adapter le projet pour corriger une difficulté révélée par l’essai.',
        'Reprendre le projet à l’identique malgré les observations.',
        'Abandonner définitivement l’objectif annoncé.',
        'Reporter toute discussion en attendant davantage de demandes.',
      ] : band === 4 ? [
        'Juger les effets sur le public visé, au-delà des chiffres globaux.',
        'Assimiler l’augmentation des inscriptions à une réussite complète.',
        'Évaluer seulement la rapidité de mise en œuvre.',
        'Considérer l’initiative comme terminée dès sa première annonce.',
      ] : [
        'Distinguer le succès affiché de la capacité à atteindre l’objectif réel.',
        'Rejeter la décision parce que son intention était contestable.',
        'Choisir l’option qui donne le meilleur chiffre sans interroger ses effets.',
        'Écarter les difficultés relevées après le lancement.',
      ];
      source = `À propos de ${activity}, le comité rappelle qu’il souhaite ${aim}. Certes, les inscriptions augmentent. Seulement, ${issue}. En proposant de ${solution}, le comité cherche à vérifier si les personnes auxquelles il pensait au départ profitent vraiment du dispositif. Le bilan ne pourra être tiré qu’après cet ajustement.`;
      prompt = band === 3 ? 'Que cherche à faire le comité ?' : 'Quelle distinction est essentielle dans ce commentaire ?';
      [answer, ...distractors] = inference;
    }
    if (listening && band >= 1) {
      const openings = ['Vous écoutez la radio locale.', 'Bonjour, voici le message de l’équipe.', 'Dans notre chronique, on revient sur ce projet.'];
      source = `${openings[variant]} ${source}`;
    }
    const choices = [...distractors];
    const correct = (slot * 3 + index * 7 + form) % 4;
    choices.splice(correct, 0, answer);
    return { source, prompt, choices, correct, band, topic: ['Situations courantes','Consignes et annonces','Causes et décisions','Point de vue','Analyse du discours','Nuances et implicite'][band] };
  });
}
