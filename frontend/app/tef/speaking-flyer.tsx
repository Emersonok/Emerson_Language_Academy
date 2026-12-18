type Artwork = [publisher: string, illustration: string, palette: 'ink' | 'moss' | 'plum' | 'clay' | 'ocean' | 'gold', detail: string];

const artwork = {
  A: [
    ['Studio Clair de Rue', '📷', 'ink', 'Trois sorties sur le terrain'],
    ['Les Petites Annonces du Métro', '🔑', 'clay', 'Location meublée de courte durée'],
    ['Club du Lac des Pins', '🛶', 'ocean', 'Deux jours sur l’eau'],
    ['Marché de la Place Haute', '🧵', 'gold', 'Appel aux artisans et créateurs'],
    ['Boulangerie La Mie Dorée', '🥐', 'clay', 'Préparation et dégustation'],
    ['La Roue Solidaire', '🚲', 'moss', 'Des vélos pour les trajets du quotidien'],
    ['Troupe Les Coulisses', '🎭', 'plum', 'Adultes débutants bienvenus'],
    ['Refuge des Aiguilles', '🏔️', 'ocean', 'Nuitées sur réservation'],
    ['Maison de quartier Les Tilleuls', '🧥', 'gold', 'Bénévoles recherchés'],
    ['Le Bureau Ouvert', '💻', 'ink', 'Formules à la journée ou au mois'],
    ['Pension Les Quatre Pattes', '🐾', 'clay', 'Accueil pendant les vacances'],
    ['Office de tourisme du Val', '🚆', 'ocean', 'Une journée sur les rails'],
    ['L’Établi Ouvert', '🧰', 'gold', 'Petits appareils électroménagers'],
    ['Jardin des Voisins', '🌱', 'moss', 'Parcelles disponibles au printemps'],
    ['Médiathèque Marguerite-Duras', '💬', 'plum', 'Rencontres en soirée'],
    ['Carrefour des Métiers', '🛠️', 'ink', 'Rencontres et démonstrations'],
    ['Les Sentiers du Soir', '🌙', 'plum', 'Observation du ciel en groupe'],
    ['Centre culturel La Traverse', '🏛️', 'gold', 'Réunions et événements privés'],
    ['Secours du Quartier', '🩹', 'clay', 'Formation sur une journée'],
    ['Cinéma des Passages', '🎞️', 'ink', 'Un abonnement pour la semaine'],
  ],
  B: [
    ['Café Les Deux Langues', '☕', 'clay', 'Le jeudi à 18 h · entrée libre'],
    ['Les Foulées du Canal', '👟', 'ocean', '1, 3 ou 5 km · marche admise'],
    ['Résidence Les Aulnes', '🚲', 'moss', 'Local à vélos · arrêt de bus devant la résidence'],
    ['Bibliothèque d’Objets Le Partage', '🧰', 'gold', 'Matériel vérifié à chaque retour'],
    ['Cinéma Le Fauteuil Rouge', '🎬', 'plum', 'Missions à la carte · initiation sur place'],
    ['Ferme des Saules', '🐑', 'moss', 'Dimanche · ateliers sous la grange'],
    ['La Caisse de Saison', '🥕', 'clay', 'Fiche-recette incluse · retrait hebdomadaire'],
    ['Théâtre Les Planches', '🎭', 'plum', 'Séance découverte gratuite · petits rôles proposés'],
    ['Balades de la Rivière', '🌿', 'moss', 'Deux heures · numéro d’urgence du guide disponible'],
    ['Centre culturel La Page', '📚', 'gold', 'Tables fournies · dons transmis à la médiathèque'],
    ['Réseau MétroBus', '🚌', 'ink', 'Trajets illimités · services de nuit inclus'],
    ['Cuisine Minute', '🍲', 'clay', 'Trois plats en 30 minutes · ingrédients fournis'],
    ['Auberge du Quai', '🛏️', 'ocean', 'Chambres privées · étage calme après 22 h'],
    ['Collectif Arrêts Accessibles', '📋', 'ink', 'Une matinée · relevés transmis à la municipalité'],
    ['Café Réparation', '🔧', 'gold', 'Diagnostic gratuit · conseils sur les pièces'],
    ['Chorale À Plusieurs Voix', '🎵', 'plum', 'Deux répétitions d’essai · sans audition'],
    ['Le Bureau du Parc', '💻', 'ink', 'Journée découverte · salle silencieuse et cabines'],
    ['Les Gestes Qui Comptent', '🩹', 'clay', 'Quatre heures · exercices progressifs en petits groupes'],
    ['Jardin de la Clairière', '🌱', 'moss', 'Outils fournis · missions ponctuelles'],
    ['Festival Fenêtre Ouverte', '🎥', 'ocean', 'Séances en matinée · débat après projection'],
  ],
} satisfies Record<'A' | 'B', Artwork[]>;

export default function SpeakingFlyer({ part, index, prompt }: {
  part: 'A' | 'B'; index: number; prompt: string[];
}) {
  const [publisher, illustration, palette, detail] = artwork[part][index];
  const [title, announcement, cue] = prompt;
  const phone = `514 555 01${String(index + 1).padStart(2, '0')}`;
  return (
    <div className="tef-speaking">
      <div className="tef-speaking-instructions">
        <p>{part === 'A'
          ? 'Vous avez lu cette annonce et elle vous intéresse. Vous téléphonez pour obtenir des renseignements.'
          : 'Vous avez lu cette annonce. Vous en parlez à un ami ou à une amie pour lui proposer d’y participer ou d’en profiter.'}</p>
        <ul>
          {part === 'A' ? (
            <>
              <li>Posez une dizaine de questions en vous appuyant sur l’annonce.</li>
              <li>Votre partenaire joue le rôle de la personne qui répond à l’appel.</li>
            </>
          ) : (
            <>
              <li>Présentez l’annonce et expliquez pourquoi elle pourrait lui plaire.</li>
              <li>Répondez à ses objections à l’aide d’arguments et d’exemples.</li>
            </>
          )}
        </ul>
      </div>
      <figure className={`tef-flyer tef-flyer--${palette} tef-flyer--layout-${index % 4} tef-flyer--part-${part.toLowerCase()}`} aria-label={`Annonce : ${title}`}>
        <div className="tef-flyer-paper">
          <div className="tef-flyer-art" aria-hidden="true"><span>{illustration}</span></div>
          <div className="tef-flyer-copy">
            <p className="tef-flyer-publisher">{publisher}</p>
            <h5>{title}</h5>
            <p>{announcement}</p>
            <p className="tef-flyer-detail">{detail}</p>
          </div>
        </div>
        {part === 'A' && (
          <div className="tef-flyer-contact">
            <p>Renseignements · <span>{phone}</span></p>
            <div className="tef-flyer-tabs" aria-hidden="true">
              {Array.from({ length: 6 }, (_, tab) => <span key={tab}>Tél. {phone}</span>)}
            </div>
          </div>
        )}
      </figure>
      <details className="tef-speaking-hint">
        <summary>{part === 'A' ? 'Pistes pour préparer vos questions' : 'Objection à jouer'}</summary>
        <p>{part === 'A' ? `Vous pouvez demander des précisions sur ces points : ${cue}.` : cue}</p>
      </details>
    </div>
  );
}
