export type Section = 'reading' | 'listening' | 'writing' | 'speaking';
export const sections = {
  reading: { title: 'Reading', minutes: 30, count: 50, forms: 5 },
  listening: { title: 'Listening', minutes: 29, count: 47, forms: 5 },
  writing: { title: 'Writing', minutes: 23, count: 12, forms: 20 },
  speaking: { title: 'Speaking', minutes: 8, count: 11, forms: 20 },
};
export const formatUrl = 'https://www.ets.org/toefl/test-takers/ibt/about/content.html';
export const scoresUrl = 'https://www.ets.org/toefl/test-takers/ibt/scores/understand-scores.html';

type Dossier = [title: string, place: string, action: string, change: string, evidence: string, limitation: string, suggestion: string];
const topics: Dossier[] = [
  ['Campus repair café','the student union','repair damaged items','volunteers added a booking system','average waiting times fell','some walk-in visitors left before registering','record how many walk-in visitors are turned away'],
  ['Window shading trial','the architecture building','reduce glare in classrooms','technicians installed adjustable blinds','screen visibility improved in afternoon classes','all observations took place during clear weather','repeat measurements on overcast days'],
  ['River-watch project','the environmental lab','track changes in stream quality','students sampled sites both upstream and downstream','downstream samples contained more suspended material','heavy rain affected the sampling week','compare samples collected under similar weather conditions'],
  ['Shared bicycle pilot','the recreation center','improve access to short trips','the university added bikes at the uphill entrance','usage increased during the afternoon','the bikes were counted only when they were returned','track departures as well as returns'],
  ['Library signs experiment','the main library','help readers find unfamiliar sections','staff replaced department names with color-coded signs','fewer readers asked for directions','the survey did not include first-time visitors','invite new users to navigate without prior instructions'],
  ['The afternoon lecture series','the history department','bring research to a wider audience','organizers added short summaries before each talk','visitors asked more questions after the talks','different speakers were used in each session','test both formats with the same speakers'],
  ['The seed exchange','the campus greenhouse','share locally adapted plants','staff labeled the seeds by growing conditions','participants selected more suitable varieties','few gardeners reported what happened after planting','collect feedback during the growing season'],
  ['Campus radio archive','the media center','preserve interviews with retired staff','the team added searchable transcripts','users located quotations more quickly','older recordings were sometimes hard to transcribe','flag uncertain phrases and retain the original audio'],
  ['Student meal project','the central dining hall','reduce food waste','staff offered two portion sizes','less food was left on plates','the menus changed at the same time','compare identical menus with and without the choice'],
  ['Accessible trails plan','the botanical gardens','make paths easier to navigate','planners replaced steps with a sloping route','more wheelchair users could reach the upper garden','the alternative route was much longer','consult visitors with different mobility needs'],
  ['The nighttime bird survey','the biology building','document bird calls near campus','the lab installed several automatic recorders','calls were detected earlier in quieter streets','some sensors were farther from sources of noise','rotate the sensors through comparable locations'],
  ['First-year peer tutoring','the tutoring center','help students adjust to academic work','student mentors started short weekly meetings','participants submitted more assignments on time','students chose whether to join the program','compare participants with students who had similar starting habits'],
  ['The water station trial','the sports complex','reduce demand for single-use bottles','the center installed refill stations near exits','fewer bottles were sold at the venue','purchases made elsewhere were not counted','survey users about purchases made before and after each visit'],
  ['Local stone exhibition','the geology museum','explain how rocks are identified','curators added touchable examples beside descriptions','visitors remembered more of the terms','the follow-up quiz was given immediately','repeat the quiz after a delay'],
  ['Campus bus display','the transport office','make waiting times easier to understand','the screens began showing estimated departures','passengers asked drivers for fewer updates','the estimates were unreliable during detours','add separate rules for disruptions'],
  ['The quiet study floor','the learning commons','offer space for concentrated work','staff created separate zones for group and individual study','complaints about noise declined','the overall number of visitors also declined','calculate complaints per visitor rather than the total alone'],
  ['Night market research','the urban studies center','understand changes in shopping habits','students counted visits on nights with different opening hours','the number of evening visitors rose','free buses operated during some observation periods','compare evenings with the same transport options'],
  ['Edible garden trials','the horticulture lab','find ways to grow herbs in small spaces','the team compared containers with different drainage','plants in shallower containers dried out faster','only one herb species was tested','repeat the comparison with several species'],
  ['The oral history exhibition','the community gallery','include more voices in the local archive','curators invited recent residents to contribute','the archive began to reflect a broader range of experiences','interviews were available in only one language','provide interpreted interviews for additional groups'],
  ['Reusing electronics lab','the engineering workshop','recover useful parts from old devices','the team tested components before disassembly','fewer usable parts were thrown away','testing took longer when models varied widely','compare time and recovery rates by model'],
  ['Lecture caption project','the humanities center','improve access to recorded lectures','staff reviewed automatically generated captions','fewer students reported difficulty following recordings','some technical terms were still mistranscribed','maintain a course glossary for the caption editors'],
  ['The public sculpture map','the arts office','help residents find outdoor artwork','volunteers added walking routes to the map','more people visited sites outside the center','mobile users were easier to reach than print users','observe visitors who receive the printed maps'],
  ['Passive cooling research','the materials institute','keep buildings cooler without air conditioning','the team compared roof coatings on model buildings','lighter roofs heated up more slowly','the models lacked the ventilation of full-size buildings','test comparable rooms in occupied buildings'],
  ['Volunteer matching project','the civic engagement office','match volunteer skills with local needs','coordinators introduced short intake interviews','more volunteers completed their first placement','the study did not track long-term retention','follow volunteers for at least six months'],
  ['Urban tree inventory','the planning studio','measure the distribution of tree cover','the team checked satellite estimates against street surveys','some narrow streets had been overlooked','the satellites were calibrated using large parks','include field samples from several street widths'],
  ['Museum route study','the design museum','improve navigation between galleries','staff introduced a route map with numbered stops','more visitors reached the upper gallery','groups following a guide were counted alongside independent visitors','analyze those two groups separately'],
];

