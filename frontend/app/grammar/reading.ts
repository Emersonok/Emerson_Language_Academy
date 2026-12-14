import type { StudentLanguage } from '../student-space';
import type { Level, Question } from './bank';

type Reading = { title: string; paragraph: string; questions: Question[] };
type Scene = [name: string, place: string, project: string, item: string];
type Draft = { paragraph: string; pairs: [question: string, answer: string][] };
type Lesson = (scene: Scene) => Draft;

const scenes: Record<StudentLanguage, Scene[]> = {
  en: [
    ['Maya', 'Bristol', 'a community garden', 'seeds'],
    ['Hugo', 'Lyon', 'a bicycle workshop', 'tools'],
    ['Nina', 'Lisbon', 'a neighbourhood library', 'books'],
    ['Adam', 'Dublin', 'a walking group', 'maps'],
    ['Lina', 'Nantes', 'a photography club', 'cameras'],
    ['Theo', 'Cardiff', 'a music group', 'instruments'],
    ['Emma', 'Ghent', 'a cooking class', 'ingredients'],
    ['Noah', 'York', 'a local history project', 'photographs'],
    ['Sara', 'Geneva', 'an art workshop', 'brushes'],
    ['Leo', 'Bath', 'a sports club', 'balls'],
  ],
  fr: [
    ['Maya', 'Bristol', 'un jardin partagé', 'graines'],
    ['Hugo', 'Lyon', 'un atelier de réparation de vélos', 'outils'],
    ['Nina', 'Lisbonne', 'une bibliothèque de quartier', 'livres'],
    ['Adam', 'Dublin', 'un groupe de marche', 'cartes'],
    ['Lina', 'Nantes', 'un club de photographie', 'appareils photo'],
    ['Theo', 'Cardiff', 'un groupe de musique', 'instruments'],
    ['Emma', 'Gand', 'un cours de cuisine', 'ingrédients'],
    ['Noah', 'York', 'un projet sur l’histoire locale', 'photographies'],
    ['Sara', 'Genève', 'un atelier d’arts plastiques', 'pinceaux'],
    ['Leo', 'Bath', 'un club de sport', 'ballons'],
  ],
};

