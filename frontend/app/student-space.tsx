const studentCopy = {
  en: {
    name: 'English',
    welcome: (name: string) => `Welcome, ${name}.`,
    title: 'Your English learning space',
    empty: 'Your English lessons and practice activities will appear here.',
    switchLanguage: 'Change language',
    signOut: 'Sign out',
  },
  fr: {
    name: 'Français',
    welcome: (name: string) => `Bienvenue, ${name} !`,
    title: 'Votre espace d’apprentissage du français',
    empty: 'Vos leçons et activités de français apparaîtront ici.',
    switchLanguage: 'Changer de langue',
    signOut: 'Se déconnecter',
  },
};

export { studentCopy };
export type StudentLanguage = keyof typeof studentCopy;

export default function StudentSpace({
  name,
  language,
  onLanguageChange,
}: {
  name: string;
  language: StudentLanguage | null;
  onLanguageChange: (language: StudentLanguage | null) => void;
}) {
  if (!language) {
    return (
      <section className="dashboard panel language-picker" aria-labelledby="language-title">
        <h1 id="language-title">Choose your language</h1>
        <p lang="fr">Choisissez votre langue</p>
        <div className="language-options">
          <button type="button" lang="en" onClick={() => onLanguageChange('en')}>{studentCopy.en.name}</button>
          <button type="button" lang="fr" onClick={() => onLanguageChange('fr')}>{studentCopy.fr.name}</button>
        </div>
      </section>
    );
  }

  const copy = studentCopy[language];
  return (
    <div className="dashboard">
      <h1>{copy.welcome(name)}</h1>
      <section className="panel">
        <h2>{copy.title}</h2>
        <p>{copy.empty}</p>
        <button className="secondary" type="button" onClick={() => onLanguageChange(null)}>
          {copy.switchLanguage}
        </button>
      </section>
    </div>
  );
}