export type Task = {
  type: string;
  prompt: string;
  source?: string;
  audio?: string[];
  answer?: string;
  choices?: string[];
  tokens?: string[];
  feedback: string;
};

function topic(form: number, slot: number) {
  return topics[(form * 5 + slot * 7) % topics.length];
}

function choices(answer: string, other: string[], seed: number) {
  const list = [...new Set(other.filter(value => value !== answer))].slice(0, 3);
  list.splice(seed % 4, 0, answer);
  return list;
}

const wordRows = [
  ['Evidence can alter a widely held assumption when newer findings are directly relevant.', 'Evidence','alter','widely','assumption','findings'],
  ['Researchers compare results across different conditions to identify patterns that persist.', 'Researchers','compare','different','identify','patterns'],
  ['A practical intervention may reduce costs without eliminating every source of waste.', 'practical','intervention','reduce','eliminating','source'],
  ['Reliable measurements require consistent procedures and careful attention to unexpected variation.', 'Reliable','measurements','consistent','attention','variation'],
  ['Public records allow independent observers to verify conclusions and propose alternatives.', 'records','independent','observers','conclusions','alternatives'],
  ['An initial improvement does not necessarily predict the effects of a permanent policy.', 'initial','improvement','necessarily','predict','permanent'],
  ['Clear descriptions make materials accessible to people with different backgrounds and needs.', 'descriptions','materials','accessible','different','backgrounds'],
  ['Seasonal changes can influence the behavior of animals that rely on local resources.', 'Seasonal','influence','behavior','rely','resources'],
  ['Effective collaboration depends on sharing information before making decisions about responsibilities.', 'Effective','collaboration','depends','information','responsibilities'],
  ['The committee considers how a proposal affects access, safety, and long-term maintenance.', 'committee','considers','proposal','affects','maintenance'],
  ['Historical sources often reflect the interests of people who had the means to publish.', 'Historical','sources','reflect','interests','publish'],
  ['Teachers adjust their explanations after observing how learners approach unfamiliar problems.', 'Teachers','explanations','observing','unfamiliar','problems'],
  ['Increasing efficiency may shift demand from one part of a system to another.', 'Increasing','efficiency','shift','demand','system'],
  ['Temporary changes are useful when their outcomes can be measured and compared fairly.', 'Temporary','changes','outcomes','measured','compared'],
  ['An archive preserves information that might otherwise disappear when routines or institutions change.', 'archive','preserves','otherwise','disappear','institutions'],
  ['Survey results can conceal differences between groups unless responses are separated by relevant factors.', 'Survey','conceal','differences','responses','relevant'],
  ['A flexible timetable can help participants arrange competing commitments more effectively.', 'flexible','timetable','participants','competing','effectively'],
  ['Climate observations are valuable when they cover enough years to distinguish patterns from chance.', 'observations','valuable','distinguish','patterns','chance'],
  ['A summary should accurately represent the main claim without reproducing every example.', 'summary','accurately','represent','reproducing','example'],
  ['Longer maintenance periods can delay replacement and lower the environmental cost of equipment.', 'maintenance','periods','replacement','environmental','equipment'],
];

