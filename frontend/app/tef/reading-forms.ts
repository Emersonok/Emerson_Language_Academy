import type { SourceGroup } from './questions';

type Details = [string, string, string, string];
type Series = {
  text: (details: Details) => string;
  prompts: Details;
  variants: [Details, Details, Details, Details];
};

const series: Series[] = [
  {
    text: ([place, time, object, date]) => `Avis aux inscrits. L’activité aura lieu ici : ${place}. Elle commence à ${time}. Le matériel est fourni, à une exception près : ${object}. L’entrée est gratuite pour les personnes inscrites. Pour réserver une place, écrivez-nous avant ${date}.`,
    prompts: ['Où a lieu l’activité ?', 'À quelle heure commence-t-elle ?', 'Que doit-on apporter ?', 'Avant quand faut-il s’inscrire ?'],
    variants: [
      ['Le centre communal', 'onze heures', 'Un crayon', 'mardi soir'],
      ['La salle des fêtes', 'neuf heures', 'Un tablier', 'vendredi midi'],
      ['Le jardin public', 'quinze heures', 'Un carnet', 'mercredi matin'],
      ['La maison de quartier', 'dix heures', 'Un sac réutilisable', 'jeudi soir'],
    ],
  },
  {
    text: ([place, day, time, item]) => `Annonce. Des objets oubliés sont à récupérer ici : ${place}. Le service est ouvert ${day}, à partir de ${time}. Pour éviter une erreur, il vous demandera de décrire l’objet. Une personne est déjà venue chercher l’article suivant, qui a donc été rendu : ${item}.`,
    prompts: ['Où récupérer les objets ?', 'Quel jour le service est-il ouvert ?', 'À quelle heure ouvre le service ?', 'Quel objet a déjà été rendu ?'],
    variants: [
      ['L’accueil du gymnase', 'le lundi', 'huit heures', 'Un parapluie vert'],
      ['Le bureau du camping', 'le mercredi', 'quatorze heures', 'Une écharpe rouge'],
      ['Le comptoir de la piscine', 'le samedi', 'neuf heures', 'Une gourde bleue'],
      ['Le kiosque du parc', 'le vendredi', 'seize heures', 'Un bonnet noir'],
    ],
  },
  {
    text: ([item, fault, visit, proof]) => `Objet : échange demandé. Vous nous avez signalé un souci avec cet achat : ${item}. Votre message décrit le défaut suivant : ${fault}. Nous pouvons vérifier l’article sur place et vous proposer un échange s’il est défectueux. Présentez-vous ${visit} et munissez-vous du document suivant : ${proof}. Le retour par courrier reste possible, mais les frais d’envoi sont à votre charge.`,
    prompts: ['Quel achat est concerné ?', 'Quel défaut a été signalé ?', 'Quand ou à quel moment faut-il venir ?', 'Quel document faut-il présenter ?'],
    variants: [
      ['Un casque audio', 'Le son se coupe à gauche', 'samedi avant midi', 'Le reçu du magasin'],
      ['Une machine à café', 'Le réservoir perd de l’eau', 'lundi après quinze heures', 'La confirmation de commande'],
      ['Un sac de voyage', 'La fermeture est bloquée', 'vendredi à l’ouverture', 'La facture imprimée'],
      ['Un écran', 'L’image ne s’allume plus', 'mercredi sur rendez-vous', 'Le bon de livraison'],
    ],
  },
  {
    text: ([location, cause, substitute, deadline]) => `Message aux participants. Votre réservation concernait ce lieu : ${location}. Nous devons le fermer temporairement pour la raison suivante : ${cause}. Nous avons trouvé une solution de remplacement : ${substitute}. Votre billet reste valable et vous n’avez rien à refaire si cette proposition vous convient. Pour demander un remboursement, écrivez avant ${deadline}.`,
    prompts: ['Quel lieu était réservé ?', 'Pourquoi le lieu est-il fermé ?', 'Quelle solution de remplacement est proposée ?', 'Quelle est l’échéance pour demander un remboursement ?'],
    variants: [
      ['La salle Verdi', 'Une fuite dans le plafond', 'Une salle au conservatoire', 'mardi à midi'],
      ['Le terrain du Moulin', 'Une inspection des installations', 'Un terrain au stade municipal', 'jeudi matin'],
      ['Le pavillon de la gare', 'Le remplacement de la porte d’entrée', 'Un espace au marché couvert', 'vendredi soir'],
      ['L’auditorium municipal', 'Un contrôle du réseau électrique', 'Une salle à l’université', 'lundi à dix heures'],
    ],
  },
  {
    text: ([program, goal, drawback, response]) => `Le conseil local a validé une phase d’essai pour ce dispositif : ${program}. Il poursuit cet objectif : ${goal}. Plusieurs habitants ont néanmoins soulevé un problème : ${drawback}. En réponse, la mairie a annoncé cette mesure complémentaire : ${response}. L’expérimentation sera évaluée après six mois, et la mesure ne sera prolongée que si le bilan confirme son utilité.`,
    prompts: ['Quel dispositif va être testé ?', 'Quel objectif est poursuivi ?', 'Quelle difficulté a été signalée ?', 'Quelle réponse la mairie a-t-elle prévue ?'],
    variants: [
      ['Une navette de soirée', 'Faciliter le retour des salariés', 'La navette ne dessert pas le quartier des Aulnes', 'Ajouter un arrêt près du quartier'],
      ['Un ramassage sur rendez-vous', 'Éviter les dépôts encombrants sur les trottoirs', 'Les inscriptions en ligne sont difficiles pour certains habitants', 'Permettre la réservation par téléphone'],
      ['Un marché de producteurs en semaine', 'Faciliter la vente directe', 'Les horaires coïncident avec la sortie des classes', 'Créer une zone de circulation séparée'],
      ['Un espace informatique dans la bibliothèque', 'Rendre le matériel numérique plus accessible', 'Tous les usagers ne savent pas se servir des appareils', 'Prévoir une permanence d’accompagnement'],
    ],
  },
  {
    text: ([option, benefit, cost, choice]) => `Le comité a étudié, parmi plusieurs solutions, cette proposition : ${option}. Elle présentait un avantage : ${benefit}. Le compte rendu souligne cependant ce désavantage : ${cost}. Pour l’année à venir, le comité a donc retenu une autre approche : ${choice}. Il prévoit de revenir sur la proposition initiale si les premiers résultats ne suffisent pas.`,
    prompts: ['Quelle proposition initiale a été étudiée ?', 'Quel en était le principal avantage ?', 'Qu’est-ce qui a pesé contre cette option ?', 'Quelle approche sera mise en œuvre d’abord ?'],
    variants: [
      ['Agrandir la cuisine collective', 'Accueillir deux groupes de plus par jour', 'Interrompre les activités pendant les travaux', 'Répartir les groupes sur deux sites'],
      ['Acheter un véhicule de livraison', 'Maîtriser les horaires de circulation', 'Supporter des frais d’entretien élevés', 'Partager un véhicule avec une association'],
      ['Remplacer les anciens luminaires', 'Réduire la consommation sur plusieurs années', 'Mobiliser une grande part du budget actuel', 'Équiper d’abord les salles les plus utilisées'],
      ['Construire un nouveau dépôt', 'Doubler la capacité de stockage', 'Augmenter les déplacements des équipes', 'Réorganiser le dépôt existant'],
    ],
  },
  {
    text: ([rate, move, outside, advice]) => `Extrait d’un rapport municipal. Le tableau de bord suit désormais cette donnée : ${rate}. Après la première phase, le bilan indique ceci : ${move}. Il serait toutefois prématuré d’attribuer le changement au programme, car un événement extérieur est survenu pendant la même période : ${outside}. Les auteurs préconisent cette vérification : ${advice}.`,
    prompts: ['Quelle donnée est examinée ?', 'Quel changement est constaté ?', 'Quel facteur complique l’attribution du résultat ?', 'Que suggèrent les auteurs pour vérifier ce résultat ?'],
    variants: [
      ['Le nombre de cyclistes', 'Une progression le matin', 'Un chantier a ralenti la circulation automobile', 'Observer les trajets après la fin du chantier'],
      ['La fréquentation du marché', 'Une baisse en semaine', 'Plusieurs commerçants ont suspendu leur activité', 'Refaire le comptage lorsque tous les stands seront ouverts'],
      ['La consommation d’électricité', 'Une diminution dans les bureaux', 'La température a été plus douce que d’habitude', 'Comparer des semaines aux températures similaires'],
      ['Le volume de déchets triés', 'Une hausse dans les immeubles', 'Un important déménagement a eu lieu dans le quartier', 'Étendre la mesure sur plusieurs mois'],
    ],
  },
  {
    text: ([topic, positive, missing, request]) => `Lettre au rédacteur. Votre article sur ${topic} a le mérite de rappeler ceci : ${positive}. Il passe cependant sous silence le point suivant : ${missing}. Si votre journal souhaite permettre au public de se faire une opinion éclairée, je vous invite à publier ceci : ${request}. Un complément de ce type serait plus utile qu’une simple reprise du communiqué initial.`,
    prompts: ['Quel sujet traitait l’article ?', 'Quel mérite la lettre reconnaît-elle à l’article ?', 'Quelle information a été omise ?', 'Quel complément le lectorat devrait-il recevoir ?'],
    variants: [
      ['la rénovation de la mairie', 'Le bâtiment est difficile à chauffer', 'Des services devront déménager pendant les travaux', 'Le calendrier des fermetures et des déménagements'],
      ['la carte des transports', 'Les trajets de banlieue sont trop longs', 'Certains quartiers perdent une correspondance', 'Une comparaison des anciennes et nouvelles dessertes'],
      ['la fermeture du centre de tri', 'Le coût de fonctionnement a augmenté', 'Une partie des employés ignore encore son affectation', 'Les mesures de reclassement prévues'],
      ['l’éclairage du parc', 'Des lampes tombent régulièrement en panne', 'Les riverains signalent aussi des nuisances lumineuses', 'Une étude de l’éclairage orienté vers les habitations'],
    ],
  },
  {
    text: ([project, praise, fact, critique]) => `Chronique. À propos de ${project}, le dossier de presse annonce fièrement : « ${praise} ». La promesse est séduisante. Elle l’est d’autant plus si l’on néglige le petit détail suivant : ${fact}. On est donc tenté d’y voir surtout ceci : ${critique}. Avant de célébrer une transformation, il faudrait au moins examiner la pratique quotidienne.`,
    prompts: ['De quelle initiative parle la chronique ?', 'Quelle promesse est citée ?', 'Quel fait est opposé à la promesse ?', 'Quelle interprétation résume la critique de l’auteur ?'],
    variants: [
      ['la nouvelle procédure d’inscription', 'Une seule démarche suffira', 'Le formulaire doit être signé de nouveau à chaque étape', 'L’ancien fonctionnement sous une présentation neuve'],
      ['le portail des archives', 'Tout sera consultable en ligne', 'Les dossiers les plus demandés sont exclus de la numérisation', 'Une modernisation qui évite les usages prioritaires'],
      ['le service de réservation', 'Plus d’attente au guichet', 'La confirmation doit toujours être retirée au guichet', 'Le déplacement de la file vers un autre moment'],
      ['le nouveau réseau express', 'Tous les trajets seront plus rapides', 'Deux correspondances viennent s’ajouter aux trajets de périphérie', 'Une amélioration présentée comme générale alors qu’elle est sélective'],
    ],
  },
  {
    text: ([rule, purpose, example, verdict]) => `Tribune. La nouvelle règle relative à ${rule} se présente comme un progrès de l’équité : ${purpose}. Prenons pourtant ce cas concret : ${example}. Si la règle s’applique sans possibilité d’ajustement, elle conduit au paradoxe suivant : ${verdict}. Ce n’est donc pas tant le parti pris de départ qu’il faut revoir que la façon de le mettre en œuvre.`,
    prompts: ['Quel domaine est visé par la règle ?', 'Quelle intention la règle affiche-t-elle ?', 'Quel cas révèle une limite du dispositif ?', 'Quel effet paradoxal l’auteur prévoit-il ?'],
    variants: [
      ['l’accès aux jardins collectifs', 'Mettre tous les habitants sur un pied d’égalité', 'Les dossiers doivent être déposés à un horaire incompatible avec certains emplois', 'Une règle commune exclut une partie de ceux qu’elle vise à inclure'],
      ['la location des salles publiques', 'Répartir les créneaux selon les besoins', 'Les petites associations n’ont pas de personnel pour constituer un dossier complexe', 'Une procédure censée équilibrer les chances favorise les structures les mieux équipées'],
      ['la facturation de l’eau', 'Encourager les économies par un tarif progressif', 'Plusieurs logements sont regroupés sur un même compteur', 'Un foyer économe peut payer le tarif réservé aux gros consommateurs'],
      ['l’inscription aux formations', 'Servir les candidats dans l’ordre de leur demande', 'Les annonces sont diffusées avant l’ouverture du réseau dans certaines zones', 'L’ordre d’arrivée reflète un écart d’accès plutôt qu’une différence de délai volontaire'],
    ],
  },
];

export function additionalReadingGroups(version: number): SourceGroup[] {
  return series.map(({ text, prompts, variants }) => {
    const details = variants[version];
    return {
      source: text(details),
      items: prompts.map((prompt, index) => ({
        prompt,
        answer: details[index],
        distractors: variants.filter((_, variant) => variant !== version).map(variant => variant[index]),
      })),
    };
  });
}
