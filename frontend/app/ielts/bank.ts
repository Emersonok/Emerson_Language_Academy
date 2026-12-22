export type Skill = 'listening' | 'reading';
export type Question = { prompt: string; answer: string; alternatives?: string[]; choices?: string[]; focus: string; explanation: string };
export type Part = { title: string; source: string; speech?: string[]; questions: Question[] };

export const official = 'https://ielts.org/take-a-test/test-types/ielts-academic-test';
export const scoringGuide = 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail';
export const formCount = 5;
export const sections = { listening: { label: 'Listening', minutes: 30 }, reading: { label: 'Academic Reading', minutes: 60 } };

export function referenceBand(skill: Skill, points: number) {
  const anchors = [[skill === 'listening' ? 16 : 15, 5], [23, 6], [30, 7], [35, 8]];
  for (let index = anchors.length - 1; index >= 0; index--) {
    if (points === anchors[index][0]) return String(anchors[index][1]);
    if (points > anchors[index][0]) return index === anchors.length - 1 ? '8–9' : `${anchors[index][1]}–${anchors[index + 1][1]}`;
  }
  return 'Below 5';
}

function normalize(value: string) {
  return value.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ');
}

export function isCorrect(question: Question, response = '') {
  return [question.answer, ...(question.alternatives ?? [])].some(answer => normalize(answer) === normalize(response));
}

type ListeningRow = [place: string, activity: string, time: string, room: string, payment: string, item: string, factor: string, output: string, evidence: string, limitation: string];
const recordings: ListeningRow[][] = [
  [
    ['Birch Centre','pottery','9:15','studio 4','£18','apron','wet clay','small bowls','photographs','limited shelf space'],
    ['Canal House','photography','10:30','room 12','£22','camera','low light','portraits','contact sheets','no tripods'],
    ['West Market','bread making','8:45','kitchen 2','£15','container','air temperature','rolls','timing notes','one oven'],
    ['Harbour Library','bookbinding','11:00','room 6','£12','ruler','paper thickness','notebooks','sample pages','no replacement covers'],
    ['Elm Workshop','bike maintenance','14:20','bay 3','£25','gloves','chain tension','service records','inspection sheets','no spare tyres'],
  ],
  [
    ['West Marsh','birdwatching','8:20','hide 2','£6','binoculars','high water','species lists','sightings','a closed footbridge'],
    ['Old Quarry','guided walk','13:00','gate 3','£9','boots','loose stone','route sketches','trail markers','a narrow path'],
    ['Riverside Hall','heritage tour','10:10','foyer B','£8','notebook','traffic noise','interview notes','archive maps','a steep staircase'],
    ['Cedar Gardens','tree survey','15:30','entrance 1','£4','pencil','dry ground','tree counts','planting records','limited shade'],
    ['Lake Pavilion','canoe safety','12:40','dock 5','£11','towel','strong wind','safety logs','weather readings','restricted visibility'],
  ],
  [
    ['Rowan College','a study of menus','10:10','lab 8','£120','recorder','menu layout','interview summaries','visitor comments','small samples'],
    ['Mill Campus','a study of bus maps','12:30','lab 3','£180','tablet','text size','route diagrams','journey logs','missing weekend data'],
    ['North College','a study of food waste','9:45','room 7','£150','scale','portion size','waste charts','canteen records','short observation periods'],
    ['Forest Campus','a study of urban birds','15:00','lab 5','£210','microphone','street noise','sound maps','field recordings','uneven microphone coverage'],
    ['Ash Institute','a study of recall','14:25','room 9','£160','timer','sleep duration','memory profiles','diary entries','self-report bias'],
  ],
  [
    ['Estuary Institute','coastal monitoring','9:00','lab 4','£320','sensor','water temperature','trend maps','shoreline surveys','irregular sampling'],
    ['Moor Institute','soil restoration','11:30','lab 2','£340','probe','soil moisture','growth tables','field measurements','seasonal variation'],
    ['Metro Centre','urban shade','13:15','room 8','£410','thermometer','surface colour','heat profiles','street measurements','unequal tree cover'],
    ['Tidal College','marine migration','8:40','lab 6','£480','receiver','current speed','route models','tag readings','receiver gaps'],
    ['Energy Centre','housing efficiency','10:20','lab 7','£550','meter','insulation thickness','demand forecasts','household readings','different occupancy patterns'],
  ],
];

const multi = (prompt: string, answer: string, choices: string[], focus: string, explanation: string): Question =>
  ({ prompt, answer, choices, focus, explanation });