function reading(form: number): Task[] {
  const completion = Array.from({ length: 4 }, (_, index) => {
    const [sentence, ...words] = wordRows[form * 4 + index];
    const masked = words.reduce((text, word, position) => text.replace(word, `[${position + 1}] ${word.slice(0, Math.ceil(word.length / 2))}${'＿'.repeat(Math.floor(word.length / 2))}`), sentence);
    return words.map((word, position): Task => ({
      type: 'Complete the Words', source: masked,
      prompt: `Type the missing letters for blank ${position + 1}.`, answer: word.slice(Math.ceil(word.length / 2)),
      feedback: `The complete word is “${word}”. ${sentence}`,
    }));
  }).flat();
  const comprehension = Array.from({ length: 10 }, (_, index) => {
    const [title, place, action, change, evidence, limitation, suggestion] = topic(form, index);
    const daily = index < 5;
    const source = daily
      ? `To: Students interested in ${title.toLowerCase()}\nFrom: ${place}\n\nThe project was set up to ${action}. At our last meeting, ${change}. The initial review found that ${evidence}. We would like to collect feedback before making any further changes. Please send your comments to the project coordinator by Friday; the final plan will be circulated the following week.`
      : `${title}\n\nThe project sought to ${action}. During the pilot, ${change}. An early comparison showed that ${evidence}. However, ${limitation}. This limitation affects how confidently the result can be attributed to the change. The researchers recommend that future investigators ${suggestion}. They distinguish a promising result from a conclusion that can be generalized across settings.`;
    const rows = daily
      ? [
        ['What was the project set up to do?', action, [topic(form, index + 1)[2],topic(form, index + 2)[2],topic(form, index + 3)[2]]],
        ['What happened at the last meeting according to the message?', change, [topic(form, index + 1)[3],topic(form, index + 2)[3],topic(form, index + 3)[3]]],
        ['What should readers do before the deadline?', 'Send feedback to the project coordinator.', ['Wait until the final plan is circulated.', 'Register for a different project.', 'Contact the original research participants.']],
      ] as const
      : [
        ['What did the pilot comparison show?', evidence, [topic(form, index + 1)[4],topic(form, index + 2)[4],topic(form, index + 3)[4]]],
        ['Why should the finding be treated with caution?', limitation, [topic(form, index + 1)[5],topic(form, index + 2)[5],topic(form, index + 3)[5]]],
        ['What do the researchers recommend as a next step?', suggestion, [topic(form, index + 1)[6],topic(form, index + 2)[6],topic(form, index + 3)[6]]],
      ] as const;
    return rows.map(([prompt, answer, other], position): Task => ({
      type: daily ? 'Read in Daily Life' : 'Read an Academic Passage', source, prompt, answer,
      choices: choices(answer, [...other], form + index + position * 3),
      feedback: daily ? 'Locate the stated purpose, change, or request in the message.' : 'Distinguish the finding, its limitation, and the recommendation in the passage.',
    }));
  }).flat();
  return [...completion, ...comprehension];
}

