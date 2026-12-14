import type { StudentLanguage } from '../student-space';
import type { Level, Question } from './bank';

export const translationLanguages = {
  en: { en: 'English', fr: 'Anglais' },
  fr: { en: 'French', fr: 'Français' },
  pt: { en: 'Portuguese', fr: 'Portugais' },
  es: { en: 'Spanish', fr: 'Espagnol' },
} as const;

export type TranslationLanguage = keyof typeof translationLanguages;
type Sentence = [en: string, fr: string, pt: string, es: string];
const languages: TranslationLanguage[] = ['en', 'fr', 'pt', 'es'];

const objects: Sentence[] = [
  ['the book', 'le livre', 'o livro', 'el libro'],
  ['the notebook', 'le cahier', 'o caderno', 'el cuaderno'],
  ['the letter', 'la lettre', 'a carta', 'la carta'],
  ['the photograph', 'la photo', 'a foto', 'la foto'],
  ['the map', 'la carte', 'o mapa', 'el mapa'],
  ['the brochure', 'la brochure', 'o folheto', 'el folleto'],
  ['the drawing', 'le dessin', 'o desenho', 'el dibujo'],
  ['the document', 'le document', 'o documento', 'el documento'],
  ['the newspaper', 'le journal', 'o jornal', 'el periódico'],
  ['the invitation', 'l’invitation', 'o convite', 'la invitación'],
];

const topics: Sentence[] = [
  ['the report', 'le rapport', 'o relatório', 'el informe'],
  ['the plan', 'le plan', 'o plano', 'el plan'],
  ['the proposal', 'la proposition', 'a proposta', 'la propuesta'],
  ['the review', 'l’évaluation', 'a avaliação', 'la evaluación'],
  ['the decision', 'la décision', 'a decisão', 'la decisión'],
  ['the policy', 'la politique', 'a política', 'la política'],
  ['the contract', 'le contrat', 'o contrato', 'el contrato'],
  ['the procedure', 'la procédure', 'o procedimento', 'el procedimiento'],
  ['the protocol', 'le protocole', 'o protocolo', 'el protocolo'],
  ['the draft', 'le brouillon', 'o rascunho', 'el borrador'],
];

