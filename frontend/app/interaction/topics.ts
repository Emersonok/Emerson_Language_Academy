export type Topic = {
  title: { en: string; fr: string };
  questions: { en: string; fr: string }[];
  role?: 'job' | 'tv';
};

function topic(en: string, fr: string, pairs: string, role?: Topic['role']): Topic {
  return {
    title: { en, fr },
    questions: pairs.trim().split('\n').map(line => {
      const [english, french] = line.split(' | ');
      return { en: english, fr: french };
    }),
    role,
  };
}

export const topics = [
  topic('General conversation', 'Conversation générale', `
What makes a day go well for you? | Qu’est-ce qui fait qu’une journée se passe bien pour vous ?
What is a useful thing you learned recently? | Quelle chose utile avez-vous apprise récemment ?
What would you do with an unexpected free hour? | Que feriez-vous si vous aviez soudain une heure de libre ?
What qualities do you appreciate in a friend? | Quelles qualités appréciez-vous chez un ami ou une amie ?
What’s a small kindness that can make a difference? | Quel petit geste peut faire une grande différence ?
Which part of the day do you like best, and why? | Quel moment de la journée préférez-vous et pourquoi ?
How would you help someone feel welcome in a new group? | Comment aideriez-vous une personne à se sentir accueillie dans un nouveau groupe ?
What do you like to do when the weather changes your plans? | Qu’aimez-vous faire quand la météo vous oblige à changer vos projets ?
How do you decide whether to try something unfamiliar? | Comment décidez-vous si vous allez essayer quelque chose de nouveau ?
What is a good way to start a conversation with someone new? | Comment engager une conversation avec une personne qu’on vient de rencontrer ?
How would you describe a place where you feel comfortable? | Comment décririez-vous un endroit où vous vous sentez à l’aise ?
How can people share a space without getting in each other’s way? | Comment partager un espace sans se gêner ?
What makes an explanation easy to follow? | Qu’est-ce qui rend une explication facile à suivre ?
When is it useful to ask for a second opinion? | Dans quelles situations est-il utile de demander un deuxième avis ?
What could make waiting in a queue more pleasant? | Qu’est-ce qui pourrait rendre l’attente dans une file plus agréable ?
What is something you’d enjoy teaching someone else? | Qu’aimeriez-vous apprendre à quelqu’un d’autre ?
Which everyday object would be hardest to do without? | De quel objet du quotidien auriez-vous le plus de mal à vous passer ?
What would you put in a time capsule to show how people live today? | Que mettriez-vous dans une capsule temporelle pour montrer comment on vit aujourd’hui ?
How do you make a decision when both choices seem good? | Comment prenez-vous une décision lorsque les deux choix vous paraissent bons ?
What helps people understand each other during a disagreement? | Qu’est-ce qui aide les gens à se comprendre lorsqu’ils ne sont pas d’accord ?
What kind of public space would you add to a neighbourhood? | Quel type d’espace public ajouteriez-vous dans un quartier ?
What makes a good apology? | Qu’est-ce qui rend des excuses convaincantes ?
How could two people share a task fairly? | Comment deux personnes pourraient-elles se répartir une tâche de façon équitable ?
What’s a good way to remember something important? | Quelle méthode permet de bien se souvenir d’une chose importante ?
What matters to you when choosing a gift? | Qu’est-ce qui compte pour vous quand vous choisissez un cadeau ?
How might you cheer someone up after a difficult day? | Comment remonteriez-vous le moral de quelqu’un après une journée difficile ?
When is changing your mind a good thing? | Dans quelles situations changer d’avis est-il une bonne chose ?
What would you like people to do more often in public places? | Qu’aimeriez-vous que les gens fassent plus souvent dans les lieux publics ?
What question could two strangers enjoy answering together? | À quelle question deux inconnus prendraient-ils plaisir à répondre ensemble ?
What small change could improve your week? | Quel petit changement pourrait améliorer votre semaine ?
`),
  topic('Job interviews', 'Entretiens d’embauche', `
How would you introduce yourself in one minute? | Comment vous présenteriez-vous en une minute ?
What interests you about this role? | Qu’est-ce qui vous intéresse dans ce poste ?
Which of your skills would be most useful here? | Laquelle de vos compétences serait la plus utile ici ?
What would you like to learn in this position? | Qu’aimeriez-vous apprendre dans ce poste ?
Can you describe a project or task you’re proud of? | Pouvez-vous décrire un projet ou une tâche dont vous êtes fier ou fière ?
How do you organise your work when several tasks are urgent? | Comment organisez-vous votre travail lorsque plusieurs tâches sont urgentes ?
Tell me about a time you had to learn something quickly. How did you do it? | Pouvez-vous raconter une situation où vous avez dû apprendre vite ? Comment avez-vous fait ?
How would you approach an assignment with unclear instructions? | Comment aborderiez-vous une mission dont les consignes manquent de clarté ?
How have you helped a team reach a goal? | Comment avez-vous aidé une équipe à atteindre un objectif ?
What do you do when someone gives you feedback? | Comment réagissez-vous quand quelqu’un vous donne un retour sur votre travail ?
How would you explain a delay to a colleague who depends on your work? | Comment expliqueriez-vous un retard à un collègue qui dépend de votre travail ?
Can you give an example of a problem you solved with limited resources? | Pouvez-vous donner un exemple de problème que vous avez résolu avec peu de moyens ?
How do you check that your work is accurate? | Comment vérifiez-vous l’exactitude de votre travail ?
When would you ask for help instead of working alone? | Quand demanderiez-vous de l’aide plutôt que de continuer seul ou seule ?
How would you handle a disagreement about how to complete a task? | Comment géreriez-vous un désaccord sur la manière d’accomplir une tâche ?
How have you adapted when a plan changed unexpectedly? | Comment vous êtes-vous adapté ou adaptée à un changement de plan imprévu ?
What kind of working environment helps you do your best work? | Quel environnement vous aide à donner le meilleur de vous-même ?
What do you consider your strongest communication skill? | Quelle est, selon vous, votre principale qualité en communication ?
How would you welcome a new colleague on their first day? | Comment accueilleriez-vous un nouveau collègue le jour de son arrivée ?
What’s a mistake that taught you something useful? | Quelle erreur vous a appris quelque chose d’utile ?
What would you do if you were given a tool you had never used? | Que feriez-vous si l’on vous confiait un outil que vous n’avez jamais utilisé ?
How do you explain a complicated idea to someone unfamiliar with it? | Comment expliquez-vous une idée complexe à quelqu’un qui la découvre ?
How would you respond if a customer was unhappy with a decision? | Comment réagiriez-vous si un client était mécontent d’une décision ?
Which experience outside work has prepared you for this role? | Quelle expérience en dehors du travail vous a préparé ou préparée à ce poste ?
How would you build trust with a team you’ve just joined? | Comment gagneriez-vous la confiance d’une équipe que vous venez de rejoindre ?
What would you aim to accomplish in your first month? | Quel objectif vous fixeriez-vous pour votre premier mois ?
How do you decide what to do first when priorities compete? | Comment décidez-vous par quoi commencer quand plusieurs priorités s’opposent ?
What kind of feedback would help you improve in this role? | Quel type de retour vous aiderait à progresser dans ce poste ?
Why should we choose you for this role? | Pourquoi devrions-nous vous choisir pour ce poste ?
What questions would you like to ask us? | Quelles questions aimeriez-vous nous poser ?
`, 'job'),
  topic('Personal interests', 'Centres d’intérêt', `
What do you enjoy doing when you have time to yourself? | Qu’aimez-vous faire quand vous avez du temps pour vous ?
What activity makes you lose track of time? | Quelle activité vous fait oublier l’heure ?
What hobby would you like to try if someone showed you how? | Quel loisir aimeriez-vous essayer si quelqu’un vous montrait comment faire ?
How did you become interested in something you enjoy today? | Comment avez-vous découvert une activité qui vous plaît aujourd’hui ?
What is an interest you could share without spending much money? | Quel centre d’intérêt pourriez-vous partager sans beaucoup dépenser ?
Which hobby could you explain to someone in three simple steps? | Quel loisir pourriez-vous expliquer à quelqu’un en trois étapes simples ?
What kind of music do you choose when you need to concentrate? | Quel genre de musique choisissez-vous quand vous avez besoin de vous concentrer ?
What would you make if you had a whole afternoon and some basic materials? | Que fabriqueriez-vous avec un après-midi de libre et quelques matériaux simples ?
What makes you curious enough to learn more about a subject? | Qu’est-ce qui vous donne envie d’en apprendre davantage sur un sujet ?
How do you make time for the activities you enjoy? | Comment trouvez-vous du temps pour les activités qui vous plaisent ?
What’s an activity you prefer to do with others? | Quelle activité préférez-vous pratiquer à plusieurs ?
Which hobby can be just as enjoyable on your own? | Quel loisir peut être tout aussi agréable en solo ?
What would you collect if space and cost weren’t a problem? | Que collectionneriez-vous si vous aviez assez de place et de moyens ?
What could a beginner do to enjoy your favourite activity? | Que conseilleriez-vous à quelqu’un qui débute dans votre activité préférée ?
What kind of event would you like to attend just out of curiosity? | À quel type d’événement aimeriez-vous assister par simple curiosité ?
Which hobby would be easiest to take with you while travelling? | Quel loisir serait le plus facile à pratiquer en voyage ?
What kind of subject do you like to look up in your spare time? | Sur quel genre de sujet aimez-vous vous renseigner pendant votre temps libre ?
What is an activity you’ve enjoyed more than you expected? | Quelle activité vous a plu davantage que vous ne le pensiez ?
What would you put on the programme for a community hobby fair? | Que proposeriez-vous au programme d’un salon des loisirs de quartier ?
If you could join a club for a month, what would it be? | Si vous pouviez rejoindre un club pendant un mois, lequel choisiriez-vous ?
How can a hobby help someone make new friends? | Comment un loisir peut-il aider une personne à se faire de nouveaux amis ?
When does practising a hobby feel rewarding even without visible progress? | Quand la pratique d’un loisir est-elle gratifiante, même sans progrès visible ?
What did you enjoy doing as a child that you might try again? | Quelle activité aimiez-vous dans votre enfance et pourriez-vous reprendre ?
What’s an interesting way to spend time outdoors? | Quelle activité intéressante peut-on pratiquer en plein air ?
Which instrument would you like to be able to play, and why? | De quel instrument aimeriez-vous savoir jouer et pourquoi ?
What would be a fun theme for a photo challenge? | Quel thème serait amusant pour un défi photo ?
What is one interest that has changed as you’ve grown older? | Quel centre d’intérêt a évolué avec l’âge ?
What makes an activity worth continuing when it gets difficult? | Qu’est-ce qui vous donne envie de poursuivre une activité quand elle devient difficile ?
What could you do for ten minutes a day to explore a new interest? | Que pourriez-vous faire dix minutes par jour pour découvrir un nouveau loisir ?
What question would you ask someone who shares one of your interests? | Quelle question poseriez-vous à une personne qui partage l’un de vos centres d’intérêt ?
`),
  topic('Education and learning', 'Éducation et apprentissage', `
What helps you remember something you’ve just learned? | Qu’est-ce qui vous aide à retenir ce que vous venez d’apprendre ?
Which subject would you like to study for fun? | Quelle matière aimeriez-vous étudier pour le plaisir ?
What makes a lesson interesting? | Qu’est-ce qui rend un cours intéressant ?
What is a skill that everyone should have a chance to learn? | Quelle compétence tout le monde devrait-il avoir la possibilité d’acquérir ?
When do you prefer to study with a partner? | Quand préférez-vous étudier avec une autre personne ?
What can a learner do when a teacher’s explanation is unclear? | Que peut faire un élève quand l’explication du professeur manque de clarté ?
How would you prepare for a short presentation? | Comment vous prépareriez-vous à faire un court exposé ?
What makes a good question in class? | Qu’est-ce qui fait qu’une question est pertinente en classe ?
What did you learn outside a classroom that you still use today? | Qu’avez-vous appris en dehors de la classe qui vous sert encore aujourd’hui ?
What helps you get back on track after missing a lesson? | Qu’est-ce qui vous aide à rattraper un cours manqué ?
What can people learn from making mistakes in a new language? | Que peut-on apprendre de ses erreurs dans une nouvelle langue ?
How might someone practise speaking without a class? | Comment peut-on s’entraîner à parler sans suivre de cours ?
When are examples better than a long explanation? | Dans quelles situations les exemples sont-ils plus utiles qu’une longue explication ?
What would make a study group work well? | Qu’est-ce qui permet à un groupe de révision de bien fonctionner ?
How do you decide which notes to keep? | Comment choisissez-vous les notes à conserver ?
What would you put in a free evening course for adults? | Que proposeriez-vous dans un cours du soir gratuit pour adultes ?
What would you change about the way students are assessed? | Que changeriez-vous dans la façon d’évaluer les élèves ?
How could a classroom make it easier for shy learners to take part? | Comment rendre la participation plus facile pour les élèves timides ?
What makes a useful piece of feedback? | Qu’est-ce qui rend un commentaire utile pour progresser ?
What can an online lesson offer that a classroom lesson might not? | Qu’est-ce qu’un cours en ligne peut apporter de différent d’un cours en salle ?
Which parts of a lesson benefit most from being in the same room? | Quelles parties d’un cours gagnent le plus à se dérouler en présentiel ?
What could a younger student teach an older one? | Que pourrait apprendre un élève plus jeune à un élève plus âgé ?
How do you tell whether you understand something well enough to teach it? | Comment savez-vous si vous comprenez assez bien un sujet pour l’enseigner ?
How would you divide a week of preparation before a test? | Comment répartiriez-vous une semaine de révision avant un contrôle ?
What could schools teach about solving problems together? | Que pourraient enseigner les écoles sur la résolution de problèmes en groupe ?
What’s one thing you would include in a class on everyday life? | Quel sujet aborderiez-vous dans un cours sur la vie quotidienne ?
When can taking a break help you learn? | Quand une pause peut-elle vous aider à mieux apprendre ?
What would you like to be able to do a year from now? | Qu’aimeriez-vous savoir faire dans un an ?
What is a fair way to give credit in a group project? | Comment reconnaître équitablement la contribution de chacun à un projet collectif ?
What would you say to someone who feels too old to learn a new skill? | Que diriez-vous à quelqu’un qui se croit trop âgé pour acquérir une nouvelle compétence ?
`),
  topic('Sports and staying active', 'Sport et activité physique', `
What kind of movement do you enjoy or find relaxing? | Quel type d’activité physique vous plaît ou vous détend ?
What sport would you like someone to explain to you? | Quel sport aimeriez-vous que quelqu’un vous explique ?
What makes a game enjoyable to play with friends? | Qu’est-ce qui rend un jeu agréable entre amis ?
Which is more appealing to you: a team sport or an individual activity? Why? | Qu’est-ce qui vous attire le plus : un sport collectif ou une activité individuelle ? Pourquoi ?
What makes someone a good teammate? | Qu’est-ce qui fait de quelqu’un un bon coéquipier ou une bonne coéquipière ?
How would you explain the importance of fair play to a beginner? | Comment expliqueriez-vous l’importance du fair-play à une personne qui débute ?
How could a town make it easier for everyone to be active? | Comment une ville pourrait-elle faciliter l’accès de tous à l’activité physique ?
What free or low-cost activities could people do together? | Quelles activités gratuites ou peu coûteuses pourrait-on faire ensemble ?
What sport do you find interesting to watch, even if you don’t play it? | Quel sport trouvez-vous intéressant à regarder, même si vous ne le pratiquez pas ?
How can a spectator support a team respectfully? | Comment un spectateur peut-il soutenir une équipe avec respect ?
What is more memorable to you: a close match or a surprising performance? | Qu’est-ce qui vous marque le plus : un match serré ou une performance inattendue ?
What would make a sports event welcoming for newcomers? | Qu’est-ce qui rendrait un événement sportif accueillant pour les nouveaux venus ?
How could a group adapt a game for players with different abilities? | Comment adapter un jeu à des personnes aux capacités différentes ?
What helps an athlete keep going after a setback? | Qu’est-ce qui aide un athlète à persévérer après un revers ?
What could schools do to make physical education more enjoyable? | Que pourraient faire les écoles pour rendre l’éducation physique plus agréable ?
What is a healthy way to react to losing a game? | Quelle est une bonne façon de réagir quand on perd un match ?
How can a coach motivate someone without putting too much pressure on them? | Comment un entraîneur peut-il motiver quelqu’un sans lui mettre trop de pression ?
When is it better to change the rules so more people can join? | Dans quelles situations vaut-il mieux adapter les règles pour que plus de personnes puissent participer ?
Which matters more for a beginner: speed, technique, or consistency? | Qu’est-ce qui compte le plus quand on débute : la vitesse, la technique ou la régularité ?
What equipment would you lend out at a public sports centre? | Quel matériel proposeriez-vous en prêt dans un centre sportif municipal ?
How could a team improve without adding more hours of practice? | Comment une équipe pourrait-elle progresser sans augmenter le nombre d’heures d’entraînement ?
What should a captain pay attention to during a game? | À quoi le capitaine d’une équipe devrait-il être attentif pendant un match ?
What kinds of skills can sports teach that are useful outside sports? | Quelles compétences acquises dans le sport sont utiles ailleurs ?
What would a good commentary on an unfamiliar sport explain first? | Que devrait expliquer en premier un commentateur qui présente un sport peu connu ?
When does competition help people improve? | Quand la compétition aide-t-elle les gens à progresser ?
How might sport bring together people who speak different languages? | Comment le sport peut-il rapprocher des personnes qui parlent des langues différentes ?
What could make a walking group enjoyable for people of different ages? | Comment rendre un groupe de marche agréable pour des personnes de tous âges ?
If you were designing a new outdoor game, what would its main rule be? | Si vous inventiez un jeu de plein air, quelle serait sa règle principale ?
How can a team celebrate a win while respecting the other side? | Comment célébrer une victoire tout en respectant l’équipe adverse ?
What small activity could fit into a busy day? | Quelle petite activité physique pourrait trouver sa place dans une journée chargée ?
`),
  topic('Movies and TV shows', 'Cinéma et séries', `
What kind of story do you enjoy watching? | Quel genre d’histoire aimez-vous regarder à l’écran ?
What makes you want to see a film after watching its trailer? | Qu’est-ce qui vous donne envie de voir un film après sa bande-annonce ?
How do you choose something to watch with other people? | Comment choisissez-vous un programme à regarder à plusieurs ?
Which character from a film or series would you like to meet? | Quel personnage de film ou de série aimeriez-vous rencontrer ?
What makes a character feel believable? | Qu’est-ce qui rend un personnage crédible ?
What can a soundtrack add to a scene? | Qu’est-ce qu’une bande originale peut apporter à une scène ?
What is memorable about a film you watched recently? | Qu’avez-vous retenu d’un film que vous avez vu récemment ?
What is one story you would like to see adapted for the screen? | Quelle histoire aimeriez-vous voir adaptée à l’écran ?
What do subtitles help viewers notice? | Qu’est-ce que les sous-titres aident les spectateurs à remarquer ?
When do you prefer dubbed dialogue? | Quand préférez-vous regarder une version doublée ?
How would you describe a film to a friend without giving away the ending? | Comment décririez-vous un film à un ami sans révéler la fin ?
What is your idea of a satisfying ending? | Qu’est-ce qu’une fin satisfaisante pour vous ?
What makes a comedy funny across different cultures? | Qu’est-ce qui peut rendre une comédie drôle dans différentes cultures ?
What kinds of stories work well in a short film? | Quels types d’histoires se prêtent bien à un court métrage ?
When does a series benefit from having several seasons? | Quand une série gagne-t-elle à s’étendre sur plusieurs saisons ?
What could make a documentary engaging for someone new to its subject? | Qu’est-ce qui rendrait un documentaire captivant pour une personne qui découvre le sujet ?
How does the setting affect the mood of a film? | Comment le décor influence-t-il l’ambiance d’un film ?
What could keep viewers interested in a story without dialogue? | Qu’est-ce qui pourrait retenir l’attention des spectateurs dans une histoire sans dialogue ?
Which scene would you show someone to explain the style of a film you like? | Quelle scène montreriez-vous pour illustrer le style d’un film que vous aimez ?
How would you convince a friend to try a genre they rarely watch? | Comment donneriez-vous envie à un ami de découvrir un genre qu’il regarde rarement ?
What do you enjoy about seeing a film in a cinema? | Qu’appréciez-vous quand vous voyez un film au cinéma ?
Why might a viewer prefer watching at home? | Pourquoi un spectateur pourrait-il préférer regarder un film chez lui ?
What makes some old films worth revisiting? | Qu’est-ce qui donne envie de revoir certains films anciens ?
How can a film challenge the way people see an everyday problem? | Comment un film peut-il remettre en question le regard porté sur un problème du quotidien ?
What does a good review tell you about a film? | Que vous apprend une bonne critique de film ?
What happens when the most interesting character isn’t the main character? | Que se passe-t-il quand le personnage le plus intéressant n’est pas le personnage principal ?
If you were directing a scene set in a crowded station, how would you open it? | Si vous deviez réaliser une scène dans une gare bondée, comment la commenceriez-vous ?
What kind of story could be made using only a phone camera? | Quel genre d’histoire pourrait-on filmer avec un simple téléphone ?
What show would you recommend to a language learner, and why? | Quelle émission ou série recommanderiez-vous à une personne qui apprend une langue et pourquoi ?
What question would you ask someone who worked on your favourite film? | Quelle question poseriez-vous à une personne qui a travaillé sur votre film préféré ?
`),
  topic('TV interview simulation', 'Simulation d’interview télévisée', `
How would you introduce yourself to viewers who are meeting you for the first time? | Comment vous présenteriez-vous aux téléspectateurs qui vous découvrent ?
What brought you here today? | Qu’est-ce qui vous amène sur ce plateau aujourd’hui ?
How would you describe your project in one sentence? | Comment décririez-vous votre projet en une phrase ?
Where did your idea come from? | D’où vous est venue cette idée ?
What was the first step you took? | Quelle a été votre première démarche ?
How did you know you wanted to keep going? | Comment avez-vous su que vous vouliez continuer ?
Can you take us back to an unexpected turning point? | Pouvez-vous revenir sur un tournant inattendu ?
Who or what influenced the way you approached this project? | Qui ou qu’est-ce qui a influencé votre façon d’aborder ce projet ?
What surprised you about the people you met along the way? | Qu’est-ce qui vous a surpris chez les personnes rencontrées en cours de route ?
What was the hardest part to explain to others? | Quel aspect a été le plus difficile à expliquer aux autres ?
What did you try that didn’t work out as expected? | Qu’avez-vous essayé qui n’a pas donné le résultat espéré ?
How did you respond when your original plan had to change? | Comment avez-vous réagi quand il a fallu revoir le plan initial ?
What did your early attempts look like compared with your work today? | À quoi ressemblaient vos premiers essais, comparés à votre travail actuel ?
What would someone see if they spent a day working alongside you? | Que verrait une personne qui passerait une journée de travail à vos côtés ?
What part of your work gets overlooked? | Quelle partie de votre travail passe souvent inaperçue ?
What are people usually curious to ask you? | Qu’est-ce que les gens ont généralement envie de vous demander ?
How would you explain this subject to someone hearing about it for the first time? | Comment expliqueriez-vous ce sujet à une personne qui n’en a jamais entendu parler ?
What do your supporters see in the project? | Qu’est-ce que les personnes qui vous soutiennent apprécient dans le projet ?
What concerns have people raised, and how have you answered them? | Quelles inquiétudes les gens ont-ils exprimées et que leur avez-vous répondu ?
What trade-off did you have to make? | Sur quoi avez-vous dû faire un compromis ?
Can you share a moment when a small detail changed the result? | Pouvez-vous raconter un moment où un petit détail a changé le résultat ?
What have you learned about working with others? | Qu’avez-vous appris sur le travail avec les autres ?
What are you most proud of so far? | De quoi êtes-vous le plus fier ou fière jusqu’à présent ?
How has your view of the subject changed? | Comment votre regard sur le sujet a-t-il évolué ?
What advice would you offer a viewer who wants to try this? | Quel conseil donneriez-vous à un téléspectateur qui souhaite se lancer ?
What would you do differently if you were starting again? | Que feriez-vous différemment si vous deviez recommencer ?
What are you hoping to do next? | Qu’aimeriez-vous faire ensuite ?
What would make you consider this project a success in five years? | Dans cinq ans, à quoi reconnaîtrez-vous que ce projet est une réussite ?
What idea would you like viewers to remember after the show? | Quelle idée aimeriez-vous que les téléspectateurs retiennent après l’émission ?
What question would you like me to have asked you? | Quelle question auriez-vous aimé que je vous pose ?
`, 'tv'),
  topic('Travel and places', 'Voyages et lieux', `
Where would you spend a free afternoon in your town? | Où passeriez-vous un après-midi de libre dans votre ville ?
What makes a place memorable? | Qu’est-ce qui rend un lieu inoubliable ?
What would you show a first-time visitor to your area? | Que montreriez-vous à une personne qui découvre votre région ?
What kind of place would you like to visit someday? | Quel genre d’endroit aimeriez-vous visiter un jour ?
How would you describe a favourite view? | Comment décririez-vous un paysage que vous aimez ?
What helps you find your way in an unfamiliar place? | Qu’est-ce qui vous aide à vous orienter dans un lieu inconnu ?
What would you ask a local person for help with? | Pour quoi demanderiez-vous l’aide d’une personne du coin ?
What would you pack for a short trip? | Que prendriez-vous pour un court voyage ?
How would you plan a fun day with a small budget? | Comment organiseriez-vous une journée agréable avec un petit budget ?
What is fun about exploring a place close to home? | Qu’y a-t-il d’agréable à explorer un endroit près de chez soi ?
What kinds of places would you visit on a rainy day? | Quels lieux visiteriez-vous un jour de pluie ?
Which would you pick for a weekend away: the coast, the countryside, or a city? Why? | Que choisiriez-vous pour un week-end : la mer, la campagne ou la ville ? Pourquoi ?
How do you decide how much of a trip to plan in advance? | Comment décidez-vous ce qu’il faut organiser à l’avance pour un voyage ?
What does travelling by train allow you to do? | Qu’est-ce qu’un voyage en train vous permet de faire ?
What makes a walking tour interesting? | Qu’est-ce qui rend une visite à pied intéressante ?
How would you handle arriving somewhere and finding it closed? | Que feriez-vous en arrivant devant un lieu que vous découvrez fermé ?
What can a market tell you about a place? | Qu’est-ce qu’un marché peut vous apprendre sur un lieu ?
What is a respectful way to visit a place with unfamiliar customs? | Comment visiter avec respect un lieu dont on ne connaît pas les usages ?
What kind of souvenir would help you remember a place? | Quel type de souvenir vous aiderait à vous rappeler un endroit ?
How would you choose accommodation if you were travelling with friends? | Comment choisiriez-vous un hébergement pour un voyage entre amis ?
What should a city map include for first-time visitors? | Que devrait indiquer un plan de ville destiné aux personnes qui la découvrent ?
How could a tourist site be made easier to visit for people with limited mobility? | Comment rendre un site touristique plus accessible aux personnes à mobilité réduite ?
What can you discover by taking a different route to a familiar place? | Que peut-on découvrir en prenant un autre chemin pour aller dans un lieu familier ?
How would you recommend a walk to someone who only has an hour? | Quelle promenade proposeriez-vous à quelqu’un qui n’a qu’une heure ?
What do you look for when choosing a place to eat while travelling? | Que recherchez-vous pour choisir où manger en voyage ?
Why might someone prefer to travel slowly? | Pourquoi pourrait-on préférer voyager lentement ?
How could visitors benefit a neighbourhood while spending time there? | Comment les visiteurs peuvent-ils contribuer à la vie d’un quartier pendant leur séjour ?
What sounds or smells remind you of a particular place? | Quels sons ou quelles odeurs vous rappellent un endroit précis ?
What would make a place somewhere you’d like to revisit? | Qu’est-ce qui vous donnerait envie de retourner quelque part ?
What question would you ask someone about where they grew up? | Quelle question poseriez-vous à quelqu’un au sujet de l’endroit où il a grandi ?
`),
  topic('Food and everyday choices', 'Alimentation et choix du quotidien', `
What is a meal you enjoy making or eating? | Quel plat aimez-vous préparer ou manger ?
What makes a meal feel special? | Qu’est-ce qui fait qu’un repas devient spécial ?
How would you explain a simple recipe to a beginner? | Comment expliqueriez-vous une recette simple à une personne qui débute ?
What would you cook for guests if you had little time? | Que cuisineriez-vous pour des invités si vous aviez peu de temps ?
How do you choose what to eat when you’re busy? | Comment décidez-vous quoi manger quand vous êtes très occupé ou occupée ?
Which food did you learn to appreciate over time? | Quel aliment avez-vous appris à apprécier avec le temps ?
What makes an ingredient useful to keep at home? | Qu’est-ce qui fait qu’un ingrédient est pratique à garder chez soi ?
What makes a good breakfast for a long day? | Quel petit-déjeuner conviendrait pour une longue journée ?
What is an easy way to add variety to the meals you know? | Comment varier facilement les repas que l’on sait déjà préparer ?
Which dish would you like someone to teach you how to make? | Quel plat aimeriez-vous apprendre à préparer avec quelqu’un ?
How can a host make sure everyone at the table has something they can eat? | Comment s’assurer que chaque personne à table puisse manger quelque chose ?
What could you bring to a shared lunch without needing a kitchen? | Que pourriez-vous apporter à un déjeuner partagé sans avoir besoin de cuisiner ?
What are the advantages of shopping with a list? | Quels avantages y a-t-il à faire ses courses avec une liste ?
What might you do with leftovers from dinner? | Que pourriez-vous faire avec les restes du dîner ?
How can people reduce food waste at home? | Comment réduire le gaspillage alimentaire à la maison ?
What makes a café a pleasant place to spend time? | Qu’est-ce qui rend un café agréable pour y passer du temps ?
What would you order if you wanted to try something new? | Que commanderiez-vous pour essayer quelque chose de nouveau ?
What food from your area would you describe to a visitor? | Quel aliment ou plat de votre région présenteriez-vous à un visiteur ?
How do seasons affect what people eat where you live? | Comment les saisons influencent-elles ce que les gens mangent là où vous vivez ?
What could someone do to start cooking more at home? | Comment quelqu’un pourrait-il commencer à cuisiner plus souvent à la maison ?
What would you change about the menu at a school cafeteria? | Que changeriez-vous au menu d’une cantine scolaire ?
How would you choose a menu for a community event? | Comment choisiriez-vous un menu pour un événement de quartier ?
How can cooking together help people get to know one another? | Comment cuisiner ensemble peut-il aider des personnes à faire connaissance ?
What can an old family recipe tell you about the past? | Que peut révéler une ancienne recette de famille sur le passé ?
What does good service look like when you go out to eat? | À quoi reconnaissez-vous un bon service au restaurant ?
What makes eating with others different from eating alone? | En quoi manger à plusieurs est-il différent de manger seul ?
If you could open a small food stall, what would you offer? | Si vous pouviez ouvrir un petit stand de restauration, que proposeriez-vous ?
What would you serve at a picnic that was easy to share? | Que serviriez-vous à un pique-nique pour que chacun puisse se servir facilement ?
How might local businesses make meals more affordable? | Comment les commerces de proximité pourraient-ils proposer des repas plus abordables ?
What would you ask someone to learn about a dish they enjoy? | Que demanderiez-vous à quelqu’un pour en savoir plus sur un plat qu’il apprécie ?
`),
  topic('Technology and communication', 'Technologie et communication', `
Which tool helps you most with an everyday task? | Quel outil vous aide le plus dans une tâche du quotidien ?
When is a phone call better than a text message? | Quand vaut-il mieux appeler qu’envoyer un message ?
How does technology help people stay in touch across distances? | Comment la technologie aide-t-elle les gens à garder le contact à distance ?
What is one task you prefer to do without a device? | Quelle tâche préférez-vous accomplir sans appareil numérique ?
What makes an app easy to learn? | Qu’est-ce qui rend une application facile à prendre en main ?
How would you help someone use a tool they find confusing? | Comment aideriez-vous quelqu’un à utiliser un outil qu’il trouve compliqué ?
What is one useful habit for looking after a device? | Quelle habitude permet de prendre soin d’un appareil ?
What makes a group chat helpful? | Qu’est-ce qui rend une discussion de groupe utile ?
How can people make their messages easier to understand? | Comment rendre ses messages plus faciles à comprendre ?
When might a voice message be the best option? | Quand un message vocal pourrait-il être la meilleure solution ?
What helps you decide whether to trust information you find online? | Qu’est-ce qui vous aide à décider si une information trouvée en ligne est fiable ?
How would you explain a new app to someone without using technical words? | Comment présenteriez-vous une nouvelle application sans utiliser de termes techniques ?
Which tool would you redesign to make it easier for more people to use? | Quel outil modifieriez-vous pour qu’il soit plus facile à utiliser par davantage de personnes ?
How can a class use technology to practise conversation? | Comment une classe peut-elle utiliser la technologie pour s’entraîner à la conversation ?
What can digital translation help you do while learning a language? | Comment la traduction numérique peut-elle vous aider à apprendre une langue ?
When is it worth checking a translation with another person? | Quand est-il utile de demander à quelqu’un de vérifier une traduction ?
How could a team set fair rules for online meetings? | Comment une équipe pourrait-elle fixer des règles équitables pour les réunions en ligne ?
What do you do when too many notifications interrupt you? | Que faites-vous quand trop de notifications vous interrompent ?
What would you change about how people use their phones in shared spaces? | Que changeriez-vous dans l’usage des téléphones dans les espaces partagés ?
How would you organise photos so you could find them later? | Comment organiseriez-vous vos photos pour les retrouver plus tard ?
What skills help someone keep learning as technology changes? | Quelles compétences aident à continuer d’apprendre quand la technologie évolue ?
What could a library offer to help people use online services? | Que pourrait proposer une bibliothèque pour aider les gens à utiliser les services en ligne ?
How might a community share news with people who aren’t online? | Comment un quartier pourrait-il informer les personnes qui n’utilisent pas Internet ?
When does it make sense to repair a device instead of replacing it? | Quand vaut-il mieux réparer un appareil plutôt que le remplacer ?
What could make an online course feel more personal? | Qu’est-ce qui pourrait rendre un cours en ligne plus chaleureux ?
What is a good way to end a conversation in a busy group chat? | Comment terminer une conversation dans un groupe de discussion très actif ?
How can an automated tool save time while still leaving people in charge? | Comment un outil automatisé peut-il faire gagner du temps tout en laissant les décisions aux personnes ?
What new tool would you design to solve a small everyday problem? | Quel outil inventeriez-vous pour résoudre un petit problème du quotidien ?
Which form of communication do you think will change most in the next ten years? | Quel mode de communication évoluera le plus dans les dix prochaines années, selon vous ?
How would you spend an evening if all your devices were offline? | Comment passeriez-vous une soirée si tous vos appareils étaient hors ligne ?
`),
] satisfies Topic[];
