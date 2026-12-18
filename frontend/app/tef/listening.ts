import type { SourceGroup } from './questions';

type Details = [string, string, string, string];
type Scenario = {
  script: (details: Details) => string;
  prompts: Details;
  versions: [Details, Details, Details, Details, Details];
};

const scenarios: Scenario[] = [
  {
    script: ([venue, time, reason, item]) => `Bonjour, c’est un message pour les personnes inscrites à la séance de demain. On se retrouve à cet endroit : ${venue}. Le rendez-vous est fixé à ${time}, trente minutes plus tard que prévu. Voici pourquoi le programme a changé : ${reason}. Avant de partir, pensez à emporter ceci : ${item}.`,
    prompts: ['Où a lieu le rendez-vous ?', 'À quelle heure faut-il arriver ?', 'Qu’est-ce qui a motivé le changement ?', 'Que faut-il emporter ?'],
    versions: [
      ['L’entrée du musée', 'dix heures', 'L’animateur arrive par un train plus tardif', 'Une pièce d’identité'],
      ['Le hall de la médiathèque', 'onze heures', 'La première salle est occupée', 'Un carnet de notes'],
      ['La cour de la mairie', 'neuf heures', 'Un technicien doit vérifier le matériel', 'Une bouteille d’eau'],
      ['Le portail du parc', 'quatorze heures', 'Une livraison retarde les préparatifs', 'Un imperméable'],
      ['La réception du centre sportif', 'quinze heures', 'L’équipe doit déplacer les tables', 'Une paire de chaussures propres'],
    ],
  },
  {
    script: ([place, route, ticket, stop]) => `Information aux voyageurs à destination de ${place}. Le train est supprimé en raison d’une panne. Pour poursuivre votre trajet, prenez ce service de remplacement : ${route}. À la montée, présentez ce document : ${ticket}. Le service ne fera qu’un seul arrêt intermédiaire : ${stop}.`,
    prompts: ['Quelle destination est concernée ?', 'Quel service remplace le train ?', 'Quel document est demandé ?', 'Où se trouve l’unique arrêt intermédiaire ?'],
    versions: [
      ['Rivière-Claire', 'La navette numéro quatre', 'Le billet de train original', 'Le marché couvert'],
      ['Saint-Aubin', 'Le car de remplacement', 'Un justificatif délivré au guichet', 'La gare routière'],
      ['Val-des-Pins', 'Le bus express', 'Le billet électronique affiché sur votre téléphone', 'Le pont des Moulins'],
      ['Belle-Rive', 'Le minibus du réseau local', 'Votre carte d’abonnement', 'La mairie'],
      ['Mont-Lac', 'La navette interurbaine', 'La confirmation imprimée de votre réservation', 'Le centre commercial'],
    ],
  },
  {
    script: ([job, work, need, start]) => `Dans notre chronique emploi, une offre vient de paraître pour le poste suivant : ${job}. La mission principale est la suivante : ${work}. Une condition est obligatoire pour postuler : ${need}. Les entretiens se tiendront ce mois-ci. La prise de poste est prévue ${start}.`,
    prompts: ['Quel poste est proposé ?', 'Quelle est la mission principale ?', 'Quel critère est obligatoire ?', 'Quand commence le travail ?'],
    versions: [
      ['Agent d’accueil', 'Orienter les visiteurs', 'Parler une deuxième langue', 'au début du mois prochain'],
      ['Aide-bibliothécaire', 'Classer les nouveaux livres', 'Être disponible le samedi', 'après les vacances scolaires'],
      ['Assistant logistique', 'Préparer les commandes', 'Détenir un permis de conduire', 'la semaine prochaine'],
      ['Médiateur culturel', 'Animer des visites', 'Avoir déjà encadré un groupe', 'à la rentrée de septembre'],
      ['Technicien de salle', 'Installer les équipements audiovisuels', 'Présenter une attestation de formation technique', 'à la fin du trimestre'],
    ],
  },
  {
    script: ([product, fault, fix, deadline]) => `Bonjour Madame, vous avez laissé un message à propos de cet article : ${product}. Notre technicien a confirmé le problème suivant : ${fault}. Nous pouvons vous proposer cette solution : ${fix}. Pour en bénéficier, vous devez nous recontacter avant cette échéance : ${deadline}.`,
    prompts: ['Quel article fait l’objet du message ?', 'Quel problème est confirmé ?', 'Quelle solution est proposée ?', 'Avant quand faut-il rappeler ?'],
    versions: [
      ['Une lampe de bureau', 'L’interrupteur ne fonctionne plus', 'Un échange sans frais', 'Vendredi à midi'],
      ['Une bouilloire', 'Le couvercle ferme mal', 'Une réparation à domicile', 'Mardi soir'],
      ['Un ordinateur portable', 'La batterie ne se recharge plus', 'Le remplacement de la batterie', 'La fin de la semaine prochaine'],
      ['Un vélo pliant', 'Le frein arrière est bloqué', 'Un réglage gratuit en atelier', 'Jeudi à dix-huit heures'],
      ['Une imprimante', 'Le papier se coince', 'Un remboursement intégral', 'La fin du mois'],
    ],
  },
  {
    script: ([subject, issue, measure, review]) => `Le conseil de quartier s’est prononcé sur ce dossier : ${subject}. Des habitants ont signalé le problème suivant : ${issue}. Après avoir écarté une solution coûteuse, le conseil a choisi un essai : ${measure}. Les élus réexamineront la décision ${review} après avoir recueilli les avis.`,
    prompts: ['Quel dossier est à l’étude ?', 'Quel problème les habitants ont-ils signalé ?', 'Quelle mesure sera testée ?', 'Quand la décision sera-t-elle réexaminée ?'],
    versions: [
      ['La circulation près de l’école', 'Les voitures roulent trop vite', 'Limiter temporairement la vitesse', 'après trois mois'],
      ['L’accès au centre de santé', 'Les patients attendent longtemps dehors', 'Installer un abri provisoire', 'à la fin de l’hiver'],
      ['Le marché du dimanche', 'Certains stands gênent le passage', 'Déplacer deux rangées de stands', 'après quatre dimanches'],
      ['La propreté du parc', 'Les poubelles débordent le week-end', 'Ajouter une collecte le samedi', 'dans six semaines'],
      ['L’éclairage du quartier', 'Certaines rues sont trop sombres', 'Modifier les horaires de l’éclairage', 'au prochain conseil'],
    ],
  },
  {
    script: ([role, activity, limit, backup]) => `— Bonjour, je vous appelle comme ${role}. Avez-vous toujours besoin de monde ? — Oui. Il faudra surtout accomplir cette tâche : ${activity}. Une précision importante : ${limit}. Si cela vous empêche de venir, cette autre possibilité est ouverte : ${backup}.`,
    prompts: ['À quel titre la personne appelle-t-elle ?', 'Quelle tâche est prioritaire ?', 'Quelle contrainte est mentionnée ?', 'Quelle autre possibilité est proposée ?'],
    versions: [
      ['bénévole', 'Accueillir le public', 'Il faut être sur place avant huit heures', 'Aider lors de la prochaine séance'],
      ['parent d’élève', 'Accompagner le groupe', 'Il faut pouvoir marcher deux kilomètres', 'Préparer les fiches à la maison'],
      ['membre du club', 'Distribuer les dossards', 'Il faut apporter une pièce d’identité', 'Ranger le matériel après la course'],
      ['étudiant', 'Classer les dossiers', 'Il faut suivre un briefing le matin', 'Vérifier les données en ligne'],
      ['ancien participant', 'Présenter le parcours aux nouveaux', 'Il faut être libre toute la matinée', 'Répondre aux questions par courriel'],
    ],
  },
  {
    script: ([metric, change, caution, next]) => `Passons au bilan du projet. L’équipe a suivi cet indicateur : ${metric}. Voici le changement observé : ${change}. La responsable prévient toutefois que le résultat doit être interprété avec prudence : ${caution}. Pour la suite, elle recommande cette action : ${next}.`,
    prompts: ['Quel indicateur a été suivi ?', 'Quel changement a été observé ?', 'Quelle réserve la responsable formule-t-elle ?', 'Que recommande-t-elle ensuite ?'],
    versions: [
      ['Le nombre de retards', 'Il a baissé de moitié', 'Le calendrier était inhabituellement léger', 'Comparer avec une période plus chargée'],
      ['La durée d’attente', 'Elle a diminué de cinq minutes', 'Une seule agence a participé', 'Tester le dispositif dans plusieurs agences'],
      ['La consommation d’eau', 'Elle a légèrement augmenté', 'Une fuite a faussé les relevés', 'Refaire les mesures après la réparation'],
      ['Le taux de participation', 'Il est resté stable', 'Le formulaire était inaccessible à certains usagers', 'Mettre en place un formulaire accessible'],
      ['Le nombre de dossiers incomplets', 'Il a reculé d’un tiers', 'Les dossiers manuels n’ont pas été comptés', 'Inclure les dossiers sur papier dans le prochain bilan'],
    ],
  },
  {
    script: ([feature, advantage, concern, decision]) => `— Que pensez-vous de l’essai concernant ${feature} ? — Son principal intérêt, c’est ceci : ${advantage}. Mais je ne suis pas prêt à le généraliser, car il reste ce problème : ${concern}. À mon avis, la bonne décision serait la suivante : ${decision}.`,
    prompts: ['Sur quoi porte l’essai ?', 'Quel avantage est reconnu ?', 'Quel problème freine la généralisation ?', 'Quelle décision est préconisée ?'],
    versions: [
      ['les horaires flexibles', 'Il facilite les trajets hors des heures de pointe', 'L’accueil du public manque de personnel le matin', 'Garder un effectif minimum à l’ouverture'],
      ['la permanence vidéo', 'Elle évite des déplacements', 'Des usagers ont une connexion instable', 'Maintenir aussi une permanence en personne'],
      ['la facturation en ligne', 'Elle réduit les délais', 'Certains documents sont difficiles à retrouver', 'Créer un espace d’archivage clair'],
      ['la livraison mutualisée', 'Elle réduit le nombre de véhicules', 'Les horaires sont difficiles à coordonner', 'Introduire un calendrier commun'],
      ['le prêt automatique', 'Il permet des retours en dehors des heures d’ouverture', 'La borne ne reconnaît pas tous les objets', 'Limiter provisoirement le service aux objets compatibles'],
    ],
  },
  {
    script: ([event, detail, motive, alternative]) => `Cette semaine, l’association propose ${event}. Au programme : ${detail}. Les organisateurs veulent surtout atteindre cet objectif : ${motive}. Si vous ne pouvez pas vous déplacer, voici comment participer : ${alternative}.`,
    prompts: ['Quelle activité est annoncée ?', 'Que prévoit le programme ?', 'Quel est le but principal ?', 'Comment participer à distance ?'],
    versions: [
      ['un atelier de réparation', 'Un diagnostic des petites pannes', 'Prolonger la durée de vie des appareils', 'Consulter la séance retransmise'],
      ['une soirée d’archives', 'La projection d’anciens films du quartier', 'Recueillir les souvenirs des habitants', 'Envoyer un témoignage enregistré'],
      ['une collecte de jeux', 'Un tri collectif avant redistribution', 'Équiper des centres de loisirs', 'Déposer un jeu la semaine suivante'],
      ['une rencontre sur les jardins', 'Une démonstration de bouturage', 'Partager des techniques peu coûteuses', 'Poser une question au groupe par écrit'],
      ['une présentation de romans', 'Une lecture à plusieurs voix', 'Faire découvrir des auteurs locaux', 'Écouter les extraits en différé'],
    ],
  },
  {
    script: ([plan, promise, obstacle, request]) => `Sur le papier, le projet concerne ${plan}. Ses promoteurs annoncent ce bénéfice : ${promise}. L’intervenante salue l’intention, mais rappelle un obstacle de taille : ${obstacle}. Elle demande donc cette garantie avant le vote : ${request}.`,
    prompts: ['Sur quoi porte le projet ?', 'Quel bénéfice est annoncé ?', 'Quel obstacle est soulevé ?', 'Quelle garantie l’intervenante exige-t-elle ?'],
    versions: [
      ['une piste cyclable', 'Un trajet plus sûr vers le collège', 'La voie s’interrompt au carrefour le plus dangereux', 'Un plan continu jusqu’à l’établissement'],
      ['un centre médical mobile', 'Des consultations plus proches des villages', 'Aucun personnel n’est confirmé pour les tournées', 'Un engagement écrit sur les effectifs'],
      ['une cantine sans plastique', 'Une baisse des déchets', 'La cuisine ne peut pas encore laver autant de vaisselle', 'Un budget pour adapter les équipements'],
      ['un tarif social de l’énergie', 'Une facture allégée pour les foyers modestes', 'L’inscription exige plusieurs justificatifs difficiles à réunir', 'Une démarche simplifiée'],
      ['la numérisation des archives', 'Une consultation à distance', 'Une partie des fichiers est illisible sans logiciel ancien', 'Un format accessible et durable'],
    ],
  },
];

export function listeningGroups(version: number): SourceGroup[] {
  return scenarios.map(({ script, prompts, versions }) => {
    const details = versions[version];
    return {
      source: script(details),
      items: prompts.map((prompt, index) => ({
        prompt,
        answer: details[index],
        distractors: [1, 2, 3].map(offset => versions[(version + offset) % versions.length][index]),
      })),
    };
  });
}
