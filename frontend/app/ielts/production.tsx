import { useEffect, useState } from 'react';

type Topic = [subject: string, detail: string, icon: string, question: string];
const speakingTopics: Topic[] = [
  ['a skill you learned', 'how you practised and what helped you improve', '🧰', 'What helps adults learn new skills?'],
  ['a public place you enjoy', 'when you use it and why you keep returning', '🌳', 'How should cities decide which public spaces to protect?'],
  ['a journey you remember', 'who you travelled with and what happened', '🚆', 'How does transport affect access to jobs?'],
  ['a useful piece of advice', 'who gave it to you and whether you followed it', '💬', 'Whose advice do people tend to trust?'],
  ['a meal you prepared', 'who it was for and what you found challenging', '🍲', 'How are cooking habits changing?'],
  ['an object you repaired', 'why it broke and what you learned', '🔧', 'What could encourage people to repair more things?'],
  ['a book that changed your thinking', 'how you found it and which parts stood out', '📘', 'Where should schools draw the line between assigned reading and free choice?'],
  ['a photograph that matters to you', 'where it was taken and why you kept it', '📷', 'How has photography changed the way people remember events?'],
  ['an event you organised', 'who attended and how you handled an unexpected problem', '📅', 'What makes local events worth funding?'],
  ['a time you helped someone', 'what they needed and how you responded', '🤝', 'What encourages people to volunteer regularly?'],
  ['a performance you attended', 'what happened on stage and how you reacted', '🎭', 'What role should public funding play in the arts?'],
  ['a place where you study or work', 'how it is arranged and why it suits you', '💻', 'What should employers consider when choosing between remote and office work?'],
  ['a habit you changed', 'why you wanted to change it and how you kept going', '📝', 'Which public policies can help people change their habits?'],
  ['a language misunderstanding', 'where it happened and how you resolved it', '🗣️', 'How should public services support speakers of different languages?'],
  ['a decision you made as part of a group', 'what you agreed on and how you dealt with disagreement', '🏫', 'When do groups make better decisions than individuals?'],
  ['an outdoor activity you tried', 'what you needed and what surprised you', '🥾', 'How can cities make outdoor activities accessible to more people?'],
  ['a time you saved money for something', 'what you wanted and how you planned for it', '💰', 'Should schools teach household budgeting?'],
  ['an invention you use regularly', 'how it works for you and what you would improve', '💡', 'When does new technology create more problems than it solves?'],
  ['a neighbour who made a difference', 'what the person did and how others responded', '🏡', 'What makes some communities better connected than others?'],
  ['a recent visit to a museum', 'what you saw and what made the visit memorable', '🏛️', 'Can digital collections replace a visit in person?'],
];

