import { extraWritten } from './written-extra';
import { forms } from './variants';
import { moreWritten } from './written-long';
import { moreListening, type ListeningItem } from './listening-long';

export type Language = 'en' | 'fr';
export type Section = 'written' | 'listening';
export const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export const testNumbers = Array.from({ length: 10 }, (_, index) => index + 1);
export const questionsPerBand = 10;
export const questionCount = levels.length * questionsPerBand;
export const bandPass = 7;
export const seconds = { written: 45, listening: 60 } as const;

export type Row = [prompt: string, correct: string, wrong: string, wrongAgain: string, reason: string];
type Band = [topic: string, rows: [Row, Row]];
export type Question = { prompt: string; audio?: string; choices: string[]; correct: number; reason: string; topic: string; band: typeof levels[number] };

const written: Record<Language, Band[]> = {
  en: [
    ['Basic grammar', [
      ['@ works near the station. Where ___ @ work?', 'does', 'do', 'is', 'Use does before a third-person singular subject and the base form of the verb.'],
      ['Every morning, @ ___ a glass of water.', 'drinks', 'drink', 'drinking', 'Add -s to the verb in the present simple with a third-person singular subject.'],
    ]],
    ['Tenses and determiners', [
      ['@ ___ the first bus yesterday.', 'missed', 'has missed', 'misses', 'Yesterday refers to a finished past time, so use the past simple.'],
      ['Look! @ ___ across the square right now.', 'is walking', 'walked', 'walks', 'Use the present continuous for an action in progress now.'],
    ]],
    ['Clauses and time', [
      ['@ has lived here ___ 2020.', 'since', 'for', 'during', 'Use since with the starting point of an ongoing situation.'],
      ['If the shop is open, @ ___ there after work.', 'will go', 'would have gone', 'had gone', 'Use will in the result clause for a possible future condition.'],
    ]],
    ['Advanced structures', [
      ['If @ had read the notice, the delay ___ as a surprise.', 'would not have come', 'will not come', 'does not come', 'Use would have plus a past participle for an unreal past result.'],
      ['@ wishes the neighbors ___ playing music so late.', 'would stop', 'will stop', 'have stopped', 'Wish plus would can express frustration and a desired change in behavior.'],
    ]],
    ['Emphasis and inversion', [
      ['Not until the following morning ___ the mistake.', 'did @ notice', '@ noticed', 'had @ notice', 'A fronted restrictive phrase such as not until triggers subject–auxiliary inversion.'],
      ['Rarely ___ such a detailed explanation.', 'has @ heard', '@ has heard', 'did @ heard', 'After fronted rarely, the auxiliary comes before the subject.'],
    ]],
    ['Register and implication', [
      ['___, @ argues that the conclusion goes beyond the evidence.', 'Plausible though the theory may seem', 'Though plausible may seem the theory', 'Plausibly as the theory may seemingly', 'Adjective + though + subject + verb is a formal concessive structure.'],
      ['@ described the agreement as “a means to an end.” What does this imply?', 'It serves a further purpose.', 'It is an end in itself.', 'It has formally expired.', 'A means to an end is a way of achieving some other objective.'],
    ]],
  ],
  fr: [
    ['Grammaire de base', [
      ['@ ___ dans un café près de la gare.', 'travaille', 'travaillent', 'travailler', 'Avec un sujet singulier à la troisième personne, on dit travaille.'],
      ['@ achète ___ pommes au marché.', 'des', 'du', 'de la', 'Des est l’article indéfini pluriel.'],
    ]],
    ['Temps et déterminants', [
      ['Hier, @ ___ le premier bus.', 'a raté', 'va rater', 'rate', 'Le passé composé présente ici une action terminée à un moment précis.'],
      ['Quand @ était enfant, cette rue ___ très calme.', 'était', 'sera', 'est', 'L’imparfait décrit l’état de la rue pendant une période passée.'],
    ]],
    ['Subordination et chronologie', [
      ['@ habite ici ___ 2020.', 'depuis', 'pendant', 'il y a', 'Depuis introduit le point de départ d’une situation qui continue.'],
      ['S’il fait beau demain, @ ___ à pied.', 'ira', 'irait', 'serait allé', 'Si + présent peut être suivi du futur simple pour une condition réalisable.'],
    ]],
    ['Structures complexes', [
      ['Bien que @ ___ le quartier, la nouvelle signalisation reste déroutante.', 'connaisse', 'connaît', 'connaîtra', 'Bien que introduit une concession et exige le subjonctif.'],
      ['Si la salle avait été libre, @ ___ la réunion plus tôt.', 'aurait commencé', 'commencera', 'commencerait', 'Si + plus-que-parfait appelle ici un résultat au conditionnel passé.'],
    ]],
    ['Concession et conditions', [
      ['___ les chiffres soient exacts, @ refuse d’en tirer cette conclusion.', 'Bien que', 'Après que', 'Depuis que', 'Bien que introduit une concession et commande le subjonctif.'],
      ['@ refuse de signer le document, ___ ce contrat comporte une clause ambiguë.', 'd’autant plus que', 'quitte à ce que', 'encore que', 'D’autant plus que renforce une décision en donnant une raison supplémentaire.'],
    ]],
    ['Registre et implicite', [
      ['@ juge cette réforme « pour le moins audacieuse ». Quelle nuance cette formule peut-elle introduire ?', 'Une réserve formulée avec retenue.', 'Une approbation sans réserve.', 'Une mesure exacte du risque.', 'Pour le moins peut atténuer la formulation d’un jugement critique.'],
      ['Selon @, cette promesse relève du « vœu pieux ». Que veut dire cette expression ?', 'Il s’agit d’un souhait peu susceptible de se réaliser.', 'La promesse a déjà été tenue.', 'Une décision officielle est imminente.', 'Un vœu pieux est un souhait qui a peu de chances de se concrétiser.'],
    ]],
  ],
};

