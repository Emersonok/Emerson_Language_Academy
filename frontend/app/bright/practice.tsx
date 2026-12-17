'use client';

import { useEffect, useMemo, useState } from 'react';
import { bandPass, getQuestions, levels, questionCount, questionsPerBand, seconds, testNumbers, type Language, type Section } from './bank';

const copy = {
  en: {
    written: 'Written comprehension', listening: 'Listening comprehension', test: 'Test',
    intro: `Choose one of 10 practice tests in either section. Each test includes ${questionCount} timed multiple-choice questions.`,
    timing: (time: number) => `${time} seconds per question`, start: 'Start test', back: 'Choose another test',
    end: 'End test', early: 'Test ended early. Unanswered questions count toward the total.',
    next: 'Submit answer', play: 'Play audio', audioError: 'Audio is unavailable. Check that your browser has an English speech voice installed.',
    question: 'Question', result: 'Practice results', estimate: 'Estimated CEFR level', below: 'Below A1 threshold',
    rule: `The academy’s practice estimate requires ${bandPass} correct answers out of ${questionsPerBand} in each consecutive CEFR band, starting at A1.`,
    strengths: 'Topics you did well in', improve: 'Topics to improve', none: 'None for this attempt.',
    corrections: 'Test corrections', download: 'Download corrections as PDF', pdfError: 'The PDF could not be downloaded. Please try again.',
    your: 'Your answer', correct: 'Correct answer', skipped: 'Unanswered', transcript: 'Transcript',
  },
  fr: {
    written: 'Compréhension écrite', listening: 'Compréhension orale', test: 'Test',
    intro: `Choisissez l’un des 10 tests d’entraînement de chaque section. Chaque test comporte ${questionCount} questions chronométrées à choix multiple.`,
    timing: (time: number) => `${time} secondes par question`, start: 'Commencer le test', back: 'Choisir un autre test',
    end: 'Terminer le test', early: 'Test terminé en avance. Les questions sans réponse comptent dans le total.',
    next: 'Valider la réponse', play: 'Écouter l’extrait', audioError: 'Audio indisponible. Vérifiez qu’une voix française est installée dans votre navigateur.',
    question: 'Question', result: 'Résultats de l’entraînement', estimate: 'Niveau CECRL estimé', below: 'Sous le seuil A1',
    rule: `Le niveau estimé par l’académie exige ${bandPass} bonnes réponses sur ${questionsPerBand} à chaque niveau consécutif du CECRL, à partir de A1.`,
    strengths: 'Points forts', improve: 'Points à améliorer', none: 'Aucun pour cet essai.',
    corrections: 'Correction du test', download: 'Télécharger la correction en PDF', pdfError: 'Le PDF n’a pas pu être téléchargé. Veuillez réessayer.',
    your: 'Votre réponse', correct: 'Bonne réponse', skipped: 'Sans réponse', transcript: 'Transcription',
  },
};