type WritingSet = { title: string; categories: string[]; unit: string; data: number[][]; essay: string; notes: string };
const writingSets: WritingSet[] = [
  {title:'Commuting choices',categories:['Bus','Car','Bicycle'],unit:'% of trips',data:[[24,31,39],[62,53,45],[14,16,16]],essay:'Some people argue that urban transport should be free. Others believe reliable service matters more. Discuss both views and give your opinion.',notes:'Bus use narrows the gap with car travel; cycling remains comparatively low.'},
  {title:'Library use',categories:['Physical loans','Digital loans','Visits'],unit:'thousands',data:[[68,55,42],[12,34,57],[84,77,81]],essay:'Public libraries should prioritise digital services over physical collections. To what extent do you agree or disagree?',notes:'Digital borrowing rises sharply while physical borrowing falls; visits recover slightly.'},
  {title:'Household water use',categories:['Washing','Gardens','Cooking'],unit:'litres per day',data:[[84,74,69],[56,47,39],[22,24,24]],essay:'Should households pay more for water when their consumption exceeds an allowance? Discuss the advantages and disadvantages.',notes:'Washing remains the largest use, gardens show a steady decline, and cooking changes little.'},
  {title:'Museum attendance',categories:['Local adults','School groups','Tourists'],unit:'thousands',data:[[42,47,60],[31,38,42],[57,50,55]],essay:'Some people think all museums should be free. To what extent do you agree or disagree?',notes:'Local attendance grows enough to overtake tourist attendance; school visits grow steadily.'},
  {title:'Household energy',categories:['Heating','Lighting','Appliances'],unit:'kWh per month',data:[[280,250,201],[61,48,26],[118,127,145]],essay:'Governments should focus on reducing household energy use rather than increasing energy production. Give reasons for your view.',notes:'Heating stays largest despite falling; appliance use moves in the opposite direction.'},
  {title:'Travel bookings',categories:['Rail','Coach','Air'],unit:'thousands',data:[[43,61,76],[33,38,42],[78,65,61]],essay:'To reduce emissions, governments should make long-distance rail cheaper than flying. Discuss both views and give your opinion.',notes:'Rail rises above air by the final year, while coach rises at a slower pace.'},
  {title:'Study preferences',categories:['On campus','Hybrid','Online only'],unit:'% of students',data:[[71,59,48],[19,26,34],[10,15,18]],essay:'Some believe universities should offer every course online. Discuss the benefits and drawbacks.',notes:'The campus share falls but remains largest; hybrid grows more than online-only study.'},
  {title:'Urban trees',categories:['Street trees','Park trees','School trees'],unit:'hundreds',data:[[31,44,69],[56,65,72],[12,14,22]],essay:'Cities should invest in trees and parks even when this limits space for buildings. To what extent do you agree?',notes:'All categories grow; street trees rise fastest and nearly catch park trees.'},
  {title:'Waste collection',categories:['Recycling','Food waste','General waste'],unit:'tonnes per month',data:[[84,104,131],[22,39,60],[156,130,102]],essay:'Should producers rather than consumers be responsible for reducing packaging waste? Discuss both views.',notes:'General waste falls and recycling overtakes it, while food-waste collections grow fastest proportionally.'},
  {title:'The working week',categories:['Office','Hybrid','Remote'],unit:'% of staff',data:[[74,50,43],[15,31,38],[11,19,19]],essay:'Working from home has more disadvantages than advantages for employers. To what extent do you agree?',notes:'Office work remains largest but its lead narrows as hybrid working rises; remote work levels off.'},
  {title:'Training enrolments',categories:['Technical','Languages','Business'],unit:'hundreds',data:[[24,32,51],[42,39,34],[33,37,42]],essay:'Employers should pay for workers to retrain throughout their careers. To what extent do you agree?',notes:'Technical enrolment grows fastest; language enrolment declines and falls below business enrolment.'},
  {title:'Air quality monitoring',categories:['City centre','Suburbs','Industrial area'],unit:'high-pollution days',data:[[43,29,21],[17,14,12],[52,48,34]],essay:'Should city governments restrict vehicle use on days when air pollution is high? Discuss both views and give your opinion.',notes:'All three areas record fewer high-pollution days; industry remains the highest.'},
  {title:'Shopping preferences',categories:['High street','Online','Markets'],unit:'% of purchases',data:[[62,48,37],[22,35,49],[16,17,14]],essay:'Online shopping has weakened local communities. To what extent do you agree?',notes:'Online shopping overtakes high-street shopping by 2025; markets change relatively little.'},
  {title:'Community sports',categories:['Swimming','Football','Walking groups'],unit:'participants',data:[[210,240,255],[360,340,310],[119,207,322]],essay:'Should governments fund sports facilities for ordinary people or elite athletes? Discuss both views and give your opinion.',notes:'Walking groups rise sharply and narrowly overtake football, which declines.'},
  {title:'Digital access',categories:['Under 30','30–59','60 and over'],unit:'% with home internet',data:[[84,93,97],[72,86,92],[37,55,75]],essay:'Should internet access be treated as a basic public service? Give reasons for your view.',notes:'All groups increase, with the greatest rise among people aged 60 and over.'},
  {title:'Food bought for schools',categories:['Vegetables','Fruit','Grains'],unit:'tonnes per term',data:[[25,31,37],[30,30,32],[48,45,41]],essay:'School kitchens should buy locally grown food even if it costs more. To what extent do you agree?',notes:'Vegetable purchases rise, grain purchases decline, and fruit is comparatively stable.'},
  {title:'Household transport costs',categories:['Fuel','Public transport','Maintenance'],unit:'dollars per month',data:[[135,160,182],[54,65,72],[102,94,112]],essay:'Public transport should receive more government support than road construction. Discuss both views and give your opinion.',notes:'Fuel remains largest and rises; maintenance falls before rebounding.'},
  {title:'Volunteering by age',categories:['18–29','30–59','60 and over'],unit:'% who volunteer monthly',data:[[13,19,23],[24,25,24],[27,31,38]],essay:'Volunteering should form a compulsory part of secondary education. To what extent do you agree?',notes:'The oldest group stays highest, the youngest rises, and the middle group is almost flat.'},
  {title:'Water sources',categories:['Reservoirs','Groundwater','Recycled water'],unit:'% of supply',data:[[55,50,45],[40,36,27],[5,14,28]],essay:'Some think recycled water should be used widely even for household purposes. Discuss advantages and disadvantages.',notes:'Recycled water grows and slightly overtakes groundwater; reservoirs remain the largest source.'},
  {title:'Housing construction',categories:['Flats','Terraced houses','Detached houses'],unit:'hundreds of completions',data:[[22,34,50],[31,33,38],[45,41,35]],essay:'Increasing the number of flats is the best way to address housing shortages. To what extent do you agree?',notes:'Flats overtake the other categories; detached-house construction declines steadily.'},

];

