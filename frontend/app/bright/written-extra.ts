import type { Language, Row } from './bank';

export const extraWritten: Record<Language, Row[][]> = {
  en: [
    [
      ['@ has two ___.', 'sisters', 'sister', 'sister’s', 'Use a plural noun after two.'],
      ['This bag belongs to @. It is ___ bag.', 'their', 'they', 'theirs', 'Use a possessive determiner before a noun.'],
      ['@ lives ___ London.', 'in', 'on', 'at', 'Use in with cities.'],
    ],
    [
      ['When @ arrived, everyone ___ dinner.', 'was eating', 'eats', 'has eaten', 'The past continuous gives the background action in progress.'],
      ['@ bought ___ umbrella before leaving.', 'an', 'some', 'any', 'Use an before a singular count noun that begins with a vowel sound.'],
      ['There isn’t ___ milk left, so @ is going out to buy some.', 'much', 'many', 'a few', 'Use much with uncountable nouns such as milk.'],
    ],
    [
      ['@ asked me ___ I could stay a little longer.', 'whether', 'that', 'what', 'Whether introduces an indirect yes-or-no question.'],
      ['@ is used to ___ up early.', 'getting', 'get', 'got', 'In be used to, to is a preposition followed by a noun or an -ing form.'],
      ['When we arrived, @ ___ already left.', 'had', 'has', 'would', 'The past perfect places the departure before another past event.'],
    ],
    [
      ['That ___ have been @ at the meeting. @ was abroad that week.', 'can’t', 'needn’t', 'would rather', 'Can’t have expresses a deduction that something was impossible.'],
      ['@ regrets ___ the invitation before checking the date.', 'accepting', 'to accept', 'accept', 'Regret plus an -ing form looks back on an action.'],
      ['The report is believed ___ by @ last year.', 'to have been written', 'having been written', 'to be wrote', 'Use the perfect passive infinitive for a reported earlier action.'],
    ],
    [
      ['Had @ known about the roadworks, the delivery ___ earlier.', 'would have left', 'has left', 'will leave', 'Had + subject + participle inverts an unreal past conditional.'],
      ['It was the missing signature ___ caused the delay, according to @.', 'that', 'what', 'where', 'It-clefts use that to introduce the clause after the focused element.'],
      ['No sooner ___ the room than the phone rang.', 'had @ left', '@ had left', 'had @ leave', 'Fronted no sooner requires inversion and pairs with than.'],
    ],
    [
      ['@ called the response “damning with faint praise.” What happened?', 'Mild approval conveyed an unfavorable judgment.', 'The response contained an explicit threat.', 'The response was enthusiastic.', 'Faint praise can imply criticism because the approval is so limited.'],
      ['@ wrote “the finding is suggestive, at best.” What does “at best” do here?', 'It limits how strong the finding can reasonably be considered.', 'It presents the finding as conclusive.', 'It identifies the most successful participant.', 'At best marks the upper limit of the evaluation.'],
      ['@ described the delay as “a blessing in disguise.” What does that mean?', 'A difficulty turned out to be beneficial.', 'A benefit was deliberately concealed.', 'The schedule stayed the same.', 'A blessing in disguise is an apparently negative event with an unexpected benefit.'],
    ],
  ],
  fr: [
    [
      ['@ a deux ___.', 'sœurs', 'sœur', 'sœurs de', 'Après deux, on utilise un nom au pluriel.'],
      ['@ habite ___ Paris.', 'à', 'au', 'en', 'On emploie à devant un nom de ville.'],
      ['@ et son ami ___ à la piscine.', 'vont', 'va', 'aller', 'Deux sujets coordonnés demandent ici la troisième personne du pluriel.'],
    ],
    [
      ['@ aime cette veste, mais ___ préfère est trop chère.', 'celle qu’on', 'celui qu’on', 'ceux qu’on', 'Celle reprend ici le nom féminin singulier veste.'],
      ['Il n’y a plus ___ lait. @ va en acheter.', 'de', 'du', 'des', 'Après une négation de quantité, du devient généralement de.'],
      ['@ montre ses photos ___ amis.', 'aux', 'à les', 'au', 'À et les se contractent en aux.'],
    ],
    [
      ['@ ne sait pas ___ la réunion aura lieu demain.', 'si', 'que', 'qui', 'Si introduit une interrogation indirecte totale.'],
      ['@ a retrouvé le dossier ___ tout le monde parlait.', 'dont', 'que', 'où', 'Dont reprend le complément introduit par de dans parler de.'],
      ['Quand @ est arrivé, le train ___ déjà parti.', 'était', 'sera', 'aurait', 'Le plus-que-parfait marque ici l’antériorité du départ.'],
    ],
    [
      ['@ attendra jusqu’à ce que vous ___ prêts.', 'soyez', 'êtes', 'serez', 'Jusqu’à ce que commande le subjonctif.'],
      ['Les clés que @ a ___ étaient sur le bureau.', 'trouvées', 'trouvé', 'trouvés', 'Le participe s’accorde avec le complément direct féminin pluriel placé avant avoir.'],
      ['@ a travaillé de façon à ce que tout ___ prêt à temps.', 'soit', 'est', 'sera', 'De façon à ce que introduit un but et commande le subjonctif.'],
    ],
    [
      ['@ a pris la parole, ___ l’on ne l’ait pas sollicité.', 'quoique', 'quoi que', 'puisque', 'Quoique signifie bien que et introduit une concession.'],
      ['___ les difficultés rencontrées, @ maintient le projet.', 'Nonobstant', 'Pourvu que', 'Dès lors que', 'Nonobstant signifie malgré et peut introduire un groupe nominal.'],
      ['@ accepte une baisse du tarif, ___ le périmètre soit maintenu.', 'pour autant que', 'du fait que', 'parce que', 'Pour autant que introduit la condition à laquelle l’accord est subordonné.'],
    ],
    [
      ['@ dit que le rapport « pèche par excès de prudence ». Que reproche-t-on au rapport ?', 'Sa prudence excessive.', 'Son manque total de prudence.', 'L’absence de données chiffrées.', 'Pécher par signifie ici présenter un défaut dû à un excès.'],
      ['@ parle d’un « accord de façade ». Qu’est-ce que cela laisse entendre ?', 'L’accord est surtout apparent.', 'L’accord traite de la rénovation d’un bâtiment.', 'L’accord est définitif et largement accepté.', 'De façade désigne ici une apparence qui dissimule la réalité.'],
      ['@ résume la situation par « le remède est pire que le mal ». Quel est le jugement porté ?', 'La solution aggrave la situation.', 'Le problème était impossible à détecter.', 'La solution a été appliquée trop tard.', 'Cette formule indique que les effets de la solution sont plus graves que le problème initial.'],
    ],
  ],
};