const listeningTopics = {
  en: ['Everyday details', 'Plans and directions', 'Reasons and changes', 'Decisions and trade-offs', 'Implication and evidence', 'Irony and rhetorical stance'],
  fr: ['Détails du quotidien', 'Projets et itinéraires', 'Causes et changements', 'Décisions et compromis', 'Implicite et raisonnement', 'Ironie et portée du discours'],
};

export function getQuestions(language: Language, section: Section, test: number): Question[] {
  const [name, place, time, day, meeting, landmark, weather, ride, cost, condition, survey, metric, field, candidates] = forms[test - 1][language];
  const french = language === 'fr';
  const details: ListeningItem[] = french ? [
    [`Le départ est à ${time} heures. Arrive dix minutes avant.`, 'À quelle heure est le départ ?', `${time} heures`, 'midi', 'minuit'],
    [`J’ai vérifié : le rendez-vous est ${day}. La date sur l’ancien message est incorrecte.`, 'Quel jour est le rendez-vous ?', day, 'la veille', 'le lendemain'],
    [`Le lieu a changé. Le point de rendez-vous est désormais ici : ${meeting}.`, 'Quel est le nouveau lieu ?', meeting, place, 'la mairie'],
    [`Il faut tourner à gauche après ce repère : ${landmark}. Le portail est un peu plus loin.`, 'Quelle indication faut-il suivre ?', `Tourner à gauche après ce repère : ${landmark}`, 'Tourner à droite avant le repère', 'S’arrêter au premier croisement'],
    [`On a déplacé l’atelier à l’intérieur. Le problème venait de la météo : ${weather}. Le matériel était en bon état.`, 'Pourquoi a-t-on déplacé l’atelier ?', weather, 'une panne de matériel', 'un manque de place'],
    [`Le train a été annulé. On a trouvé une autre solution : ${ride}. On est même arrivés en avance.`, 'Comment le groupe a-t-il finalement voyagé ?', ride, 'en train', 'à pied'],
    [`L’offre la moins chère paraissait intéressante, mais elle excluait ce poste de dépense : ${cost}. L’offre complète revenait finalement moins cher.`, 'Quel poste était exclu de l’offre initiale ?', cost, 'aucun poste', 'toutes les taxes'],
    [`Je donnerais mon accord à une condition : ${condition}. En l’état, le projet me semble trop risqué.`, 'Que demande la personne avant de donner son accord ?', condition, 'l’annulation du projet', 'une mise en œuvre immédiate'],
    [`Les retours positifs proviennent de la dernière étape : ${survey}. Or, ceux qui ont abandonné avant n’y figurent pas.`, 'Quelle est la limite des retours recueillis ?', 'Ils excluent les personnes qui ont abandonné.', 'Ils portent uniquement sur les abandons.', 'Ils reflètent tous les avis.'],
    [`L’indicateur suivi — ${metric} — est monté après la campagne. Reste à savoir ce qui se serait passé sans elle.`, 'Quel point reste incertain ?', 'L’effet propre de la campagne', 'Le sens de la variation', 'La présence d’une campagne'],
    [`Quel admirable allègement : on exige toujours trois fois la même donnée, à savoir cette information : ${field}.`, 'Quelle est l’intention de la personne ?', 'Dénoncer une répétition par l’ironie.', 'Féliciter les auteurs du formulaire.', 'Demander la suppression de tous les formulaires.'],
    [`L’appel reste ouvert aux personnes ou groupes suivants : ${candidates}. Voilà du moins ce qu’annonce le règlement, dont les conditions sont en pratique impossibles à remplir.`, 'Quel décalage est souligné ?', 'L’ouverture officielle ne se traduit pas dans la pratique.', 'Le règlement a été rendu plus accessible.', 'L’appel a été fermé par une décision explicite.'],
  ] : [
    [`We leave at ${time} o’clock. Please be there ten minutes earlier.`, 'What time is the departure?', `${time} o’clock`, 'noon', 'midnight'],
    [`I checked, and our appointment is on ${day}. The date in the old message was wrong.`, 'What day is the appointment?', day, 'the day before', 'the day after'],
    [`The venue has changed. Let’s meet at the ${meeting} instead.`, 'Where should you go?', `the ${meeting}`, `the ${place}`, 'city hall'],
    [`Turn left after the ${landmark}. You’ll see the entrance a little farther on.`, 'Which directions should you follow?', `Turn left after the ${landmark}.`, 'Turn right before the landmark.', 'Stop at the first intersection.'],
    [`We took the workshop indoors because of the weather: ${weather}. There was nothing wrong with the equipment.`, 'Why did they move the workshop?', weather, 'an equipment failure', 'a shortage of space'],
    [`The train was canceled. We took a ${ride} instead and even arrived early.`, 'How did the group travel in the end?', `by ${ride}`, 'by train', 'on foot'],
    [`The cheapest deal sounded good until we realized it excluded ${cost}. The all-inclusive deal actually worked out cheaper.`, 'What was excluded from the first offer?', cost, 'nothing', 'all taxes'],
    [`I’d sign off on it if we had ${condition}. As it stands, the proposal strikes me as too risky.`, 'What does the speaker want before approving?', condition, 'cancellation', 'an immediate rollout'],
    [`The positive feedback came from the ${survey}, which left out everyone who had dropped out by then.`, 'What limits the feedback?', 'It excludes people who dropped out.', 'It only includes people who dropped out.', 'It includes every view.'],
    [`We saw an increase in ${metric} after the campaign. The question is what would have happened without it.`, 'What remains uncertain?', 'The effect of the campaign itself', 'Which direction the figures moved', 'Whether there was a campaign'],
    [`What a triumph of simplification! Apparently we still need to enter our ${field} three separate times.`, 'What is the speaker doing?', 'Using irony to criticize repetition.', 'Praising the designers.', 'Asking for every form to be abolished.'],
    [`The invitation technically remains open to ${candidates}, but its conditions are so restrictive that no one can realistically qualify.`, 'What contrast does the speaker point out?', 'There is a formal invitation with no practical access.', 'The new rules have made access easier.', 'The invitation has been expressly withdrawn.'],
  ];
  return levels.flatMap((band, bandIndex) => {
    const [, core] = written[language][bandIndex];
    const pool = section === 'written'
      ? [...core, ...extraWritten[language][bandIndex], ...moreWritten[language][bandIndex]]
          .map(([prompt, answer, wrong, other, reason]) => ({
            prompt: prompt.replaceAll('@', name), answer: answer.replaceAll('@', name),
            wrong: wrong.replaceAll('@', name), other: other.replaceAll('@', name), reason,
          }))
      : [...details.slice(bandIndex * 2, bandIndex * 2 + 2), ...moreListening[language][bandIndex]]
          .map(([audio, prompt, answer, wrong, other]) => ({ audio, prompt, answer, wrong, other, reason: answer }));

    return shuffled(pool, test * 101 + bandIndex * 19).slice(0, questionsPerBand).map(({ answer, wrong, other, ...item }, itemIndex) => {
      const choices = shuffled([answer, wrong, other], test * 613 + bandIndex * 67 + itemIndex * 47);
      return {
        ...item, choices, correct: choices.indexOf(answer), band,
        topic: section === 'written' ? written[language][bandIndex][0] : listeningTopics[language][bandIndex],
      };
    });
  });
}

// Each form keeps the same items and choice order when a student retries it.
function shuffled<T>(values: T[], seed: number): T[] {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const other = Math.floor((seed / 2 ** 32) * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
