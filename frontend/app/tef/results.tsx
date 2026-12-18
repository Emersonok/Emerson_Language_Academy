'use client';

import { useState } from 'react';
import { bandSize, bandThreshold, practiceBands, type Comprehension, type TefQuestion } from './questions';

const skills = {
  reading: [
    ['Informations pratiques', 'Repérez les lieux, les horaires et les dates avant de choisir une réponse.'],
    ['Consignes et conditions', 'Soulignez les contraintes, les exceptions et les étapes indiquées dans le texte.'],
    ['Décisions et conséquences', 'Relevez ce qui a motivé la décision, puis distinguez ce qui est prévu et ce qui est déjà fait.'],
    ['Analyse de l’information', 'Séparez les faits rapportés, les explications possibles et les réserves de l’auteur.'],
    ['Argumentation et implicite', 'Repérez le ton, les concessions et l’écart entre l’intention affichée et ses effets.'],
  ],
  listening: [
    ['Informations pratiques', 'Notez les lieux, les heures et les consignes pendant la première écoute.'],
    ['Changements et démarches', 'Repérez les annonces de remplacement ainsi que les documents et délais demandés.'],
    ['Motifs et contraintes', 'Cherchez les marqueurs de cause, de condition et d’exception avant de répondre.'],
    ['Décisions et compromis', 'Distinguez les avantages, les limites et la mesure finalement proposée.'],
    ['Analyse et prise de position', 'Écoutez les réserves et séparez les résultats observés des conclusions possibles.'],
  ],
};

const officialRule = 'Barème des QCM du TEF Canada : une bonne réponse rapporte 1 point. Une réponse incorrecte ou absente rapporte 0 point.';
const practiceRule = `Le repère CECRL de l’académie exige au moins ${bandThreshold} bonnes réponses sur ${bandSize} par palier consécutif, de A1 à C1. Le score officiel sur 699 et l’équivalence NCLC sont établis à partir d’un test officiel calibré.`;
const provider = 'https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/presentation/';

type Props = {
  answers: Record<number, number>;
  back: () => void;
  expired: boolean;
  heading: string;
  questions: TefQuestion[];
  section: Comprehension;
  version: number;
};

export default function TefResults({ answers, back, expired, heading, questions, section, version }: Props) {
  const [pdfStatus, setPdfStatus] = useState<'ready' | 'working' | 'error'>('ready');
  const corrections = questions.map((question, index) => {
    const position = answers[index];
    return {
      ...question,
      number: index + 1,
      label: `${index + 1}. ${question.prompt}`,
      selected: question.choices[position] ?? 'Sans réponse',
      expected: question.choices[question.correct],
      status: position === undefined ? 'blank' : position === question.correct ? 'correct' : 'wrong',
    };
  });
  const correct = corrections.filter(item => item.status === 'correct').length;
  const blank = corrections.filter(item => item.status === 'blank').length;
  const topics = practiceBands.map((band, index) => {
    const items = corrections.filter(item => item.band === band);
    const [title, advice] = skills[section][index];
    return {
      band, title, advice, total: items.length,
      score: items.filter(item => item.status === 'correct').length,
      answered: items.some(item => item.status !== 'blank'),
    };
  });
  const firstMiss = topics.findIndex(topic => topic.score < bandThreshold);
  const passed = firstMiss === -1 ? topics.at(-1) : topics[firstMiss - 1];
  const estimate = passed?.band ?? 'Seuil A1 non atteint';
  const strengths = topics.filter(topic => topic.score >= bandThreshold);
  const improve = topics.filter(topic => topic.answered && topic.score < bandThreshold);
  const unassessed = topics.filter(topic => !topic.answered);
  const summary = `${correct} / ${questions.length} points · ${questions.length - correct - blank} erreurs · ${blank} sans réponse`;
  const sourceLabel = section === 'listening' ? 'Transcription' : 'Document';
  const showSource = (item: typeof corrections[number]) => item.number === 1 || item.group !== corrections[item.number - 2].group;
  const topicLabel = (topic: typeof topics[number]) => `${topic.title} (${topic.score}/${topic.total})`;

  async function download() {
    setPdfStatus('working');
    try {
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF();
      let y = 18;
      function write(value: string, bold = false) {
        pdf.setFont('helvetica', bold ? 'bold' : 'normal');
        for (const line of pdf.splitTextToSize(value, 174)) {
          if (y > 280) {
            pdf.addPage();
            y = 18;
          }
          pdf.text(line, 18, y);
          y += 6;
        }
      }
      write(`TEF Canada · ${heading}`, true);
      if (expired) write('Temps écoulé.');
      write(summary);
      write(`Niveau CECRL estimé · ${estimate}`, true);
      write(officialRule);
      write(practiceRule);
      write('Points forts', true);
      (strengths.length ? strengths.map(topicLabel) : ['Aucun point fort confirmé.']).forEach(line => write(line));
      write('Compétences à travailler', true);
      (improve.length ? improve.map(topic => `${topicLabel(topic)}. ${topic.advice}`) : ['Aucune compétence ayant reçu une réponse à retravailler.']).forEach(line => write(line));
      if (unassessed.length) write(`Compétences non évaluées : ${unassessed.map(topic => topic.title).join(', ')}.`);
      for (const item of corrections) {
        y += 4;
        if (showSource(item)) write(`${sourceLabel} ${item.group + 1} : ${item.source}`);
        write(item.label, true);
        write(`Votre réponse : ${item.selected}`);
        write(`Bonne réponse : ${item.expected}`);
      }
      pdf.save(`tef-canada-${section === 'listening' ? 'oral' : 'ecrit'}-${version + 1}.pdf`);
      setPdfStatus('ready');
    } catch {
      setPdfStatus('error');
    }
  }

  return (
    <div lang="fr" className="tef">
      <button className="secondary" onClick={back}>Épreuves du TEF Canada</button>
      <h3>Résultats · {heading}</h3>
      {expired && <p role="status">Temps écoulé.</p>}
      <p><strong>{summary}</strong></p>
      <p><strong>Niveau CECRL estimé · {estimate}</strong></p>
      <p>{officialRule} {practiceRule} <a className="tef-source" href={provider} target="_blank" rel="noreferrer">Barème du TEF Canada</a></p>
      <h4>Points forts</h4>
      {strengths.length ? <ul>{strengths.map(topic => <li key={topic.band}>{topicLabel(topic)}</li>)}</ul> : <p>Aucun point fort confirmé.</p>}
      <h4>Compétences à travailler</h4>
      {improve.length ? <ul>{improve.map(topic => <li key={topic.band}><strong>{topicLabel(topic)}.</strong> {topic.advice}</li>)}</ul> : <p>Aucune compétence ayant reçu une réponse à retravailler.</p>}
      {unassessed.length > 0 && <p>Compétences non évaluées : {unassessed.map(topic => topic.title).join(', ')}.</p>}
      <h4>Correction</h4>
      <button disabled={pdfStatus === 'working'} onClick={download}>Télécharger la correction en PDF</button>
      {pdfStatus === 'error' && <p role="alert">Le PDF n’a pas pu être téléchargé. Veuillez réessayer.</p>}
      {corrections.map(item => (
        <article className="tef-correction" key={item.number}>
          {showSource(item) && (
            <details><summary>{sourceLabel} {item.group + 1}</summary><p>{item.source}</p></details>
          )}
          <p><strong>{item.label}</strong></p>
          <p>Votre réponse : {item.selected}</p>
          <p>Bonne réponse : {item.expected}</p>
        </article>
      ))}
    </div>
  );
}