const patterns: Record<Level, Sentence[]> = {
  A1: [
    ['I have {}.', 'J’ai {}.', 'Tenho {}.', 'Tengo {}.'],
    ['Where is {}?', 'Où se trouve {} ?', 'Onde está {}?', '¿Dónde está {}?'],
    ['She looks at {}.', 'Elle regarde {}.', 'Ela olha para {}.', 'Ella mira {}.'],
    ['I want {}.', 'Je veux {}.', 'Quero {}.', 'Quiero {}.'],
    ['Can you see {}?', 'Est-ce que tu vois {} ?', 'Você consegue ver {}?', '¿Puedes ver {}?'],
  ],
  'A1-A2': [
    ['I found {} yesterday.', 'J’ai trouvé {} hier.', 'Encontrei {} ontem.', 'Encontré {} ayer.'],
    ['We are going to bring {} tomorrow.', 'Nous allons apporter {} demain.', 'Vamos trazer {} amanhã.', 'Vamos a traer {} mañana.'],
    ['I did not bring {} this morning.', 'Je n’ai pas apporté {} ce matin.', 'Não trouxe {} esta manhã.', 'No traje {} esta mañana.'],
    ['Would you like to see {}?', 'Est-ce que tu voudrais voir {} ?', 'Você gostaria de ver {}?', '¿Te gustaría ver {}?'],
    ['I am looking for {} right now.', 'Je cherche {} en ce moment.', 'Estou procurando {} agora.', 'Estoy buscando {} ahora mismo.'],
  ],
  'A1-B1': [
    ['If you find {}, let me know.', 'Si tu trouves {}, préviens-moi.', 'Se você encontrar {}, me avise.', 'Si encuentras {}, avísame.'],
    ['She said she would send {} the next day.', 'Elle a dit qu’elle enverrait {} le lendemain.', 'Ela disse que enviaria {} no dia seguinte.', 'Dijo que enviaría {} al día siguiente.'],
    ['I was looking for {} when you called.', 'Je cherchais {} quand tu as appelé.', 'Eu estava procurando {} quando você ligou.', 'Estaba buscando {} cuando llamaste.'],
    ['I have been looking for {} since Monday.', 'Je cherche {} depuis lundi.', 'Estou procurando {} desde segunda-feira.', 'Llevo buscando {} desde el lunes.'],
    ['I would bring {} if I knew where it was.', 'J’apporterais {} si je savais où c’était.', 'Eu traria {} se soubesse onde estava.', 'Traería {} si supiera dónde estaba.'],
  ],
  'A1-B2': [
    ['If we had examined {} earlier, we could have avoided the delay.', 'Si nous avions examiné {} plus tôt, nous aurions pu éviter le retard.', 'Se tivéssemos analisado {} antes, poderíamos ter evitado o atraso.', 'Si hubiéramos examinado {} antes, habríamos podido evitar el retraso.'],
    ['We should review {} before anyone signs.', 'Nous devrions examiner {} avant que quiconque ne signe.', 'Deveríamos analisar {} antes que alguém assine.', 'Deberíamos revisar {} antes de que alguien firme.'],
    ['Although the committee approved {}, several members still had doubts.', 'Bien que le comité ait approuvé {}, plusieurs membres avaient encore des doutes.', 'Embora o comitê tenha aprovado {}, vários membros ainda tinham dúvidas.', 'Aunque el comité aprobó {}, varios miembros todavía tenían dudas.'],
    ['By Friday, we will have discussed {} with the whole team.', 'D’ici vendredi, nous aurons examiné {} avec toute l’équipe.', 'Até sexta-feira, teremos discutido {} com toda a equipe.', 'Para el viernes, habremos discutido {} con todo el equipo.'],
    ['The chair asked us to put aside {} until we had more information.', 'La présidente nous a demandé de mettre de côté {} jusqu’à ce que nous ayons davantage d’informations.', 'A presidente nos pediu que deixássemos {} de lado até termos mais informações.', 'La presidenta nos pidió que dejáramos de lado {} hasta que tuviéramos más información.'],
  ],
  'A1-C1': [
    ['Only after reviewing {} did we realise how much evidence was missing.', 'Ce n’est qu’après avoir examiné {} que nous avons compris l’ampleur des preuves manquantes.', 'Só depois de analisar {} percebemos quanta evidência faltava.', 'Solo después de revisar {} nos dimos cuenta de cuántas pruebas faltaban.'],
    ['The committee insisted that we publish {} in full, lest readers misinterpret the findings.', 'Le comité a insisté pour que nous publiions {} dans son intégralité, de crainte que les lecteurs n’interprètent mal les résultats.', 'O comitê insistiu em que publicássemos {} na íntegra, para evitar que os leitores interpretassem mal os resultados.', 'El comité insistió en que publicáramos {} íntegramente, para evitar que los lectores malinterpretaran los resultados.'],
    ['The team had scarcely finished reviewing {} when further objections arose.', 'L’équipe avait à peine terminé l’examen de ce qui suit — {} — que de nouvelles objections ont été soulevées.', 'A equipe mal havia terminado de analisar {} quando surgiram novas objeções.', 'El equipo apenas había terminado de revisar {} cuando surgieron nuevas objeciones.'],
    ['Whether the board approves {} or sends it back, its reasons must be made public.', 'Que le conseil approuve ou renvoie {} pour révision, il devra rendre ses motifs publics.', 'Quer o conselho aprove {} ou devolva a questão para revisão, deverá tornar públicos os seus motivos.', 'Tanto si el consejo aprueba {} como si pide revisarlo, deberá hacer públicos sus motivos.'],
    ['Had we released {} earlier, the dispute might never have reached the courts.', 'Si nous avions publié {} plus tôt, le litige n’aurait peut-être jamais été porté devant les tribunaux.', 'Se tivéssemos divulgado {} mais cedo, a disputa talvez nunca tivesse chegado aos tribunais.', 'Si hubiéramos dado a conocer {} antes, quizá el litigio nunca habría llegado a los tribunales.'],
  ],
  'A1-C2': [
    ['Much though I admire {}, it would be premature to call the matter settled.', 'J’ai beau admirer {}, il serait prématuré de considérer l’affaire comme réglée.', 'Por mais que eu admire {}, seria prematuro considerar a questão encerrada.', 'Por mucho que admire {}, sería prematuro dar el asunto por resuelto.'],
    ['Were the committee to release {} without comment, the gesture could be taken as tacit approval.', 'Si le comité diffusait {} sans commentaire, ce geste pourrait être interprété comme une approbation tacite.', 'Se o comitê divulgasse {} sem comentários, o gesto poderia ser interpretado como aprovação tácita.', 'Si el comité publicara {} sin hacer comentarios, el gesto podría interpretarse como una aprobación tácita.'],
    ['Far from settling the controversy, {} merely shifted the terms of the debate.', 'Loin de clore la controverse, {} n’a fait que redéfinir les termes du débat.', 'Longe de encerrar a controvérsia, {} apenas mudou os termos do debate.', 'Lejos de zanjar la controversia, {} solo cambió los términos del debate.'],
    ['Whatever one makes of {}, it is hard to deny that earlier objections were overlooked.', 'Quoi qu’on pense de cette pièce du dossier — {} —, force est de constater que les objections initiales ont été négligées.', 'Seja qual for a opinião sobre este ponto — {} —, é difícil negar que as objeções anteriores foram ignoradas.', 'Sea cual sea la opinión sobre este punto —{}—, es difícil negar que se pasaron por alto las objeciones anteriores.'],
    ['Had {} addressed the underlying issue, a review of the entire process would have been unnecessary.', 'Si {} avait traité le problème de fond, il n’aurait pas été nécessaire de revoir toute la procédure.', 'Se {} tivesse tratado da questão de fundo, não teria sido necessário rever todo o processo.', 'Si {} hubiera abordado el problema de fondo, no habría sido necesario revisar todo el proceso.'],
  ],
};

export function getTranslations(level: Level, study: StudentLanguage, partner: TranslationLanguage) {
  const vocabulary = ['A1', 'A1-A2', 'A1-B1'].includes(level) ? objects : topics;
  const sentences = vocabulary.flatMap(words => patterns[level].map(pattern =>
    Object.fromEntries(languages.map((lang, i) => [lang, pattern[i].replace('{}', words[i])])) as Record<TranslationLanguage, string>
  ));
  const build = (from: TranslationLanguage, to: TranslationLanguage, start: number): Question[] =>
    sentences.slice(start, start + 25).map(sentence => ({ prompt: sentence[from], answer: sentence[to] }));
  return [build(study, partner, 0), build(partner, study, 25)];
}