const replies = [
  ['Could you tell me when the library closes?', 'It closes at eight on weekdays.', 'I left the books at home.', 'The room is on the first floor.', 'They usually send an email.'],
  ['Do you mind if I leave my bag here for a minute?', 'Go ahead, there is room under the desk.', 'I bought it last week.', 'No, I haven’t read it.', 'You can take the north entrance.'],
  ['How did your presentation go?', 'Quite well, although I forgot one example.', 'I printed it in the library.', 'Let’s meet by the stairs.', 'About six pages.'],
  ['Why was the seminar moved?', 'The original room was too small.', 'It starts at half past two.', 'We met the speaker yesterday.', 'The whole group has a copy.'],
  ['Would you like me to proofread your report?', 'That would be helpful, thanks.', 'I can print in black and white.', 'It was in the afternoon.', 'The door was already open.'],
  ['Who can I ask about changing my schedule?', 'The academic adviser can help.', 'I took two courses last term.', 'The campus closes during the break.', 'You should leave at six.'],
  ['How often does the shuttle run?', 'About every twenty minutes.', 'It stops by the pool.', 'I paid for the ticket online.', 'There were only five seats.'],
  ['Can you show me how to reserve a laptop?', 'Sure, open the library booking page.', 'I have written a short summary.', 'It costs more this year.', 'We finished before noon.'],
  ['Is the second chapter required for Monday?', 'Yes, along with the questions at the end.', 'I returned it last Tuesday.', 'The bookstore is across the road.', 'She teaches the morning group.'],
  ['What is the best way to reach the chemistry building?', 'Go straight and turn left after the café.', 'It is usually closed after five.', 'I have the new timetable.', 'The tests were difficult.'],
  ['I seem to have left my notebook in class.', 'Check with the instructor after the next lesson.', 'I usually work from my laptop.', 'The class meets twice a week.', 'It was an unexpected result.'],
  ['Could we postpone our meeting until Friday?', 'Friday works for me. What time?', 'There are several seats available.', 'The paper was due yesterday.', 'It is on the back of the receipt.'],
  ['Did anyone save a copy of the spreadsheet?', 'Yes, the backup is in the shared folder.', 'I have used the printer before.', 'The lesson is about weather.', 'The copies cost a dollar each.'],
  ['Would it help to send the draft this evening?', 'Yes, then I can read it tomorrow morning.', 'I picked up the form at noon.', 'The laboratory has two entrances.', 'No, I have not been there.'],
  ['How much time do we have for questions?', 'The chair has set aside fifteen minutes.', 'I used a different reference book.', 'We can enter through the side door.', 'There is another course next term.'],
  ['Why don’t we ask for a later appointment?', 'Good idea. I’ll call the office.', 'It was an interesting lecture.', 'I only brought one pen.', 'The bus stops outside the library.'],
  ['Have you heard whether the visit is still going ahead?', 'Yes, the organizer confirmed it this morning.', 'I can hear you more clearly now.', 'The room is smaller than expected.', 'It takes fifteen minutes to get there.'],
  ['Does the assignment need to include a diagram?', 'Only if it helps explain your argument.', 'The library has a new printer.', 'I sent it to three classmates.', 'It begins on the second floor.'],
  ['Can I get a refund for the workshop?', 'Yes, if you cancel by the day before.', 'I have another workshop on Tuesday.', 'It moved to a different classroom.', 'The notes are available online.'],
  ['What did the adviser recommend?', 'She suggested taking the courses in a different order.', 'The office is next to the gym.', 'I was there for half an hour.', 'There were two names on the form.'],
];

function listening(form: number): Task[] {
  const short = Array.from({ length: 12 }, (_, index) => {
    const [prompt, answer, ...other] = replies[(form * 4 + index * 3) % replies.length];
    return { type: 'Listen and Choose a Response', prompt: 'Choose the most appropriate response.', audio: [prompt], answer, choices: choices(answer, other, form + index), feedback: 'Identify what the speaker requests, offers, or asks before considering the replies.' };
  });
  const long = Array.from({ length: 12 }, (_, index) => {
    const [title, place, action, change, evidence, limitation, suggestion] = topic(form, index + 3);
    const group = index < 4 ? 'Listen to a Conversation' : index < 8 ? 'Listen to an Announcement' : 'Listen to an Academic Talk';
    const audio = index < 4 ? [
      `Do you know what happened with the ${title.toLowerCase()}?`,
      `I spoke to someone at ${place}. They wanted to ${action}. In the end, ${change}.`,
      'Did the change help?',
      `The initial finding was that ${evidence}. But ${limitation}. We should ${suggestion} before the next meeting.`,
    ] : index < 8 ? [
      `Here is an update from ${place} about the ${title.toLowerCase()}. The project aims to ${action}. During the pilot, ${change}. We heard that ${evidence}, but ${limitation}. Next, our team will ${suggestion}. We will report back once that has been done.`,
    ] : [
      `Consider the ${title.toLowerCase()}. The goal was to ${action}. First, ${change}. The researchers found that ${evidence}. It would be easy to draw a strong conclusion here, except that ${limitation}. How might we collect stronger evidence? A useful follow-up would ${suggestion}. Evidence from that study could show whether the initial finding applies more broadly.`,
    ];
    const rows = [
      ['What was the goal of the project?', action, 2],
      ['What happened during the project or pilot?', change, 3],
      ['What limits the conclusion?', limitation, 5],
      ['What has been suggested for the next stage?', suggestion, 6],
    ] as const;
    return rows.slice(0, index === 11 ? 2 : 3).map(([prompt, answer, column], position): Task => ({
      type: group, prompt, audio, answer, choices: choices(answer, [1,3,9].map(offset => topic(form, index + 3 + offset)[column]), form + index + position),
      feedback: 'Distinguish the goal, the action already taken, the concern, and the next step.',
    }));
  }).flat();
  return [...short, ...long];
}