export function listeningParts(form: number): Part[] {
  return recordings.map((rows, section) => {
    const [place, activity, time, room, payment, item, factor, output, evidence, limitation] = rows[form];
    const dialogue = section === 0 || section === 2;
    const speech = section === 0 ? [
      `Hello, I'm calling about ${activity} at ${place}. Is the morning session still available?`,
      `Yes. The old leaflet has the wrong start time. Please arrive at ${time} and go straight to ${room}. The fee is ${payment}; you can pay when you arrive.`,
      `Do I need to bring any equipment?`,
      `Only this item: ${item}. We provide everything else. You'll make ${output} and we'll keep ${evidence} of the finished work. We may adjust the schedule because of ${limitation}.`,
      'Let us know early if you cannot attend so that someone on the waiting list can take your place.',
    ] : section === 1 ? [
      `Welcome to ${place}. Today's activity is ${activity}. We meet at ${time} beside ${room}; local notices still show the former meeting point. The charge is ${payment}, payable here. Please bring this item: ${item}.`,
      `During the visit we will pay special attention to ${factor}. Please make ${output}; the guides will compare them with ${evidence}. Be aware of ${limitation}. If you have to cancel, contact us early so we can notify the waiting list.`,
    ] : section === 2 ? [
      `Did you confirm the proposal for ${activity} at ${place}?`,
      `Yes. The supervisor can see us at ${time} in ${room}. We have ${payment} available, but she said not to spend it before agreeing a method. Bring a ${item} to the meeting.`,
      `She wants us to isolate ${factor}. We should present ${output} and support them with ${evidence}. She warned about ${limitation}.`,
      'If a participant cannot attend, contact the next person on the waiting list. We should record the change rather than silently replacing the data.',
    ] : [
      `In this lecture from ${place}, we consider ${activity}. A demonstration starts at ${time} in ${room}. Our pilot budget was ${payment}; the main field instrument was a ${item}.`,
      `We investigated ${factor} and produced ${output} from ${evidence}. The pilot established that data could be collected, but ${limitation} means that a confident conclusion about cause would be premature. The next stage should test whether the pattern survives a change in method.`,
    ];
    const take = (prompt: string, answer: string): Question => ({ prompt, answer, focus: 'Names, numbers and details', explanation: `The recording gives “${answer}”.` });
    const choicesFor = (column: number) => rows.filter((_, index) => index !== form).slice(0, 3).map(row => row[column]);
    const fixed = section === 0 ? 'Prepare a place for someone on the waiting list.' : section === 1 ? 'Notify someone on the waiting list.' : section === 2 ? 'Invite the next participant and record the change.' : 'Test whether the pattern holds with a different method.';
    const expectedPayment = payment.slice(1);
    return {
      title: ['Booking a class', 'Visitor briefing', 'Research planning', 'Academic lecture'][section],
      source: speech.join('\n\n'),
      speech: dialogue ? speech : [speech.join(' ')],
      questions: [
        take('Complete the notes. NO MORE THAN THREE WORDS: organisation or venue.', place),
        take('Complete the notes. Write the start time in numbers.', time),
        take('Complete the notes. Write the room, gate or meeting point.', room),
        take('Complete the notes. Write the amount in pounds as a number only.', expectedPayment),
        take('Complete the notes. What item is requested or used? Write ONE WORD.', item),
        multi(section === 0 ? 'What did the caller want to book?' : 'Which activity or topic is announced?', activity, [activity, ...choicesFor(1)], 'Purpose and context', 'The topic is stated in the opening.'),
        multi(section === 0 ? 'What will participants make?' : 'What output are participants expected to produce or did the team produce?', output, [output, ...choicesFor(7)], 'Purpose and context', 'The output is the product of the activity or study.'),
        multi('What evidence or record is mentioned?', evidence, [evidence, ...choicesFor(8)], 'Evidence and limitations', 'The speaker names this record as supporting information.'),
        multi('Which practical limitation is identified?', limitation, [limitation, ...choicesFor(9)], 'Evidence and limitations', 'The limitation is introduced towards the end.'),
        multi(section === 3 ? 'What should the next stage do?' : 'What action is suggested if someone cancels?', fixed, [fixed,'Repeat the original arrangement without changes.','Cancel the whole activity immediately.','Increase the price before notifying anyone.'], 'Evidence and limitations', 'The final sentence identifies the proposed next step.'),
      ],
    };
  });
}