const lessons: Record<StudentLanguage, Record<Level, Lesson>> = {
  en: {
    A1: ([name, place, project, item]) => ({
      paragraph: `${name} lives in ${place}. On Saturdays, ${name} helps run ${project}. The group meets at ten in the morning. The group needs ${item}. The activity is free.`,
      pairs: [['Who helps run the activity?', name], ['Where does that person live?', place], ['What activity is it?', project], ['When does the group meet?', 'On Saturdays at ten in the morning.'], ['What does the group need?', item]],
    }),
    'A1-A2': ([name, place, project, item]) => ({
      paragraph: `Last Monday, ${name} helped with ${project} in ${place}. The group planned to meet outside, but it rained all morning. They moved to a room in the town hall. A neighbour brought ${item}, so the group could start after lunch.`,
      pairs: [['Who helped?', name], ['Where was the activity?', place], ['Why did the group move indoors?', 'It rained all morning.'], ['What did the neighbour bring?', item], ['When did the group start?', 'After lunch.']],
    }),
    'A1-B1': ([name, place, project, item]) => ({
      paragraph: `When ${name} first advertised ${project} in ${place}, only three people replied. Instead of cancelling, ${name} invited the volunteers to bring one friend each. Two weeks later, attendance had doubled. The group can now share ${item}, although a regular meeting space is still hard to find.`,
      pairs: [['How many people replied at first?', 'Three.'], ['What did the volunteers have to do?', 'Bring one friend each.'], ['What changed after two weeks?', 'Attendance doubled.'], ['What does the group share now?', item], ['What problem remains?', 'Finding a regular meeting space.']],
    }),
    'A1-B2': ([name, place, project, item]) => ({
      paragraph: `Before launching ${project} in ${place}, ${name} compared two funding options. A single sponsor could supply ${item} immediately, provided the sponsor chose the timetable. Contributions from residents would take longer to collect but would leave scheduling decisions to the group. The group opted for local contributions, even though this meant postponing the launch by a month.`,
      pairs: [['What could the sponsor supply?', item], ['What did the sponsor want in return?', 'Control of the timetable.'], ['Who would decide the timetable under the second option?', 'The group.'], ['Which option did the group choose?', 'Contributions from residents.'], ['What was the cost of that decision in time?', 'The launch was postponed by one month.']],
    }),
    'A1-C1': ([name, place, project, item]) => ({
      paragraph: `In a report on ${project} in ${place}, ${name} found that attendance rose after the group began lending out ${item}. The report cautions against attributing the entire increase to the loans: the organisers introduced evening sessions in the same month. A trial comparing sessions at the same time of day, with and without loans, might clarify which change mattered more.`,
      pairs: [['What happened to attendance?', 'It rose.'], ['What did the group start lending?', item], ['What other change happened in the same month?', 'The introduction of evening sessions.'], ['Why can’t the increase be attributed entirely to the loans?', 'The new schedule could also have affected attendance.'], ['What would the proposed trial keep constant?', 'The time of day of the sessions.']],
    }),
    'A1-C2': ([name, place, project, item]) => ({
      paragraph: `Writing about ${project} in ${place}, ${name} questions the council’s claim that lending ${item} has made the activity equally accessible to everyone. The figures show that existing members attend more often, but the council has recorded neither how many newcomers tried to join nor why some stopped attending. The claim may prove true; for now it rests on a measure of participation that largely reflects the behaviour of people already inside the programme.`,
      pairs: [['What claim does the writer question?', 'That lending the items made the activity equally accessible to everyone.'], ['What do the figures actually show?', 'Existing members attend more often.'], ['What two kinds of information are missing?', 'How many newcomers tried to join and why some people stopped attending.'], ['Why is the measure insufficient?', 'It mostly reflects the behaviour of existing members.'], ['Does the writer conclude that the claim is false?', 'No. The writer argues that the available evidence does not establish the claim.']],
    }),
  },
  fr: {
    A1: ([name, place, project, item]) => ({
      paragraph: `${name} habite à ${place}. Le samedi, ${name} participe à cette activité : ${project}. Le groupe se retrouve à dix heures du matin. Il faut des ${item}. L’activité est gratuite.`,
      pairs: [['Qui participe à l’activité ?', name], ['Où habite cette personne ?', place], ['Quelle est l’activité ?', project], ['Quand le groupe se retrouve-t-il ?', 'Le samedi à dix heures du matin.'], ['De quoi le groupe a-t-il besoin ?', `Le groupe a besoin de matériel : des ${item}.`]],
    }),
    'A1-A2': ([name, place, project, item]) => ({
      paragraph: `Lundi dernier, ${name} a participé à cette activité à ${place} : ${project}. Le groupe voulait se retrouver dehors, mais il a plu toute la matinée. Le rendez-vous a donc eu lieu dans une salle municipale. Une voisine a apporté des ${item}, et le groupe a pu commencer après le déjeuner.`,
      pairs: [['Qui a participé ?', name], ['Dans quelle ville a eu lieu l’activité ?', place], ['Pourquoi le groupe s’est-il installé à l’intérieur ?', 'Parce qu’il a plu toute la matinée.'], ['Qu’a apporté la voisine ?', `Des ${item}.`], ['Quand l’activité a-t-elle commencé ?', 'Après le déjeuner.']],
    }),
    'A1-B1': ([name, place, project, item]) => ({
      paragraph: `Quand ${name} a annoncé une nouvelle activité à ${place} — ${project} — seules trois personnes ont répondu. Au lieu d’annuler, ${name} a demandé à chaque bénévole d’inviter un ami. Deux semaines plus tard, le nombre de participants avait doublé. Le groupe partage maintenant des ${item}, mais il cherche encore un lieu où se réunir régulièrement.`,
      pairs: [['Combien de personnes ont répondu au début ?', 'Trois.'], ['Qu’a demandé la personne qui organise l’activité ?', 'Que chaque bénévole invite un ami.'], ['Qu’est-ce qui avait changé deux semaines plus tard ?', 'Le nombre de participants avait doublé.'], ['Que partage le groupe ?', `Des ${item}.`], ['Quel problème reste à résoudre ?', 'Trouver un lieu de réunion régulier.']],
    }),
    'A1-B2': ([name, place, project, item]) => ({
      paragraph: `Avant de lancer une nouvelle activité à ${place} — ${project} —, ${name} a comparé deux modes de financement. Un mécène pouvait fournir des ${item} tout de suite, à condition de fixer lui-même les horaires. Une collecte auprès des habitants prendrait plus de temps, mais laisserait le groupe libre de choisir. Le groupe a retenu cette seconde solution, quitte à repousser le lancement d’un mois.`,
      pairs: [['Que pouvait fournir le mécène ?', `Des ${item}.`], ['Quelle condition posait-il ?', 'Fixer lui-même les horaires.'], ['Qui fixerait les horaires avec la seconde solution ?', 'Le groupe.'], ['Quelle solution a été retenue ?', 'Une collecte auprès des habitants.'], ['Quelle conséquence cette décision a-t-elle eue ?', 'Le lancement a été repoussé d’un mois.']],
    }),
    'A1-C1': ([name, place, project, item]) => ({
      paragraph: `Dans un rapport consacré à une activité lancée à ${place} — ${project} —, ${name} constate que la fréquentation a progressé après la mise en place d’un prêt de matériel : des ${item}. Le rapport invite toutefois à nuancer ce constat, puisque des séances en soirée ont été ouvertes le même mois. Comparer des séances au même horaire, avec ou sans prêt de matériel, permettrait de mieux distinguer l’effet de ces deux changements.`,
      pairs: [['Comment la fréquentation a-t-elle évolué ?', 'Elle a progressé.'], ['Quel matériel le groupe a-t-il commencé à prêter ?', `Des ${item}.`], ['Quelle autre nouveauté date du même mois ?', 'L’ouverture de séances en soirée.'], ['Pourquoi faut-il nuancer le constat ?', 'Le nouvel horaire a pu lui aussi influer sur la fréquentation.'], ['Quel élément resterait identique dans la comparaison proposée ?', 'L’horaire des séances.']],
    }),
    'A1-C2': ([name, place, project, item]) => ({
      paragraph: `À propos d’une activité organisée à ${place} — ${project} —, ${name} met en doute l’affirmation de la mairie selon laquelle le prêt de matériel, à savoir des ${item}, aurait rendu cette activité également accessible à tous. Les chiffres révèlent une fréquentation plus assidue chez les habitués, mais la mairie n’a recensé ni les tentatives d’inscription de nouveaux venus ni les motifs d’abandon. L’affirmation demeure plausible ; elle repose pour l’instant sur un indicateur qui renseigne surtout sur le comportement des personnes déjà intégrées au dispositif.`,
      pairs: [['Quelle affirmation est mise en doute ?', 'Que le prêt de matériel a rendu l’activité également accessible à tous.'], ['Que révèlent réellement les chiffres ?', 'Les habitués viennent plus souvent.'], ['Quelles sont les deux informations manquantes ?', 'Le nombre de tentatives d’inscription de nouveaux venus et les motifs d’abandon.'], ['En quoi l’indicateur est-il insuffisant ?', 'Il renseigne surtout sur les personnes qui participaient déjà.'], ['Le texte conclut-il que l’affirmation est fausse ?', 'Non. Il indique que les données disponibles ne suffisent pas à l’étayer.']],
    }),
  },
};

export function getReadings(language: StudentLanguage, level: Level): Reading[] {
  return scenes[language].map(scene => {
    const { paragraph, pairs } = lessons[language][level](scene);
    return { title: scene[2], paragraph, questions: pairs.map(([prompt, answer]) => ({ prompt, answer })) };
  });
}