function writing(form: number): Task[] {
  const sentenceTasks = Array.from({ length: 10 }, (_, index) => {
    const [title, place, action, change, evidence, limitation, suggestion] = topic(form, index);
    const patterns = [
      ['What did the group hope to achieve?', ['The group', 'hoped', 'to', action]],
      ['Where will the team meet?', ['The team', 'will meet', 'at', place]],
      ['What did the pilot show?', ['The pilot', 'showed', 'that', evidence]],
      ['What did the organizer say about the trial?', ['The organizer', 'said', 'that', change]],
      ['What should be done before reaching a conclusion?', ['The researchers', 'should', suggestion, 'before drawing a conclusion']],
      ['Why did they review the plan?', ['They reviewed', 'the plan', 'because', limitation]],
      ['What do they want?', ['They want', 'the team', 'to', suggestion]],
      ['What has the project tried to do?', ['The project', 'has tried', 'to', action]],
      ['Which report would you like to read?', ['I would like', 'to read', 'the report', 'on ' + title.toLowerCase()]],
      ['What did staff explain?', ['Staff explained', 'why', 'the project', 'was necessary']],
    ];
    const [prompt, pieces] = patterns[index] as [string, string[]];
    const tokens = [pieces[2], pieces[0], pieces[3], pieces[1]];
    return { type: 'Build a Sentence', prompt, tokens, answer: pieces.join(' '), feedback: 'Check subject–verb order and keep clauses and prepositional phrases together.' };
  });
  const [title, place, action, , , limitation, suggestion] = topics[form];
  return [...sentenceTasks, {
    type: 'Write an Email', prompt: `You signed up to help with the ${title.toLowerCase()} at ${place}, but you cannot attend the first meeting. Email the coordinator. Explain why you are unavailable, ask what you missed or how you can prepare, and propose a time to discuss your role.`,
    feedback: 'Address all three requests, use a suitable greeting and closing, and make your suggested next step specific.',
  }, {
    type: 'Write for an Academic Discussion',
    source: `Professor: The ${title.toLowerCase()} was designed to ${action}. Should institutions spend more on developing new programs or on evaluating the programs they already have?\n\nAvery: Pilot programs can create solutions before we have complete evidence. Waiting may mean missing a chance to help.\n\nJordan: Existing programs should be evaluated first. In this case, ${limitation}. Without evaluation it is hard to see what is working.`,
    prompt: 'Post your contribution. Give your position, support it with a reason or example, and build on one of the comments.',
    feedback: `Go beyond repeating Avery or Jordan. For instance, you could assess whether it would help to ${suggestion}, and explain why.`,
  }];
}

function speaking(form: number): Task[] {
  const [title, place, action, change, evidence, limitation, suggestion] = topics[form];
  const sentences = [
    `Please wait outside ${place}.`,
    `Today we will talk about the ${title.toLowerCase()}.`,
    `The team is working to ${action}.`,
    `The coordinator explained that ${change}.`,
    `We were surprised to learn that ${evidence}.`,
    `The results were promising, although ${limitation}.`,
    `Before reaching a final decision, the researchers plan to ${suggestion}.`,
  ];
  const interview = [
    `What interests you about the ${title.toLowerCase()}?`,
    'Tell me about a time you took part in a similar activity. What did you learn?',
    'Do you prefer working on community projects alone or in a group? Explain your choice.',
    'How could a university encourage more students to take part in projects like this?',
  ];
  return [
    ...sentences.map(line => ({ type: 'Listen and Repeat', prompt: 'Play the sentence once, then repeat it aloud as accurately as you can.', audio: [line], feedback: 'Compare the wording, endings, stress, and clarity of your repetition with the original sentence.' })),
    ...interview.map(line => ({ type: 'Take an Interview', prompt: 'Listen to the interview question, then answer aloud. Give a reason or specific example where appropriate.', audio: [line], feedback: 'Check that your answer was relevant, developed and easy to follow.' })),
  ];
}

export function getTasks(section: Section, form: number): Task[] {
  return { reading, listening, writing, speaking }[section](form);
}

export function correctAnswer(task: Task, response = '') {
  const normalize = (value: string) => value.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase().replace(/[.!?]$/, '');
  return task.answer !== undefined && normalize(response) === normalize(task.answer);
}