type Study = [title: string, setting: string, change: string, finding: string, mechanism: string, weakness: string, recommendation: string, measure: string];
const studies: Study[][] = [
  [
    ['The sound of a city park','three parks near busy roads','low hedges planted beside the paths','visitors rated the same level of noise as less intrusive','the hedges hid moving traffic from view','the survey recruited people who already used the parks','compare responses from new visitors and residents','perceived disturbance'],
    ['Why a library moved its shelves','a municipal library with identical floor plans on two levels','low shelving near the entrance','the number of people who asked for directions fell','readers could see the main desk from further away','the levels attracted different groups of readers','repeat the trial after swapping the two layouts','requests for directions'],
    ['Tracking heat under trees','residential streets with similar widths','temporary shade structures above selected seats','the seats cooled even when air temperature scarcely changed','less direct radiation reached the seating surfaces','measurements covered only days with clear skies','sample cloudy and windy days as well','surface temperature'],
    ['A trial of quieter delivery routes','shops in a mixed residential district','routing delivery vehicles away from narrow side streets','noise complaints fell in the trial streets but rose on a connecting road','some noise was redistributed rather than removed','complaints captured reports rather than the full range of sound exposure','place sound meters on both trial and connecting roads','noise complaints'],
    ['Labels in a community museum','galleries with comparable collections','short labels followed by optional detailed text','more people finished the first label and fewer read every detail','different levels of information let visitors choose how long to stop','the survey did not follow visitors outside the galleries','measure what visitors remember after leaving the museum','reading behaviour'],
  ],
  [
    ['The return of the repair workshop','neighbourhoods with a new tool-sharing service','regular repair sessions run by volunteers','devices were repaired more often, but the queues grew','people brought in several objects once the service became familiar','devices abandoned before inspection were not counted','record attempted repairs and completed repairs separately','completed repairs'],
    ['What happened to the spare food','school kitchens using reusable portion guides','letting pupils choose between two portion sizes','plate waste fell while kitchen leftovers remained stable','pupils were better able to match servings to their appetite','the menus changed during the trial','compare the same meals before and after the change','plate waste'],
    ['Are reusable cups always better?','cafés with a deposit scheme','replacing disposable cups with loan cups','disposable use fell but washing costs rose','the return rate determined how often each cup could be used','several outlets did not report their return rates','record the number of uses per cup across all outlets','return rates'],
    ['Testing a shared cargo-bike scheme','a group of independent retailers','sharing one cargo bike across several shops','short van journeys fell, but some urgent deliveries were delayed','shops competed for the same collection slots','the trial included no holiday peak','repeat the comparison during a busier month','short van journeys'],
    ['The value of a longer warranty','small-appliance buyers in an online trial','displaying a clear repair guarantee beside the price','more people chose models with replaceable parts','the guarantee reduced uncertainty about future running costs','stated choices did not always become purchases','compare actual purchase records over time','product choices'],
  ],
  [
    ['When a river changes its course','a restored floodplain above a former industrial site','reconnecting a side channel to the river','water spread over a wider area during small floods','the restored channel slowed the main flow','there were no large floods during the monitoring period','collect evidence across more than one flood season','water distribution'],
    ['What digital archives leave out','local historical collections with unequal staffing','publishing searchable scans of selected records','remote use increased while some collections remained rarely found','search ranking favoured well-described files','the project had prioritised documents that were easy to scan','publish collection inventories alongside the scanned items','remote access'],
    ['Monitoring an urban bird population','streets with different levels of evening lighting','replacing all-night lighting with timed lamps','recorded calls shifted towards earlier hours','birds responded to light schedules rather than disappearing','the sound sensors were moved once during the project','repeat measurements from the same locations','call timing'],
    ['The promise of a four-day week','offices that adopted different schedules','reducing the number of working days','staff satisfaction rose where weekly hours were actually reduced','a shorter week did not help when the same hours were compressed','participating employers chose their own policy','compare employers with schedules that differ in one feature only','staff satisfaction'],
    ['Counting bicycle trips more fairly','commuting routes across an uneven street network','adding automatic counters on popular cycle routes','recorded journeys increased faster than survey estimates','the counters captured already busy routes particularly well','quiet routes were under-represented in the monitoring design','add counters on quieter links and compare them with diary evidence','recorded bicycle journeys'],
  ],
];