export default function BrightPractice({ language }: { language: Language }) {
  const t = copy[language];
  const [section, setSection] = useState<Section>('written');
  const [test, setTest] = useState(1);
  const [answers, setAnswers] = useState<(number | null)[] | null>(null);
  const [endedEarly, setEndedEarly] = useState(false);
  const [deadline, setDeadline] = useState(0);
  const [remaining, setRemaining] = useState(seconds.written as number);
  const [choice, setChoice] = useState<number | null>(null);
  const [audioError, setAudioError] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const questions = useMemo(() => getQuestions(language, section, test), [language, section, test]);
  const index = answers?.length ?? 0;
  const question = questions[index];
  const active = answers !== null && !!question;

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (!left) {
        window.clearInterval(timer);
        setAnswers(previous => previous?.length === index ? [...previous, null] : previous);
        setChoice(null);
        setAudioError(false);
        setDeadline(Date.now() + seconds[section] * 1000);
        setRemaining(seconds[section]);
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [active, deadline, index, section]);

  useEffect(() => () => { window.speechSynthesis?.cancel(); }, [index, active]);

  function start() {
    setEndedEarly(false);
    setChoice(null);
    setAudioError(false);
    setPdfStatus('idle');
    setDeadline(Date.now() + seconds[section] * 1000);
    setRemaining(seconds[section]);
    setAnswers([]);
  }

  function submit() {
    if (choice === null) return;
    const answer = Date.now() < deadline ? choice : null;
    setAnswers(previous => previous?.length === index ? [...previous, answer] : previous);
    setChoice(null);
    setAudioError(false);
    setDeadline(Date.now() + seconds[section] * 1000);
    setRemaining(seconds[section]);
  }

  function endTest() {
    const current = Date.now() < deadline ? choice : null;
    setEndedEarly(true);
    setAnswers(previous => {
      if (previous === null || previous.length >= questions.length) return previous;
      const recorded = previous.length === index ? [...previous, current] : previous;
      return [...recorded, ...Array<number | null>(questions.length - recorded.length).fill(null)];
    });
  }

  function playAudio() {
    const speech = window.speechSynthesis;
    if (!speech || !question.audio) {
      setAudioError(true);
      return;
    }
    const locale = language === 'fr' ? 'fr-FR' : 'en-GB';
    const voices = speech.getVoices();
    const voice = voices.find(item => item.lang === locale) ?? voices.find(item => item.lang.toLowerCase().startsWith(language));
    if (voices.length && !voice) {
      setAudioError(true);
      return;
    }
    speech.cancel();
    const clip = new SpeechSynthesisUtterance(question.audio);
    clip.lang = locale;
    if (voice) clip.voice = voice;
    clip.onerror = event => {
      if (event.error !== 'interrupted' && event.error !== 'canceled') setAudioError(true);
    };
    setAudioError(false);
    speech.speak(clip);
  }

  if (answers === null) return (
    <div className="bright-practice">
      <h3>Bright {language === 'fr' ? 'French Test' : 'English'}</h3>
      <p>{t.intro}</p>
      <div className="bright-settings">
        <div><label htmlFor="bright-section">Section</label>
          <select id="bright-section" value={section} onChange={event => setSection(event.target.value as Section)}>
            <option value="written">{t.written}</option>
            <option value="listening">{t.listening}</option>
          </select>
        </div>
        <div><label htmlFor="bright-test">{t.test}</label>
          <select id="bright-test" value={test} onChange={event => setTest(Number(event.target.value))}>
            {testNumbers.map(number => <option value={number} key={number}>{t.test} {number}</option>)}
          </select>
        </div>
      </div>
      <p>{t.timing(seconds[section])}</p>
      <button onClick={start}>{t.start}</button>
    </div>
  );

  if (active) return (
    <div className="bright-practice">
      <button className="secondary" onClick={endTest}>{t.end}</button>
      <h3>{t[section]} · {t.test} {test}</h3>
      <p>{t.question} {index + 1} / {questions.length} <strong role="timer">{remaining} s</strong></p>
      {section === 'listening' && <button className="secondary" onClick={playAudio}>{t.play}</button>}
      {audioError && <p role="alert">{t.audioError}</p>}
      <fieldset key={index}>
        <legend>{question.prompt}</legend>
        {question.choices.map((option, position) => (
          <label className="bright-choice" key={option}>
            <input type="radio" name="bright-answer" checked={choice === position} onChange={() => setChoice(position)} />
            {option}
          </label>
        ))}
      </fieldset>
      <button disabled={choice === null} onClick={submit}>{t.next}</button>
    </div>
  );

  const topics = levels.map(band => {
    const items = questions.map((item, position) => ({ item, position })).filter(({ item }) => item.band === band);
    return { band, name: items[0].item.topic, total: items.length, right: items.filter(({ item, position }) => answers[position] === item.correct).length };
  });
  const firstMiss = topics.findIndex(topic => topic.right < bandPass);
  const band = firstMiss === 0 ? t.below : levels[(firstMiss < 0 ? levels.length : firstMiss) - 1];
  const score = topics.reduce((sum, topic) => sum + topic.right, 0);
  const topicLine = (topic: typeof topics[number]) => `${topic.name} (${topic.right}/${topic.total})`;
  const strengths = topics.filter(topic => topic.right >= bandPass).map(topicLine);
  const improve = topics.filter(topic => topic.right < bandPass).map(topicLine);
  const correction = questions.map((item, position) => {
    const answer = answers[position];
    return {
      prompt: `${position + 1}. ${item.prompt}`, audio: item.audio,
      given: answer === null ? t.skipped : item.choices[answer],
      expected: item.choices[item.correct], reason: section === 'written' ? item.reason : undefined,
    };
  });

  async function download() {
    setPdfStatus('loading');
    try {
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF();
      let y = 18;
      function write(value: string, bold = false) {
        pdf.setFont('helvetica', bold ? 'bold' : 'normal');
        for (const line of pdf.splitTextToSize(value, 174)) {
          if (y > 280) { pdf.addPage(); y = 18; }
          pdf.text(line, 18, y);
          y += 6;
        }
      }
      write(`Bright · ${t[section]} · ${t.test} ${test}`, true);
      write(`${t.result} · ${score}/${questions.length} · ${t.estimate} — ${band}`, true);
      if (endedEarly) write(t.early);
      write(t.rule);
      write(t.strengths, true);
      (strengths.length ? strengths : [t.none]).forEach(line => write(line));
      write(t.improve, true);
      (improve.length ? improve : [t.none]).forEach(line => write(line));
      for (const item of correction) {
        y += 4;
        write(item.prompt, true);
        if (item.audio) write(`${t.transcript} — ${item.audio}`);
        write(`${t.your} — ${item.given}`);
        write(`${t.correct} — ${item.expected}`);
        if (item.reason) write(item.reason);
      }
      pdf.save(`bright-${language}-${section}-${test}.pdf`);
      setPdfStatus('idle');
    } catch {
      setPdfStatus('error');
    }
  }

  return (
    <div className="bright-practice">
      <button className="secondary" onClick={() => setAnswers(null)}>{t.back}</button>
      <h3>{t.result} · {t[section]} · {t.test} {test}</h3>
      <p><strong>{score}/{questions.length} · {t.estimate} — {band}</strong></p>
      {endedEarly && <p>{t.early}</p>}
      <p>{t.rule}</p>
      <h3>{t.strengths}</h3><ul>{(strengths.length ? strengths : [t.none]).map(line => <li key={line}>{line}</li>)}</ul>
      <h3>{t.improve}</h3><ul>{(improve.length ? improve : [t.none]).map(line => <li key={line}>{line}</li>)}</ul>
      <h3>{t.corrections}</h3>
      <button disabled={pdfStatus === 'loading'} onClick={download}>{t.download}</button>
      {pdfStatus === 'error' && <p role="alert">{t.pdfError}</p>}
      {correction.map(item => (
        <div className="bright-correction" key={item.prompt}>
          <strong>{item.prompt}</strong>
          {item.audio && <p>{t.transcript} — {item.audio}</p>}
          <p>{t.your} — {item.given}</p>
          <p>{t.correct} — {item.expected}</p>
          {item.reason && <p>{item.reason}</p>}
        </div>
      ))}
    </div>
  );
}