const ranges = ['At least 150 words', 'At least 250 words'];
const wordCount = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;

export default function Production({ speaking }: { speaking: boolean }) {
  const [selected, select] = useState<number | null>(null);
  const [stage, setStage] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [expired, setExpired] = useState(false);
  const [finished, setFinished] = useState(false);
  const [drafts, setDrafts] = useState(['','']);
  const oralStages = ['Part 1 · Interview', 'Part 2 · Preparation', 'Part 2 · Long turn', 'Part 3 · Discussion'];

  function start(next: number) {
    const length = speaking ? [270, 60, 120, 270][next] : 3600;
    setStage(next);
    setRemaining(length);
    setExpired(false);
    setDeadline(Date.now() + length * 1000);
  }

  useEffect(() => {
    if (deadline === null || finished || expired) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        if (!speaking || stage === 3) setFinished(true);
        else setExpired(true);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline, stage, speaking, finished, expired]);

  function back() {
    select(null);
    setDeadline(null);
    setFinished(false);
    setDrafts(['','']);
  }

  if (selected === null) return <>
    <p>{speaking ? 'Practise all three parts with a partner acting as the examiner.' : 'Complete both Academic Writing tasks in 60 minutes. Allow about 20 minutes for Task 1 and 40 for Task 2.'}</p>
    <ol className="tef-topics">{(speaking ? speakingTopics.map(item => item[0]) : writingSets.map(item => item.title)).map((title, index) =>
      <li key={title}><button className="secondary" onClick={() => select(index)}>Practice {index + 1} · {title}</button></li>
    )}</ol>
  </>;

  const topic = speakingTopics[selected];
  const writing = writingSets[selected];
  if (deadline === null) return <>
    <button className="secondary" onClick={back}>All practice topics</button>
    <p>{speaking ? 'Allow about 12 minutes for the interview, cue card and discussion.' : 'Complete both tasks in the same sitting. Task 2 contributes twice as much as Task 1 to the official Writing band.'}</p>
    <button onClick={() => start(0)}>Start practice</button>
  </>;

  if (finished) return <>
    <button className="secondary" onClick={back}>All practice topics</button>
    <h4>Review your practice</h4>
    <p>Ask a teacher or partner to review your performance using the linked IELTS band descriptors.</p>
    {speaking ? <ul><li>Did you develop your ideas and speak at a natural pace?</li><li>Did you use precise vocabulary and varied grammar?</li><li>Were sounds, stress and phrasing easy to understand?</li></ul>
      : <>
        <ul><li>Task 1: did you include an overview and compare key figures? Check against these observations: {writing.notes}</li><li>Task 2: did you answer all parts of the question and support your position?</li><li>Check paragraph organisation, vocabulary, and grammatical range.</li></ul>
        {drafts.map((draft, index) => <article className="tef-correction" key={index}><h4>Task {index + 1} · {wordCount(draft)} words</h4><p className="delf-document">{draft || 'Unanswered'}</p></article>)}
      </>}
  </>;

  return <>
    <div className="tef-actions">
      <strong role="timer" aria-label="Time remaining">{Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}</strong>
      <button className="end-test" onClick={() => setFinished(true)}>End test</button>
    </div>
    {speaking ? <>
      <h4>{oralStages[stage]}</h4>
      {stage === 0 ? <ul><li>Do you work or study? What do you enjoy about it?</li><li>How do you usually spend your time outside work or study?</li><li>Has that changed recently? Why?</li></ul>
        : stage === 3 ? <ul><li>{topic[3]}</li><li>How might people with different circumstances answer?</li><li>Do you think attitudes will change over the next decade?</li></ul>
        : <figure className={`tef-flyer tef-flyer--${['ocean','gold','plum','moss','clay'][selected % 5]} tef-flyer--layout-${selected % 4}`}>
          <div className="tef-flyer-paper">
            <div className="tef-flyer-art" aria-hidden="true"><span>{topic[2]}</span></div>
            <div className="tef-flyer-copy">
              <p className="tef-flyer-publisher">Speaking cue card</p>
              <h5>Describe {topic[0]}</h5>
              <p>Say when or where this happened, who was involved, and {topic[1]}. Explain why it was significant to you.</p>
            </div>
          </div>
        </figure>}
      {expired && <p role="status">Time is up for this stage.</p>}
      {stage < 3 && <button className="secondary" onClick={() => start(stage + 1)}>Next stage</button>}
    </> : <>
      <div className="tef-actions" aria-label="Writing tasks">{drafts.map((_, index) => (
        <button key={index} aria-pressed={index === stage} className={index === stage ? '' : 'secondary'} onClick={() => setStage(index)}>Task {index + 1}</button>
      ))}</div>
      {stage === 0 ? <>
        <p>The {selected % 2 ? 'bar chart' : 'table'} shows changes in {writing.title.toLowerCase()}. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p>
        {selected % 2 ? <figure className="ielts-chart">
          <figcaption>{writing.title} ({writing.unit})</figcaption>
          {writing.categories.map((category, index) => <div className="ielts-chart-group" key={category}>
            <strong>{category}</strong>
            {writing.data[index].map((value, year) => <div className="ielts-chart-row" key={year}>
              <span>{2015 + year * 5}</span>
              <span className={`ielts-bar ielts-bar-${year}`} style={{ width: `${value / Math.max(...writing.data.flat()) * 100}%` }} aria-hidden="true" />
              <span>{value}</span>
            </div>)}
          </div>)}
        </figure> : <table className="ielts-data"><caption>{writing.title} ({writing.unit})</caption><thead><tr><th scope="col">Category</th><th scope="col">2015</th><th scope="col">2020</th><th scope="col">2025</th></tr></thead><tbody>
          {writing.categories.map((category, index) => <tr key={category}><th scope="row">{category}</th>{writing.data[index].map((value, year) => <td key={year}>{value}</td>)}</tr>)}
        </tbody></table>}
      </> : <p>{writing.essay} Give reasons and support your answer with relevant examples.</p>}
      <label htmlFor="ielts-draft">Your response</label>
      <textarea id="ielts-draft" rows={10} value={drafts[stage]} onChange={event => {
        const value = event.target.value;
        setDrafts(previous => previous.map((draft, index) => index === stage ? value : draft));
      }} />
      <p>{wordCount(drafts[stage])} words · {ranges[stage]}</p>
    </>}
  </>;
}