export function readingParts(form: number): Part[] {
  return studies.map((group, part) => {
    const [title, setting, change, finding, mechanism, weakness, recommendation, measure] = group[form];
    const others = group.filter((_, index) => index !== form).slice(0, 3);
    const paragraphs = [
      `A. The project began in ${setting}. The research team wanted to separate the impact of an intervention from the change that might have happened in any case. Its intervention was straightforward: ${change}. A fixed observation period was agreed in advance. The team deliberately kept written records of departures from the plan, since those departures could later explain differences between sites.`,
      `B. In the first comparison the researchers found that ${finding}. The researchers discussed one explanation: ${mechanism}. That explanation was consistent with the observations, though consistency is weaker evidence than an experiment which rules out alternatives. The report distinguishes what was directly measured from the mechanism proposed to account for it.`,
      `C. The principal measure was ${measure}. Interviews were used to interpret the records, and the researchers kept the interview account separate from the numerical records. An improvement in a single measure need not mean an improvement for everyone. An average can, for example, rise while the experience of a minority becomes worse. The researchers therefore retained observations which did not fit the overall pattern.`,
      `D. The authors acknowledged a specific limitation: ${weakness}. This matters because a different design might give a different estimate, even if the intervention remains unchanged. The acknowledgement did not invalidate all the evidence. It narrowed the claim that could reasonably be made and pointed to a practical way to test it again.`,
      `E. The next step proposed in the report was to ${recommendation}. The team argued that this recommendation should be agreed before more information was gathered. If a team chooses what counts as success only after seeing its numbers, the report observed, even a careful analysis can exaggerate the strength of an effect.`,
    ];
    const heading = (prompt: string, answer: string, explanation: string) => multi(prompt, answer, ['A', 'B', 'C', 'D', 'E'], 'Locating information', explanation);
    const tf = (prompt: string, answer: string, why: string) => multi(prompt, answer, ['True', 'False', 'Not Given'], 'Identifying claims', why);
    const from = (col: number) => others.map(row => row[col]);
    const items: Question[] = [
      heading('Which paragraph introduces the research design?', 'A', 'Paragraph A describes the intervention and observation period.'),
      heading('Which paragraph explains why the main conclusion needs to be qualified?', 'D', 'Paragraph D identifies the limitation and its consequence.'),
      heading('Which paragraph discusses the difference between an average and individual experiences?', 'C', 'Paragraph C contrasts a better average with a worse experience for a minority.'),
      tf('Departures from the original plan were recorded.', 'True', 'Paragraph A says these departures were kept in written records.'),
      tf('Interview accounts and numerical records were combined into a single record.', 'False', 'Paragraph C says these types of evidence were kept separate.'),
      tf('One member of the research team had worked on the same issue previously.', 'Not Given', 'The passage provides no career history for any researcher.'),
      multi('Which intervention was tested?', change, [change, ...from(2)], 'Understanding the argument', 'Paragraph A identifies the intervention.'),
      multi('Which result did the team report?', finding, [finding, ...from(3)], 'Understanding the argument', 'The direct outcome is given in paragraph B.'),
      multi('Which explanation do the researchers consider?', mechanism, [mechanism, ...from(4)], 'Understanding the argument', 'Paragraph B distinguishes the proposed explanation from the measured outcome.'),
      multi('What could limit the conclusion?', weakness, [weakness, ...from(5)], 'Identifying claims', 'This limitation appears in paragraph D.'),
      multi('What is the suggested follow-up?', recommendation, [recommendation, ...from(6)], 'Understanding the argument', 'Paragraph E sets out the follow-up.'),
      { prompt: 'Complete the notes. Write NO MORE THAN THREE WORDS from the passage: the principal measure.', answer: measure, focus: 'Locating information', explanation: 'Paragraph C states the measure directly.' },
      multi('Why agree the criterion for success in advance?', 'To avoid overstating an effect after inspecting the results.', ['To avoid overstating an effect after inspecting the results.', 'To prevent the use of numerical evidence.', 'To rule out all changes to the project.', 'To show that no follow-up is necessary.'], 'Understanding the argument', 'Paragraph E warns against deciding what counts as success after seeing the data.'),
    ];
    if (part === 2) items.push(tf('The authors say the limitation destroys the value of every observation.', 'False', 'Paragraph D says it narrows the claim but does not invalidate all evidence.'));
    return { title, source: paragraphs.join('\n\n'), questions: items };
  });
}

export function getParts(skill: Skill, form: number) {
  const parts = skill === 'listening' ? listeningParts(form) : readingParts(form);
  return parts.map((part, section) => ({
    ...part,
    questions: part.questions.map((item, index) => {
      if (!item.choices || item.choices.length !== 4) return item;
      const shift = (form + section * 7 + index * 5) % 4;
      return { ...item, choices: [...item.choices.slice(shift), ...item.choices.slice(0, shift)] };
    }),
  }));
}
