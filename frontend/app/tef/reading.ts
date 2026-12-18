import type { SourceGroup } from './questions';

export const readingGroups: SourceGroup[] = [
  {
    source: 'Médiathèque des Érables — À compter du 3 mars, la salle de lecture ouvre le dimanche de 13 h à 17 h. Les dimanches, le service de prêt est indisponible : les documents doivent être empruntés en semaine. Le retour des livres reste possible dans la boîte extérieure. Pour assister aux lectures publiques du premier dimanche du mois, il faut réserver avant le jeudi précédent.',
    items: [
      { prompt: 'Quel espace ouvre désormais le dimanche ?', answer: 'La salle de lecture', distractors: ['La salle informatique', 'Le guichet de prêt', 'Le local des archives'] },
      { prompt: 'Que peut-on faire un dimanche après-midi ?', answer: 'Rendre un livre dans la boîte extérieure', distractors: ['Emprunter un document au guichet', 'Consulter les archives municipales', 'Renouveler une carte auprès du personnel'] },
      { prompt: 'À quelle fréquence ont lieu les lectures publiques ?', answer: 'Une fois par mois', distractors: ['Tous les dimanches', 'Chaque jeudi', 'Deux fois par mois'] },
      { prompt: 'Que doit faire une personne souhaitant assister à une lecture ?', answer: 'Réserver avant le jeudi qui précède', distractors: ['Acheter un billet le dimanche matin', 'Rapporter un livre le jour même', 'Demander l’autorisation du bibliothécaire'] },
    ],
  },
  {
    source: 'De : Coordination des bénévoles. Objet : collecte de samedi. Merci d’arriver par la rue des Lilas : l’entrée principale sera réservée aux véhicules qui livrent les dons. Le tri commencera à 9 h et s’arrêtera à midi. Les nouveaux bénévoles suivront une présentation de quinze minutes avant de rejoindre une équipe. Nous fournirons le repas aux personnes qui restent pour préparer les colis l’après-midi.',
    items: [
      { prompt: 'Par où les bénévoles doivent-ils entrer ?', answer: 'Par la rue des Lilas', distractors: ['Par l’entrée principale', 'Par le quai des livraisons', 'Par la cuisine'] },
      { prompt: 'Pourquoi l’entrée principale est-elle réservée ?', answer: 'Pour faciliter la livraison des dons', distractors: ['Pour accueillir les nouveaux bénévoles', 'Pour donner accès au repas', 'Pour contrôler les colis déjà prêts'] },
      { prompt: 'Que feront les nouveaux bénévoles avant le tri ?', answer: 'Ils assisteront à une brève présentation.', distractors: ['Ils prépareront le repas.', 'Ils déchargeront les véhicules.', 'Ils choisiront seuls les colis.'] },
      { prompt: 'À qui le repas est-il offert ?', answer: 'Aux personnes qui aident à préparer les colis l’après-midi', distractors: ['Aux livreurs uniquement', 'À tout visiteur du matin', 'Aux seuls bénévoles expérimentés'] },
    ],
  },
  {
    source: 'À louer : studio meublé près de la station Laurier, du 1er juin au 31 août seulement. Le prix comprend l’eau et le chauffage. L’électricité et Internet restent à la charge de la personne qui loue. Le propriétaire accepte les visites le mercredi soir sur rendez-vous. La signature d’un bail pour une partie de cette période est possible, à condition de rester au moins six semaines.',
    items: [
      { prompt: 'Quel service est compris dans le prix ?', answer: 'Le chauffage', distractors: ['Internet', 'L’électricité', 'Un abonnement de métro'] },
      { prompt: 'Quand peut-on visiter le studio ?', answer: 'Le mercredi soir', distractors: ['Tous les soirs', 'Le samedi matin', 'Le premier jour du mois'] },
      { prompt: 'Quel est le séjour minimum ?', answer: 'Six semaines', distractors: ['Trois mois', 'Deux nuits', 'Un mois exact'] },
      { prompt: 'À qui cette annonce pourrait-elle convenir ?', answer: 'À une personne cherchant un logement temporaire pour juillet et août', distractors: ['À une famille cherchant un appartement permanent', 'À un touriste de passage pour un week-end', 'À une personne qui veut emménager en septembre'] },
    ],
  },
  {
    source: 'Le cinéma du Canal vous informe que la projection de 19 h est déplacée à 20 h 30 en raison d’un réglage technique. Les billets déjà achetés restent valables. Les spectateurs qui ne peuvent pas venir à la nouvelle heure peuvent demander un remboursement à la caisse jusqu’à vendredi. Le débat avec la réalisatrice, prévu après le film, aura finalement lieu en ligne dimanche à 18 h.',
    items: [
      { prompt: 'À quelle heure la projection commence-t-elle ?', answer: 'À 20 h 30', distractors: ['À 18 h', 'À 19 h', 'À 21 h'] },
      { prompt: 'Quelle démarche faut-il faire pour utiliser un billet déjà acheté ?', answer: 'Présenter le billet existant', distractors: ['Échanger le billet au guichet', 'Racheter une entrée en ligne', 'Contacter la réalisatrice'] },
      { prompt: 'Où peut-on demander le remboursement ?', answer: 'À la caisse', distractors: ['Sur le site du débat', 'À la mairie', 'Auprès du technicien'] },
      { prompt: 'Que devient le débat ?', answer: 'Il se tient en ligne le dimanche.', distractors: ['Il est annulé.', 'Il précède désormais la projection.', 'Il reste prévu dans la salle après le film.'] },
    ],
  },
  {
    source: 'Mardi, une fuite a interrompu l’arrosage automatique du jardin collectif. Le comité invite les personnes disponibles à arroser uniquement les jeunes semis à la main, avant 9 h ou après 18 h. La mairie a mis deux citernes à disposition près du portail. Les plantations adultes résisteront quelques jours sans intervention. La réparation est prévue jeudi matin si la pièce commandée est livrée à temps.',
    items: [
      { prompt: 'Quelle action les bénévoles doivent-ils privilégier ?', answer: 'Arroser à la main les jeunes semis', distractors: ['Arroser toutes les plantes', 'Remplacer les tuyaux', 'Déplacer les citernes'] },
      { prompt: 'À quel moment peut-on arroser ?', answer: 'Après 18 h', distractors: ['À midi', 'À 15 h', 'Uniquement jeudi matin'] },
      { prompt: 'Où trouve-t-on les réserves d’eau ?', answer: 'Près du portail', distractors: ['Dans les serres', 'Derrière la mairie', 'Sur le chantier'] },
      { prompt: 'De quoi dépend le rendez-vous de réparation ?', answer: 'De l’arrivée à temps d’une pièce', distractors: ['Du recrutement de bénévoles', 'De la croissance des plantations adultes', 'De l’autorisation des jardiniers'] },
    ],
  },
  {
    source: 'Après six mois d’essai, le conseil maintient les horaires élargis du centre sportif le samedi, mais abandonne l’ouverture tardive en semaine. Le bilan signale que les cours du samedi affichent complet et qu’une longue liste d’attente persiste. Le nombre de visiteurs après 21 h les jours ouvrables est en revanche resté faible. Le centre créera deux cours supplémentaires dès avril sans modifier le prix de l’abonnement.',
    items: [
      { prompt: 'Quelle mesure est conservée ?', answer: 'Les horaires élargis du samedi', distractors: ['L’ouverture après 21 h en semaine', 'La fermeture le samedi', 'Les cours gratuits en soirée'] },
      { prompt: 'Quel élément soutient cette décision ?', answer: 'Les cours du samedi sont complets.', distractors: ['Les cours du samedi attirent peu de monde.', 'La fréquentation en semaine a doublé après 21 h.', 'Le prix a fortement augmenté.'] },
      { prompt: 'Qu’est-ce qui change en avril ?', answer: 'Deux cours sont ajoutés.', distractors: ['Le centre ferme trois jours par semaine.', 'Les abonnements deviennent gratuits.', 'La liste d’attente est supprimée sans nouveaux cours.'] },
      { prompt: 'Quelle conclusion résume le bilan ?', answer: 'La demande justifie certaines extensions d’horaires seulement.', distractors: ['Les essais ont tous échoué.', 'L’abonnement est jugé trop cher.', 'La demande est uniforme quel que soit le moment.'] },
    ],
  },
  {
    source: 'Courrier des lecteurs. On nous présente la suppression du guichet comme une simplification. Il est vrai que le portail en ligne évite un déplacement à certains habitants. Pour d’autres, il déplace simplement le problème : ils font maintenant la queue à la bibliothèque pour obtenir de l’aide. Pourquoi ne pas garder un créneau d’accueil sur rendez-vous pour les démarches complexes ?',
    items: [
      { prompt: 'Quel avantage numérique l’auteur reconnaît-il ?', answer: 'Certains habitants évitent un déplacement.', distractors: ['Toutes les demandes sont traitées plus vite.', 'La bibliothèque peut réduire ses horaires.', 'Les démarches complexes ont disparu.'] },
      { prompt: 'Que signifie « il déplace simplement le problème » ?', answer: 'Les difficultés se manifestent désormais ailleurs.', distractors: ['Les services ont tous déménagé.', 'Les habitants doivent changer d’adresse.', 'Le problème a été résolu par le portail.'] },
      { prompt: 'Quelle solution est proposée ?', answer: 'Maintenir un accueil sur rendez-vous pour les dossiers complexes', distractors: ['Fermer la bibliothèque', 'Rendre toutes les démarches obligatoirement numériques', 'Rétablir le guichet à temps plein'] },
      { prompt: 'Quelle attitude l’auteur adopte-t-il ?', answer: 'Une critique nuancée', distractors: ['Un enthousiasme sans réserve', 'Une indifférence complète', 'Un rejet de tout service numérique'] },
    ],
  },
  {
    source: 'Le syndicat des commerçants attribue la hausse de fréquentation au marché nocturne. Le rapport municipal est plus prudent : le marché a coïncidé avec la piétonnisation d’une rue et la gratuité du bus deux soirs par semaine. De plus, les comptages de l’année précédente n’avaient pas été effectués à la même période. Le rapport demande de renouveler les mesures selon un calendrier comparable.',
    items: [
      { prompt: 'Quel lien le syndicat établit-il ?', answer: 'Le marché nocturne aurait attiré davantage de visiteurs.', distractors: ['Les visiteurs ont provoqué la fermeture du marché.', 'La gratuité du bus aurait fait baisser la fréquentation.', 'La mairie aurait supprimé le marché.'] },
      { prompt: 'Quel autre facteur pourrait avoir joué ?', answer: 'La transformation d’une rue en zone piétonne', distractors: ['Une hausse du tarif du bus', 'Le déménagement des commerçants', 'La fermeture d’une partie des stands'] },
      { prompt: 'Quel problème présente la comparaison annuelle ?', answer: 'Les périodes de mesure ne correspondaient pas.', distractors: ['Les chiffres de cette année ont disparu.', 'Toutes les mesures ont été réalisées le même jour.', 'Les comptages utilisaient des monnaies différentes.'] },
      { prompt: 'Que préconise le rapport ?', answer: 'Mesurer à nouveau sur des périodes comparables', distractors: ['Abandonner tout comptage', 'Donner raison au syndicat immédiatement', 'Réserver les mesures aux jours sans bus'] },
    ],
  },
  {
    source: 'Le festival envisageait de remplacer la billetterie par un prix libre. Après consultation, il a conservé un tarif fixe pour les séances du soir et introduit une contribution libre en matinée. La direction explique que cette formule garde une source de revenus prévisible tout en ouvrant certaines séances à un public plus large. L’association de spectateurs souhaiterait toutefois que la formule soit testée aussi un soir de semaine.',
    items: [
      { prompt: 'Quel changement est prévu pour les matinées ?', answer: 'Une contribution libre', distractors: ['Un tarif fixe plus élevé', 'Un accès réservé aux professionnels', 'La suppression de toutes les séances'] },
      { prompt: 'Pourquoi maintenir un tarif fixe le soir ?', answer: 'Pour conserver des revenus prévisibles', distractors: ['Pour empêcher toute réservation', 'Pour diminuer le nombre de séances', 'Pour réserver le festival aux abonnés'] },
      { prompt: 'Qu’aimerait l’association de spectateurs ?', answer: 'Tester la contribution libre un soir de semaine', distractors: ['Rétablir un tarif fixe partout', 'Remplacer le festival par des ateliers', 'Supprimer les séances du matin'] },
      { prompt: 'Comment qualifier la décision de la direction ?', answer: 'Un compromis entre accès et stabilité financière', distractors: ['Un rejet de toute expérimentation', 'L’adoption intégrale de l’idée de départ', 'Une mesure prise sans consulter personne'] },
    ],
  },
  {
    source: 'Dans une tribune, une urbaniste relève que l’expression « quartier à taille humaine » gagne du terrain à mesure que son sens se brouille. Pour une famille, elle peut évoquer une école à proximité ; pour une personne âgée, des bancs et des traversées sûres. L’autrice propose de rendre cette ambition mesurable à partir de parcours concrets, plutôt que de classer les quartiers selon leur seule densité.',
    items: [
      { prompt: 'Quel problème l’autrice voit-elle dans l’expression citée ?', answer: 'Son sens devient flou malgré sa popularité.', distractors: ['Elle est devenue trop rare.', 'Elle concerne seulement les quartiers ruraux.', 'Elle fournit une définition trop précise.'] },
      { prompt: 'Pourquoi mentionne-t-elle les familles et les personnes âgées ?', answer: 'Pour illustrer des besoins différents', distractors: ['Pour réserver le quartier à ces seuls groupes', 'Pour comparer leurs revenus', 'Pour montrer qu’ils font les mêmes trajets'] },
      { prompt: 'Sur quoi propose-t-elle de fonder l’évaluation ?', answer: 'Sur des parcours concrets', distractors: ['Sur la densité seule', 'Sur le nombre de slogans', 'Sur le coût des logements uniquement'] },
      { prompt: 'Quelle idée centrale la tribune défend-elle ?', answer: 'Une formule populaire doit être traduite en critères concrets.', distractors: ['La densité explique toutes les qualités d’un quartier.', 'Un critère unique convient à tous les habitants.', 'Les trajets individuels ne révèlent aucun besoin collectif.'] },
    ],
  },
];
