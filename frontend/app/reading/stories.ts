export const genres = {
  romance: { en: 'Romance', fr: 'Romance' },
  comedy: { en: 'Comedy', fr: 'Comédie' },
  children: { en: 'Children’s story', fr: 'Conte pour enfants' },
  action: { en: 'Action', fr: 'Action' },
  mystery: { en: 'Mystery', fr: 'Mystère' },
  fantasy: { en: 'Fantasy', fr: 'Fantastique' },
  scienceFiction: { en: 'Science fiction', fr: 'Science-fiction' },
  historical: { en: 'Historical fiction', fr: 'Fiction historique' },
  adventure: { en: 'Adventure', fr: 'Aventure' },
  family: { en: 'Family', fr: 'Famille' },
  sports: { en: 'Sports', fr: 'Sport' },
  travel: { en: 'Travel', fr: 'Voyage' },
  friendship: { en: 'Friendship', fr: 'Amitié' },
  suspense: { en: 'Suspense', fr: 'Suspense' },
} as const;

type Edition = { title: string; text: string };

function story(id: string, genre: keyof typeof genres, en: Edition, fr: Edition) {
  return { id, genre, en, fr };
}

export const stories = [
  story('platform-four', 'romance',
    {
      title: 'The Café on Platform Four',
      text: `Every Thursday, Inès ordered tea at the station café. Every Thursday, the man at the next table tried to finish a crossword. One morning he pushed the paper toward her. “Five letters. Something you have to give before you can receive it.”

“Trust,” she said. He wrote it down, then frowned. The answer was “smile.”

The following week, he was gone. On his table lay a crossword with one clue circled: “A place where two people can sit without checking the departure board.” Beneath it, he had written the address of a little garden behind the station.

The garden was not on any of the maps in the station. Inès knew the maps well; her work involved making sure the towns on the new signs matched the towns on the old ones. She spent all day correcting maps and had never once wondered whether an official one might leave out somewhere worth going.

She turned the crossword over. There was no phone number, no time, and no signature. They had been sitting two tables apart for nearly a year. She knew that he folded the paper into thirds, that he took his coffee black, and that he whistled when he checked an answer on his phone. She did not know his name. Once she had watched him carry a spider outside in a sugar packet. For several days afterwards she had wanted to ask him whether it had escaped. Somehow the question had grown harder to ask with every Thursday that went by.

At the ticket barrier an attendant took one look at the address and pointed past the far platform. “You can get there through the side gate if it hasn’t been locked.” Then the attendant looked at her ticket. “But you’ve only got seven minutes before the train.”

Her sister was expecting her at the other end. They had an arrangement: on the first Thursday of the month Inès brought bread and her sister made soup. They had done it in good weather and during strikes and once with no soup at all, when her sister’s stove had broken. Inès called.

“I might be a bit late,” she said.

“Is there a problem with the train?”

Inès watched two pigeons investigating a sandwich crust under the timetable. “It’s that the train may run exactly on time.”

There was a silence. Then her sister said, “I know how to keep soup warm.”

The side gate was locked. A delivery driver went past with a handcart and showed her how to reach the garden from the street. The longer route took her through an arch that she had assumed belonged to a warehouse. Under it someone had painted small blue boats, one above each line in the brickwork. She counted nine before she remembered that she was in a hurry. Then she found herself counting the rest anyway.

On the other side of the arch there was a notice on the gate asking visitors to leave a little water for the birds. The tap had been turned off for the winter. Inès poured some of her drinking water into the shallow dish and stood back. Nothing came. She had expected a bird to appear at once, as if a kind gesture needed an immediate answer. After a moment she laughed and left the dish where it was.

She had a minute to turn back and perhaps reach the platform if she ran. Instead, she stood outside the garden and tried to think of something to say that had nothing to do with crosswords. She wanted to ask his name, give him hers, and tell him the spider story. She also wanted to know whether he had left the clue because he thought she might solve it or because he thought that, after all their Thursdays, she might want an excuse to try.

Through a gap in the hedge she saw a square of sunlight on the ground. From beyond the wall came the whistle she recognised from the café. It faltered halfway through the tune, as it always did when he was thinking. She put the crossword in her pocket and opened the gate.

The tea had cooled during the walk. Inès was trying to decide whether to keep the cup or throw it away when she remembered a rainy morning on which a stranger had held a seat for her on a crowded train. She had enjoyed that small kindness all the way to work without finding out who the stranger was. This was different. She had come to the garden to be known a little. It was cold enough now that she could see her breath, and she was smiling without having to think of a reason.

Inès took her tea there. The man was on a bench with two cups and no newspaper. For the first time in years, she let her train leave without her.`,
    },
    {
      title: 'Le Café du quai quatre',
      text: `Tous les jeudis, Inès commandait du thé au café de la gare. Tous les jeudis, l’homme à la table voisine essayait de finir ses mots croisés. Un matin, il lui tendit le journal. « Sept lettres. Quelque chose qu’on donne avant de le recevoir. »

« La confiance », répondit-elle. Il compta les lettres, puis fronça les sourcils. La réponse était « sourire ».

La semaine suivante, il n’était pas là. Sur sa table, une définition était entourée : « Un endroit où deux personnes peuvent s’asseoir sans regarder l’heure des trains. » Dessous, il avait écrit l’adresse d’un petit jardin derrière la gare.

Le jardin ne figurait sur aucun plan de la gare. Inès connaissait bien ces plans : son travail consistait à vérifier que les noms de villes sur les nouveaux panneaux correspondaient à ceux des anciens. Elle passait ses journées à corriger des plans sans s’être jamais demandé si un plan officiel pouvait omettre un endroit qui valait le détour.

Elle a retourné le mot croisé. Il n’y avait pas de numéro de téléphone, pas d’heure et pas de signature. Ils étaient assis à deux tables séparées depuis près d’un an. Elle savait qu’il pliait le papier en trois, qu’il prenait son café en noir et qu’il sifflait quand il vérifiait une réponse sur son téléphone. Elle ne connaissait pas son nom. Une fois qu’elle l’avait vu porter une araignée dehors dans un paquet de sucre. Pendant plusieurs jours, elle avait voulu lui demander si elle s’était échappée. D’une certaine manière, la question était devenue plus difficile à poser tous les jeudis qui passaient.

À la barrière de ticket, un préposé a jeté un coup d’œil à l’adresse et a indiqué le quai au loin. "Vous pouvez y arriver par la porte latérale si elle n’a pas été verrouillée." L’employée regarda son billet. « Tu n’as que sept minutes avant le train. »

Sa sœur l’attendait à l’autre bout. Ils avaient un arrangement : le premier jeudi du mois, Inès apportait du pain et sa sœur faisait de la soupe. Ils l’avaient fait par beau temps et pendant les grèves et une fois sans soupe du tout, lorsque le poêle de sa sœur s’était cassé. Inès a appelé.

"Je pourrais être un peu en retard", a-t-elle dit.

« Il y a un problème avec le train ? »

Inès a observé deux pigeons enquêtant sur une croûte de sandwich selon le calendrier. C’est que le train peut fonctionner exactement à l’heure. »

Il y eut un silence. Puis sa sœur a dit: «Je sais comment garder la soupe au chaud.»

La porte latérale était verrouillée. Un livreur est passé avec une charrette à main et lui a montré comment atteindre le jardin depuis la rue. L’itinéraire plus long l’a emmenée à travers une arche qu’elle avait supposée appartenir à un entrepôt. En dessous, quelqu’un avait peint de petits bateaux bleus, un au-dessus de chaque ligne dans la brique. Elle en comptait neuf avant de se rappeler qu’elle était pressée. Elle se retrouva à compter le reste de toute façon.

De l’autre côté de l’arc, il y avait un avis sur la porte demandant aux visiteurs de laisser un peu d’eau pour les oiseaux. Le robinet avait été éteint pour l’hiver. Inès a versé une partie de son eau potable dans le plat peu profond et s’est tenue en retrait. Rien n’est venu. Elle s’attendait à ce qu’un oiseau apparaisse tout de suite, comme si un geste aimable avait besoin d’une réponse immédiate. Au bout d’un moment, elle se mit à rire et laissa le plat là où il était.

Elle avait une minute pour faire demi-tour et peut-être atteindre l’estrade si elle courait. Au lieu de cela, elle se tenait à l’extérieur du jardin et essayait de penser à quelque chose à dire qui n’avait rien à voir avec les mots croisés. Elle voulait lui demander son nom, lui donner le sien et lui raconter l’histoire de l’araignée. Elle voulait aussi savoir s’il avait laissé l’indice parce qu’il pensait qu’elle pourrait le résoudre ou parce qu’il pensait qu’après tous leurs jeudis, elle pourrait vouloir une excuse pour essayer.

À travers une brèche dans la haie, elle vit un carré de lumière du soleil sur le sol. De l’autre côté du mur vint le sifflet qu’elle reconnut depuis le café. Elle s’est effondrée à mi-chemin, comme elle le faisait toujours quand il pensait. Elle mit le mot croisé dans sa poche et ouvrit la porte.

Le thé s’est refroidi pendant la promenade. Inès essayait de décider s’il fallait garder la coupe ou la jeter quand elle se souvenait d’un matin pluvieux où un étranger avait tenu un siège pour elle dans un train bondé. Elle avait apprécié cette petite gentillesse jusqu’au travail sans découvrir qui était l’étranger. C’était différent. Elle était venue au jardin pour être un peu connue. Il faisait assez froid maintenant pour qu’elle puisse voir son souffle, et elle souriait sans avoir à penser à une raison.

Inès y emporta son thé. L’homme était sur un banc, avec deux tasses et sans journal. Pour la première fois depuis des années, elle laissa partir son train.`,
    }),
  story('mayors-goat', 'comedy',
    {
      title: 'The Mayor’s Other Assistant',
      text: `On Monday the mayor asked Luc to bring the attendance list to the council meeting. The list was on a clipboard in the garden, where Luc had stopped to eat lunch. By the time he remembered, the gardener’s goat had eaten everything except the names of the mayor and the treasurer.

Luc could have rewritten it. Instead, he brought the goat. “Our new assistant is very good at reducing paperwork,” he said.

Nobody laughed until the goat walked up to the microphone and sneezed. The mayor laughed hardest of all. Then she asked whether the new assistant could help with the annual budget.

“Only the cover page,” said Luc. “We’re still training her.”

In fact, the annual budget was the reason the meeting had been called. The library roof had leaked through three winters. A builder had finally sent in a sensible estimate, and the councillors had finally agreed there was enough money, provided they could decide which cupboard held the piece of paper proving it. Luc had spent half his lunch looking in cupboards.

The treasurer picked up the surviving scrap of the attendance list. “This says that only two people are present.”

“There are eleven of us,” said a councillor.

“Counting the goat?”

The councillor counted again. While he was occupied, Luc went to the door and asked the gardener for a head of cabbage. The gardener refused at first. The cabbage was to have been his dinner. Luc offered him his untouched lunch, and the gardener offered half a cabbage. They shook hands in the corridor with the solemnity of men concluding a trade agreement.

The goat followed the cabbage out of the chamber, but there was a hitch. The minute-taker had put a stack of loose papers on a low chair, and on the way out the goat had eaten the corner off a letter. The treasurer recognised the crest at once. It was the letter the town had been hunting for. During the discussion about cupboards, the minute-taker had tidied it into the pile of incoming correspondence.

“Don’t let her get the bottom half,” the treasurer said. “That’s where the amount is.”

Luc put the cabbage on the floor, recovered the letter and gave it to the mayor. There was enough money for the roof and, if the builder’s arithmetic proved right, for a new downpipe.

“The motion can now be put to the vote,” the mayor said.

A councillor who had promised to object to any unnecessary expense pointed out that the letter now had a hole in it. He asked whether a document with a hole could still be regarded as complete. The treasurer held it up to the window. “Is the sum missing?” she asked. “No. Is the signature missing? No. The only thing missing is the part that says ‘Dear Madam’. I think we know who it was addressed to.”

They voted eleven to nothing in favour of the repairs. The minute-taker began a fresh attendance list, this time by calling each name aloud. Luc was not on the council, but when she called his name he answered anyway. She wrote him down as “present by invitation” and then hesitated over what to call the goat.

“Present by appetite,” said the gardener, who had come back to see whether there was any cabbage left.

The mayor finished the meeting and carried the letter to the clerk’s office herself. Outside, a small crowd had assembled under the council windows. Several people wanted to know what had happened, and one woman wanted to bring in a sack of obsolete newsletters. The gardener turned her away, saying that giving the assistant work outside office hours would set a bad precedent. Then he went to collect his lunch. Inside the wrapper he found a single note from Luc: Thank you for your contribution to the budget.

By the time the story reached the evening news, the goat had been credited with balancing the town accounts and uncovering a secret fund. Neither was true. But she had done something the council had been unable to do for several months: she had brought the argument to an end. Luc printed a copy of the minutes and pinned it on the library noticeboard. He pinned it high enough that everyone could read it and the goat could not.

Inside the library, the librarian read the minutes twice. She had been moving one table away from the drip for years; at last she could tell readers where it would stay. To celebrate, she asked the local children to design signs for the new roof. The votes were counted honestly, although almost every entry had a goat on it. The winning picture showed a red roof, a green cabbage and a surprisingly accurate portrait of the treasurer, who remained the only councillor ever to have had her name completely spared.

The next morning, a sign by the garden read: Please feed the goat vegetables. All other proposals must be submitted in writing.`,
    },
    {
      title: 'L’Autre Assistante de la maire',
      text: `Lundi, la maire demanda à Luc d’apporter la liste de présence à la réunion du conseil. La feuille était sur une planchette dans le jardin, où Luc avait déjeuné. Quand il s’en souvint, la chèvre du jardinier avait tout mangé, sauf les noms de la maire et du trésorier.

Luc aurait pu refaire la liste. Il amena la chèvre à la place. « Notre nouvelle assistante est très efficace pour réduire la paperasse », annonça-t-il.

Personne ne rit avant que la chèvre s’approche du micro et éternue. La maire rit plus fort que tout le monde. Puis elle demanda si l’assistante pouvait s’occuper du budget annuel.

« Uniquement de la couverture. Elle est encore en formation. »

C’était justement pour discuter du budget annuel que la réunion avait été convoquée. Le toit de la bibliothèque prenait l’eau depuis trois hivers. Un artisan avait enfin envoyé un devis raisonnable et le conseil avait reconnu que les fonds suffisaient, à condition de retrouver le papier qui le prouvait. Luc avait passé la moitié de sa pause déjeuner à fouiller les placards.

Le trésorier ramassa le reste de la liste de présence. "Cela dit, il n’y a que deux personnes présentes."

« Nous sommes onze », a déclaré un conseiller.

« En comptant la chèvre ? »

Le conseiller comptait à nouveau. Pendant qu’il était occupé, Luc alla à la porte et demanda au jardinier une tête de chou. Le jardinier a d’abord refusé. Le chou devait être son dîner. Luc lui offrit son déjeuner intact, et le jardinier lui offrit la moitié d’un chou. Ils se serrèrent la main dans le couloir avec la solennité des hommes qui concluaient un accord commercial.

La chèvre suivit le chou hors de la salle, mais il y eut un contretemps. La secrétaire de séance avait posé une pile de papiers sur une chaise basse. En sortant, la chèvre avait mangé le coin d’une lettre. Le trésorier reconnut aussitôt le blason. C’était la lettre que la ville cherchait. Au cours de la discussion sur les armoires, la secrétaire l’avait rangée avec le courrier arrivé.

"Ne la laissez pas prendre la moitié inférieure", a déclaré le trésorier. « C’est là que se trouve le montant. »

Luc mit le chou par terre, récupéra la lettre et la donna au maire. Il y avait assez d’argent pour le toit et, si l’arithmétique du constructeur s’avérait correcte, pour une nouvelle descente de gouttière.

"La motion peut maintenant être soumise au vote", a déclaré le maire.

Un conseiller qui avait promis de s’opposer à toute dépense inutile a fait remarquer que la lettre avait maintenant un trou. Il demande si un document comportant un trou peut encore être considéré comme complet. Le trésorier le tenait à la fenêtre. « La somme manque-t-elle ? » demanda-t-elle. La seule chose qui manque, c’est la partie qui dit « Chère Madame ». Je pense que nous savons à qui elle était adressée. »

Ils ont voté à onze voix contre zéro en faveur des réparations. La secrétaire a commencé une nouvelle liste de présence, cette fois en appelant chaque nom à haute voix. Luc ne faisait pas partie du conseil, mais quand elle a appelé son nom, il a quand même répondu. Elle l’a noté comme «présent par invitation» et a ensuite hésité sur ce qu’il fallait appeler la chèvre.

« Présente par appétit », dit le jardinier, revenu vérifier s’il restait du chou.

Le maire a terminé la réunion et a porté la lettre au bureau du greffier elle-même. Dehors, une petite foule s’était rassemblée sous les fenêtres du conseil. Plusieurs personnes voulaient savoir ce qui s’était passé, et une femme voulait apporter un sac de bulletins obsolètes. Le jardinier a refusé, disant que donner du travail à l’assistante en dehors des heures de bureau créerait un mauvais précédent. Puis il est allé chercher son déjeuner. À l’intérieur de l’emballage, il a trouvé une seule note de Luc: Merci pour votre contribution au budget.

Au moment où l’histoire a atteint les nouvelles du soir, la chèvre avait été crédité d’équilibrer les comptes de la ville et de découvrir un fonds secret. Ce n’était pas vrai non plus. Mais elle avait fait quelque chose que le conseil avait été incapable de faire pendant plusieurs mois: elle avait mis fin à l’argument. Luc a imprimé une copie du procès-verbal et l’a épinglé sur le panneau d’affichage de la bibliothèque. Il l’a épinglé assez haut pour que tout le monde puisse le lire et la chèvre ne le pouvait pas.

À l’intérieur de la bibliothèque, le bibliothécaire a lu le procès-verbal deux fois. Elle éloignait une table de l’égouttement depuis des années ; enfin, elle pouvait dire aux lecteurs où elle resterait. Pour célébrer, elle a demandé aux enfants de la région de concevoir des panneaux pour le nouveau toit. Les votes ont été comptés honnêtement, bien que presque chaque entrée avait une chèvre sur elle. La photo gagnante montrait un toit rouge, un chou vert et un portrait étonnamment précis du trésorier, qui est resté le seul conseiller municipal à avoir eu son nom complètement épargné.

Le lendemain, une pancarte apparut : Veuillez donner des légumes à la chèvre. Toute autre proposition doit être remise par écrit.`,
    }),
  story('little-cloud', 'children',
    {
      title: 'The Cloud That Missed the Sea',
      text: `Pip was a little cloud who wanted to see the sea. The wind took him over roofs, roads and a field of sunflowers. In the field, a rabbit was trying to pull a carrot out of dry ground. The rabbit pulled until his ears shook, but the carrot did not move.

“If I rain here, I’ll be too small to reach the sea,” Pip said. Then he saw that the sunflowers had bent their heads and that the rabbit had stopped pulling.

Pip let the rain fall. The ground softened. The rabbit ate one carrot and left another beside a puddle.

The rabbit left the second carrot because it was small and rather crooked. Pip had never seen anyone leave food for a cloud, and for a while he tried to lower himself far enough to smell it. The carrot was too far down. He did, however, hear the rabbit talking to the field mouse.

“He could have gone on,” the rabbit said. “He wanted to see the sea.”

“What is a sea?” asked the mouse.

The rabbit thought. His grandfather had told him about a place with water too wide to see across, but his grandfather had also claimed to have eaten a carrot as long as his own body. “It is very large,” he said at last. “And apparently there are no carrots.”

The mouse ran to fetch a little snail who lived in a crack in the wall. The snail had never seen the sea either, but she knew about water. She asked the rabbit to make a shallow ditch from the puddle to the nearest sunflower. They made the ditch together. The rabbit moved the bigger stones and the mouse filled the gaps with dirt. Soon a narrow ribbon of water was running between the sunflower stems.

Pip watched the water divide at each stone and come together on the far side. He had thought giving something away meant that it disappeared. Here his rain had become several different things at once. Some of it made the earth soft. Some let the snail come out of her crack. In a hollow by the wall, some collected into a bright, wobbling mirror that showed the rabbit his own astonished face.

The carrot beside the puddle began to get warm. The mouse warned the rabbit that if he left it too long it would be spoilt. The rabbit broke it into three and brought a piece to each of his helpers. Then he looked up at what was left of Pip.

“What do you want us to do for you?” he shouted.

Pip tried to answer, but a low cloud cannot make much of a sound. The grass moved a little. The rabbit took it to mean, “Remember me.” The mouse thought it meant, “Leave the puddle alone.” The snail said it might simply mean, “Wind.” They decided to do all three things, because that required the least argument.

As the sun climbed, the rabbit began to see that the smallest puddles were disappearing. He dragged a leaf over the biggest one, thinking he ought to save it. The snail asked him to lift the leaf again. “Water that goes up can come down somewhere else,” she said. “If you keep it all for us, how will your friend get where he wants to go?”

The rabbit lifted the leaf. For a long time nothing seemed to happen. He went and fetched the mouse so that there would be two sets of eyes. They needed to look at something other than the puddle, so they took turns watching a bee climb in and out of a sunflower. At last the mouse noticed a little haze above the water.

Over the far hedge, the wind rattled a row of leaves. The rabbit knew that sound from winter storms, but this time it seemed more like a door opening. He stood on the stone wall and looked as far as he could. He could see another field, a church tower, and the shape of a hill whose name he did not know. He could not see the sea. He imagined it stretching a little further than the hill, and then a little further still, until he had imagined as far as he could. Then he held up his ears to see if he could tell which way the wind was blowing.

Then the rabbit realised he could hear another sound. The wind in the hedge had drowned out the little noises close to the ground, but now the field had gone still. Under the wall, the water from their ditch was dripping, one drop at a time, onto a sunflower root. The rabbit had thought the root would need the biggest puddle in the field. It was taking what it could from a steady drop. He climbed down to find the mouse and tell her there was more work they could do while Pip was away.

That afternoon the sun warmed the puddle, and a wisp of water rose into the sky. It was Pip again, a little thinner but still moving. This time the wind smelled of salt.`,
    },
    {
      title: 'Le Petit Nuage qui voulait voir la mer',
      text: `Pip était un petit nuage qui voulait voir la mer. Le vent l’emporta au-dessus des toits, des routes et d’un champ de tournesols. Dans le champ, un lapin essayait d’arracher une carotte à la terre sèche. Il tira jusqu’à ce que ses oreilles tremblent, mais la carotte ne bougea pas.

« Si je fais tomber la pluie ici, je serai trop petit pour atteindre la mer », dit Pip. Puis il vit que les tournesols baissaient la tête et que le lapin avait cessé de tirer.

Pip laissa tomber la pluie. La terre s’assouplit. Le lapin mangea une carotte et en posa une autre près d’une flaque.

Le lapin avait laissé la deuxième carotte parce qu’elle était petite et un peu tordue. Pip n’avait jamais vu quelqu’un laisser de la nourriture à un nuage. Il essaya de descendre assez bas pour en sentir l’odeur, mais la carotte était trop loin. Il entendit en revanche le lapin parler à la souris des champs.

« Il aurait pu continuer », dit le lapin. Il voulait voir la mer. »

« Qu’est-ce qu’une mer ? » demanda la souris.

Le lapin réfléchit. Son grand-père lui avait parlé d’un endroit avec de l’eau trop large pour voir de l’autre côté, mais son grand-père avait également prétendu avoir mangé une carotte aussi longtemps que son propre corps. « C’est très grand », dit-il enfin. « Et apparemment, il n’y a pas de carottes. »

La souris courut chercher un petit escargot qui vivait dans une fissure dans le mur. L’escargot n’avait jamais vu la mer non plus, mais elle connaissait l’eau. Elle a demandé au lapin de faire un fossé peu profond de la flaque d’eau au tournesol le plus proche. Ils ont fait le fossé ensemble. Le lapin déplaçait les plus grosses pierres et la souris remplissait les trous de saleté. Bientôt un étroit ruban d’eau coulait entre les tiges de tournesol.

Pip regarda l’eau se diviser à chaque pierre et se rassembler de l’autre côté. Il avait pensé que donner quelque chose signifiait qu’il disparaissait. Ici, sa pluie était devenue plusieurs choses différentes à la fois. Une partie d’elle a rendu la terre douce. Certains laissent l’escargot sortir de sa fissure. Dans un creux près du mur, certains se sont rassemblés dans un miroir lumineux et vacillant qui montrait au lapin son propre visage étonné.

La carotte à côté de la flaque d’eau commençait à se réchauffer. La souris a averti le lapin que s’il le laissait trop longtemps, il serait gâté. Le lapin l’a divisé en trois et a apporté un morceau à chacun de ses assistants. Puis il regarda ce qui restait de Pip.

« Qu’est-ce que tu veux qu’on fasse pour toi ? » s’écria-t-il.

Pip a essayé de répondre, mais un nuage bas ne peut pas faire grand-chose d’un son. L’herbe bougeait un peu. Le lapin voulait dire : « Souviens-toi de moi ». La souris pensait que cela signifiait: «Laissez la flaque d’eau seule.» L’escargot a dit que cela pourrait simplement signifier "vent". Ils ont décidé de faire les trois choses, parce que cela nécessitait le moindre argument.

Alors que le soleil grimpait, le lapin a commencé à voir que les plus petites flaques disparaissaient. Il a traîné une feuille sur la plus grande, pensant qu’il devrait la sauver. L’escargot lui demanda de soulever la feuille à nouveau. "L’eau qui monte peut descendre ailleurs", a-t-elle déclaré. « Si vous gardez tout pour nous, comment votre ami va-t-il arriver là où il veut aller ? »

Le lapin souleva la feuille. Pendant longtemps, rien ne semblait se passer. Il est allé chercher la souris pour qu’il y ait deux paires d’yeux. Ils avaient besoin de regarder autre chose que la flaque d’eau, alors ils se sont relayés en regardant une abeille grimper dans et hors d’un tournesol. Enfin, la souris remarqua un peu de brume au-dessus de l’eau.

Au-dessus de la haie lointaine, le vent a secoué une rangée de feuilles. Le lapin connaissait ce bruit des tempêtes hivernales, mais cette fois, il ressemblait plus à une porte qui s’ouvrait. Il se tenait sur le mur de pierre et regardait aussi loin qu’il le pouvait. Il pouvait voir un autre champ, une tour d’église, et la forme d’une colline dont il ne connaissait pas le nom. Il ne pouvait pas voir la mer. Il l’imagina s’étendre un peu plus loin que la colline, puis un peu plus loin encore, jusqu’à ce qu’il eût imaginé aussi loin qu’il le pouvait. Puis il leva les oreilles pour voir dans quel sens le vent soufflait.

Puis le lapin se rendit compte qu’il entendait un autre son. Le vent dans la haie avait noyé les petits bruits près du sol, mais maintenant le champ s’était arrêté. Sous le mur, l’eau de leur fossé coulait, une goutte à la fois, sur une racine de tournesol. Le lapin avait pensé que la racine aurait besoin de la plus grande flaque d’eau dans le champ. Il prenait ce qu’il pouvait d’une baisse constante. Il est descendu pour trouver la souris et lui dire qu’il y avait plus de travail qu’ils pouvaient faire pendant que Pip était absent.

Cet après-midi-là, le soleil réchauffa la flaque et un peu d’eau monta vers le ciel. C’était Pip, plus mince, mais toujours en route. Cette fois, le vent sentait le sel.`,
    }),
  story('last-bridge', 'action',
    {
      title: 'The Last Bridge',
      text: `When the river covered the road, Salma saw a delivery van stranded on the far bank. Its driver was holding a small dog above the window. The footbridge was still standing, but its rail shook every time a branch hit it.

Salma called for help and told the driver to stay in the van. He pointed to the water pouring in under his door. They had less time than she had hoped.

The rescue crew arrived with a rope and a life jacket. The crew leader had a pencil behind her ear. She listened while Salma described the bridge, then drew a little square in the mud. “Show me where the van is in relation to the far end.” Salma crouched and added a rectangle, a bend in the river, and an arrow for the current. A raindrop took out half the arrow. She drew it again.

The village had built the bridge when Salma was eight. She remembered bringing lunch to the people who worked on it. They had set the first stones so deep that, in the driest summers, you could stand on one of them without getting your boots wet. Where the water was running now, the old foundations would bear weight. The middle of the wooden deck was another matter. She had reported a loose plank a week earlier, but the rain had started before anyone could take a look.

Across the river, the driver was shouting. Salma could only make out “door,” and she saw him reach for the handle again. The water was putting so much pressure on the door that it would not open. For a moment he put the dog down and gripped the handle with both hands. The dog’s head disappeared below the window. The crew leader raised a hand and called for him to stop struggling with the door. Salma repeated the instruction, louder and in the driver’s own language, which she recognised from the way he called to the dog. He raised one hand to show he had heard.

A man from the village offered a tractor. Another said someone should cut a tree to make a second bridge. They were speaking because they wanted to be useful, but the people closest to the water had to be able to hear one another. Salma sent the men to clear the lane for the ambulance. For the first time since the rain began, there was something she could ask of them that took them away from the danger instead of towards it.

The crew leader walked up the bank and checked the foundations from above. When she came back, she drew a line next to Salma’s arrow. A colleague unrolled the rope and began preparing the crossing. Nobody told Salma to come with them. She was glad of that. It left her free to keep talking to the driver, who had grown quiet.

She asked his dog’s name. “Pepper,” he called back.

“Does Pepper like strangers?”

“He likes anybody with a biscuit.”

Salma told him they would have to find some biscuits. The next thing the driver said was that the dog was going to try to jump at the sound of the rescuers’ boots. That detail travelled down the bank to the crew leader, who had them approach slowly and tell the driver before they reached the van. It was the first time he had something useful to prepare for instead of another thing to fear.

A tree trunk came around the bend. For a few seconds it caught against a stone, its stripped roots pointed into the air like the fingers of a hand. Then the current swung it towards the bridge. The crew held back and let it pass. The noise when it struck was not the loud crack Salma had imagined. It was a dull, deep knock. The bridge shuddered and remained upright. She waited long enough to see which planks had shifted, then pointed out the side of the deck that still lay flat. On the other bank the driver rolled down the window another inch and lifted Pepper closer to his chest.

The crew crossed one at a time while a colleague watched the bridge from the bank. Salma saw the driver push his jacket through the window first so that it would not catch, then turn sideways to climb out. Pepper was very still in his arms, right up until he heard Salma call his name. When the crew got them back across the bridge, the dog wriggled out of the jacket and tried to follow the ambulance. The driver called him. Pepper came back at once and sat on the driver's wet boots. Salma borrowed a dry blanket and put it around them both. Only after that did she notice that she was still holding the pencil the crew leader had used to draw in the mud.

Later, the driver asked what he could deliver to thank her. “A new bridge,” she said.`,
    },
    {
      title: 'Le Dernier Pont',
      text: `Quand la rivière recouvrit la route, Salma aperçut une camionnette immobilisée sur l’autre rive. Le chauffeur tenait un petit chien au-dessus de la vitre. La passerelle tenait encore, mais sa rambarde tremblait chaque fois qu’une branche la heurtait.

Salma appela les secours et demanda au chauffeur de rester dans le véhicule. Il lui montra l’eau qui entrait sous sa portière. Ils avaient moins de temps qu’elle ne l’espérait.

Les sauveteurs arrivèrent avec une corde et un gilet de sauvetage. Leur cheffe avait un crayon derrière l’oreille. Elle écouta Salma décrire la passerelle, puis dessina un petit carré dans la boue. « Montrez-moi où se trouve la camionnette par rapport à l’autre extrémité. » Salma s’accroupit et ajouta un rectangle, un coude pour la rivière et une flèche pour le courant. Une goutte de pluie effaça la moitié de la flèche. Elle la retraça.

Le village avait construit le pont quand Salma avait huit ans. Elle se souvenait avoir apporté le déjeuner aux gens qui y travaillaient. Ils avaient posé les premières pierres si profondément que, dans les étés les plus secs, vous pouviez vous tenir sur l’une d’elles sans mouiller vos bottes. Là où l’eau coulait maintenant, les vieilles fondations porteraient du poids. Le milieu de la terrasse en bois était une autre affaire. Elle avait signalé une planche lâche une semaine plus tôt, mais la pluie avait commencé avant que quelqu’un puisse jeter un coup d’œil.

De l’autre côté de la rivière, le chauffeur criait. Salma ne distinguait que le mot « porte », et elle le vit tendre la main à nouveau. L’eau mettait tellement de pression sur la porte qu’elle ne s’ouvrait pas. Pendant un moment, il posa le chien et saisit la poignée des deux mains. La tête du chien disparut sous la fenêtre. La cheffe des sauveteurs a levé la main et l’a appelé à cesser de lutter avec la porte. Salma répéta l’instruction, plus fort et dans la langue du conducteur, ce qu’elle reconnut par la façon dont il appelait le chien. Il leva une main pour montrer qu’il avait entendu.

Un homme du village a offert un tracteur. Un autre a dit que quelqu’un devrait couper un arbre pour faire un deuxième pont. Ils parlaient parce qu’ils voulaient être utiles, mais les gens les plus proches de l’eau devaient pouvoir s’entendre les uns les autres. Salma a envoyé les hommes dégager la voie pour l’ambulance. Pour la première fois depuis le début de la pluie, elle pouvait leur demander quelque chose qui les éloignait du danger au lieu de les rapprocher.

La cheffe des sauveteurs remonta la rive et vérifia les fondations d’en haut. Quand elle est revenue, elle a tracé une ligne à côté de la flèche de Salma. Un collègue a déroulé la corde et a commencé à préparer la traversée. Personne n’a dit à Salma de venir avec eux. Elle en était heureuse. Il lui laissait la liberté de continuer à parler au chauffeur, qui était devenu silencieux.

Elle demanda le nom de son chien. « Pepper ! » répondit-il en criant.

« Pepper se laisse approcher par des inconnus ? »

« Il aime tous ceux qui ont un biscuit. »

Salma lui a dit qu’ils devraient trouver des biscuits. La prochaine chose que le conducteur a dit était que le chien allait essayer de sauter au bruit des bottes des sauveteurs. Ce détail a été transmis à la cheffe des sauveteurs, qui les a fait approcher lentement et a prévenu le conducteur avant qu’ils n’atteignent la fourgonnette. C’était la première fois qu’il avait quelque chose d’utile à préparer au lieu d’une autre chose à craindre.

Un tronc d’arbre est venu autour du coude. Pendant quelques secondes, il s’est coincé contre une pierre, ses racines dépouillées pointées dans l’air comme les doigts d’une main. Puis le courant l’a balancé vers le pont. L’équipage se retint et laissa passer. Le bruit quand il a frappé n’était pas le craquement fort que Salma avait imaginé. C’était un coup sourd et profond. Le pont frémit et resta debout. Elle attendit assez longtemps pour voir quelles planches avaient bougé, puis elle montra le côté du pont qui était encore à plat. Sur l’autre rive, le conducteur a baissé la fenêtre d’un pouce et a serré Pepper contre sa poitrine.

L’équipage a traversé un à la fois pendant qu’un collègue regardait le pont de la rive. Salma a vu le conducteur pousser sa veste à travers la fenêtre d’abord pour qu’elle n’attrape pas, puis se tourner latéralement pour sortir. Pepper était toujours dans ses bras, jusqu’à ce qu’il entende Salma appeler son nom. Lorsque l’équipage les a ramenés de l’autre côté du pont, le chien est sorti de la veste et a essayé de suivre l’ambulance. Le chauffeur l’a appelé. Pepper revint immédiatement et s’assit sur les bottes mouillées du conducteur. Salma a emprunté une couverture sèche et l’a mise autour des deux. Ce n’est qu’après cela qu’elle a remarqué qu’elle tenait toujours le crayon que le chef d’équipe avait utilisé pour dessiner dans la boue.

Plus tard, le chauffeur demanda ce qu’il pouvait lui livrer pour la remercier. « Un nouveau pont », répondit-elle.`,
    }),
  story('silent-bell', 'mystery',
    {
      title: 'The Bell That Rang at Midnight',
      text: `The bell over the bakery door rang every night at midnight. Ana knew because she lived upstairs. The door was locked, the street was empty, and flour dust lay undisturbed on the floor each morning.

One night Ana put a chair by the window and waited. At twelve, the old baker on the opposite side of the street opened his shutters. He pulled a string, and the bell rang.

“I used to ring it when the first bread came out,” he explained the next morning. “My wife worked nights. She’d hear it and know breakfast would be ready when she got home.”

His wife was gone now. He said he didn’t know why he still rang it.

Ana did not tell him that, before she knew what the sound was, she had been looking for a way to stop it. She had considered asking the landlord to take down the bell and had even measured how much string she would need to tie the clapper. It embarrassed her to think that she had almost written a letter of complaint about a noise that took less than two seconds to make.

She went downstairs to ask the young woman who ran the bakery what she knew about the bell. The woman said she had inherited a cupboard full of bread tins, three notebooks of recipes, and the brass bell. There had been a deal about the tins and the recipes, but the old baker had said not a word about the bell. She had noticed the small string and thought it held the door open while the bins were taken out.

They found a photograph in the back of one of the notebooks. It showed the baker and a woman in a dark coat, standing in almost the same places where Ana had stood that morning. The woman was holding a roll with a bite taken from the top. At the bottom of the photograph someone had written, “When the bus is late, ring twice.”

Ana went to the stop on the corner. The route number had changed. The first bus of the day went to the hospital instead of the old laundry. The night service still crossed the railway bridge, and when the bus passed the bakery the driver always slowed down to watch for cyclists coming out of the narrow street. If you were looking through the front windows, there would be just time to see the bell move.

She spent the rest of the day helping at the bakery. The younger baker had tried to make the rolls from the notebook, but one line of the recipe had become unreadable where a wet spoon had been set down. Ana took the notebook across the road to ask about the missing word. The old man looked at it for a while and said that he could tell her the word, but the amount would still be wrong because he had used a different cup.

He went out to his back room and returned with a dented metal cup. It was the kind that looked as if it should have been thrown away, except that the dents made it fit his fingers. When Ana asked him why he had kept it, he said the woman in the photograph was always up before him on her days off, and that she used it to make his porridge. He had looked for a newer one, but he never found one that held quite the same amount.

Ana took him downstairs. The younger baker made space for him at the worktable and let him measure the flour. At first he only watched. Then he put a little more water in the dough and showed her what he meant by “soft enough to move but not so soft it gets away from you.” He stayed until the first batch came out. Several of the rolls had split along the side, and he showed her the proper way to put them on the tray. She put two of the crooked ones aside for him; he said they would do perfectly.

When Ana went back up to her flat, she opened the window instead of closing it. A boy on the pavement below asked his father why the shop had turned its lights off but the baker was still inside. The father said they might be trying out a new recipe. Ana waited for the sound of the last bus to go by.

Below her window the pavement still smelled of bread. She thought of the people who work through the night and return to a quiet street in the morning. Someone might be asleep on the other side of a wall and never hear you come in. A bell could be a way to say that somebody was waiting, even if the person who had once heard it was gone. When the clock struck, Ana kept her face away from the window. She did not want the old baker to think he was being watched.

The following night Ana left two warm rolls on her windowsill. At midnight, the bell rang twice.`,
    },
    {
      title: 'La Clochette de minuit',
      text: `La clochette de la boulangerie sonnait chaque nuit à minuit. Ana le savait : elle habitait au-dessus. La porte était fermée à clé, la rue était vide et, chaque matin, la farine sur le sol ne portait aucune trace.

Un soir, Ana posa une chaise près de la fenêtre et attendit. À minuit, le vieux boulanger d’en face ouvrit ses volets. Il tira sur une ficelle, et la clochette tinta.

« Je la faisais sonner quand le premier pain sortait du four, expliqua-t-il le lendemain. Ma femme travaillait de nuit. Elle l’entendait et savait que le petit-déjeuner serait prêt à son retour. »

Sa femme était morte. Il ne savait pas pourquoi il continuait de faire sonner la clochette.

Ana ne lui dit pas qu’avant de connaître l’origine du bruit, elle avait cherché un moyen de le faire cesser. Elle avait envisagé de demander au propriétaire d’enlever la clochette et avait même mesuré la longueur de ficelle nécessaire pour attacher le battant. Elle avait honte d’avoir failli écrire une lettre de réclamation pour un bruit qui durait moins de deux secondes.

Elle descendit demander à la jeune femme qui dirigeait la boulangerie ce qu’elle savait de la clochette. La femme dit qu’elle avait hérité d’un placard plein de boîtes de pain, de trois cahiers de recettes et de la clochette en laiton. Il y avait eu un accord sur les boîtes et les recettes, mais le vieux boulanger n’avait pas dit un mot sur la clochette. Elle avait remarqué la petite ficelle et pensait qu’elle tenait la porte ouverte pendant que les bacs étaient sortis.

Ils ont trouvé une photo à l’arrière de l’un des carnets. Elle montrait le boulanger et une femme vêtue d’un manteau sombre, se tenant à peu près aux mêmes endroits qu’Ana ce matin-là. La femme tenait un rouleau avec une morsure prise du haut. Au bas de la photo, quelqu’un avait écrit : « Quand le bus est en retard, sonnez deux fois. »

Ana est allée à l’arrêt au coin de la rue. Le numéro de route avait changé. Le premier bus de la journée est allé à l’hôpital au lieu de la vieille lessive. Le service de nuit traversait encore le pont de chemin de fer, et quand le bus passait devant la boulangerie, le chauffeur ralentissait toujours pour surveiller les cyclistes sortant de la rue étroite. Si vous regardiez à travers les fenêtres avant, il y aurait juste le temps de voir la clochette bouger.

Elle a passé le reste de la journée à aider à la boulangerie. Le jeune boulanger avait essayé de faire les rouleaux à partir du cahier, mais une ligne de la recette était devenue illisible où une cuillère humide avait été posée. Ana a pris le cahier de l’autre côté de la route pour poser des questions sur le mot manquant. Le vieil homme le regarda pendant un moment et dit qu’il pouvait lui dire le mot, mais le montant serait toujours faux parce qu’il avait utilisé une tasse différente.

Il est allé dans son arrière-boutique et est revenu avec une tasse en métal bosselé. C’était le genre qui semblait avoir été jeté, sauf que les bosses l’ont fait entrer dans ses doigts. Quand Ana lui a demandé pourquoi il l’avait gardé, il a dit que la femme sur la photo était toujours debout devant lui pendant ses jours de congé, et qu’elle l’utilisait pour faire sa bouillie. Il avait cherché un plus récent, mais il n’a jamais trouvé un qui contenait tout à fait le même montant.

Ana l’a emmené en bas. Le jeune boulanger lui fit de la place sur la table de travail et le laissa mesurer la farine. Au début, il ne faisait que regarder. Puis il a mis un peu plus d’eau dans la pâte et lui a montré ce qu’il voulait dire par « assez doux pour bouger mais pas si doux qu’il s’éloigne de vous ». Il est resté jusqu’à ce que le premier lot est sorti. Plusieurs des rouleaux s’étaient fendus sur le côté, et il lui montra la bonne façon de les mettre sur le plateau. Elle mit de côté pour lui deux des tortueux; il dit qu’ils feraient parfaitement.

Quand Ana est retournée à son appartement, elle a ouvert la fenêtre au lieu de la fermer. Un garçon sur le trottoir en bas a demandé à son père pourquoi le boulangerie avait éteint ses lumières, mais le boulanger était toujours à l’intérieur. Le père a dit qu’ils pourraient essayer une nouvelle recette. Ana attendit le bruit du dernier bus.

Sous sa fenêtre, le trottoir sentait encore le pain. Elle a pensé aux gens qui travaillent toute la nuit et retournent dans une rue calme le matin. Il se peut que quelqu’un dorme de l’autre côté d’un mur et ne vous entende jamais entrer. Une clochette pourrait être un moyen de dire que quelqu’un attendait, même si la personne qui l’avait entendue avait disparu. Quand l’horloge sonna, Ana gardait son visage loin de la fenêtre. Elle ne voulait pas que le vieux boulanger pense qu’il était surveillé.

La nuit suivante, Ana posa deux petits pains chauds sur son rebord de fenêtre. À minuit, la clochette sonna deux fois.`,
    }),
  story('borrowed-shadow', 'fantasy',
    {
      title: 'A Shadow on Loan',
      text: `In a town where shadows could be lent, everyone borrowed a tall one for an interview or a slim one for a photograph. Mina borrowed a wide shadow on the hottest day of the year. The lender said she must bring it back before sunset.

At noon she saw a queue outside the clinic. People stood in the sun because the waiting room was full. Mina asked them to move together, then put herself between them and the light. Her borrowed shadow stretched down the street.

Mina had taken the shadow out on a promise. The woman at the shop had held it up between two hooks and said that shade was an expensive thing to keep indoors. If Mina took care of it and returned it at sunset, she would pay the ordinary price. If it wore out while she had it, she would be asked to replace it. Mina had brought enough coins for the ordinary price, and one extra coin for a drink.

The people outside the clinic moved reluctantly at first. One man said that if he shifted he might lose his place. Mina asked the women in front of him to tell her who came after whom. A nurse brought a piece of paper and wrote every name down. After that, the queue stopped being a straight line and became a small crowd. They moved some chairs from the wall. The man who had been worried about his place found himself holding one side of a chair while a child climbed onto it.

For a little while Mina was proud of what she had done. Then the sun moved, and the shade moved with it. To keep it over the queue she had to stand in the middle of the pavement, where someone dropped a shopping bag against one of her ankles. She stepped away. The shadow slipped off the child in the chair, who frowned at the sudden light. Another person asked if Mina couldn't just walk a bit further into the road. She said no. She would help, but she would not stand in front of a bus.

The driver of the next bus noticed the crowd and brought out a folding warning sign. They put it at the edge of the pavement, and he pulled in several metres further along. One person brought Mina a drink. She offered her extra coin; he shook his head and said he had two bottles in his bag because he had been expecting a hotter walk home. Someone at the end of the queue called out that if Mina wanted to sit down for a minute, several of them could hold the chairs exactly where they were.

She did sit. While she rested her feet, the shadow stayed put for a moment and then began to shrink back towards her. The child reached a hand into it, as though she were testing the temperature of a bath. The shadow stopped shrinking. The child's grandmother stepped in beside her, and the shade spread over both of their feet. Mina had never seen a borrowed shadow behave like that. She made the whole crowd step out at once, just to see what would happen. There was a burst of protests, but the shadow folded up as neatly as a fan. When they stepped in again, it opened.

At closing time the nurse came out and said there were only two names left on the list. Mina waited with those two people, although the shadows of the buildings now lay far enough across the road for them to stand under an awning. She looked towards the shop. Its sign was made from a thin piece of silver, which went dark as soon as the sun left it. By the time she could see the sign again in the streetlights, the sun was down.

Mina walked back slowly. The smallest shadow she had passed that afternoon had belonged to a woman in a wheelchair who had felt too warm to speak. She thought about the woman, and about the hands that had moved the chairs. If they asked her to replace the shadow, she could pay in instalments, or work a few evenings at the shop. She was still deciding how to explain the damage when she saw the lender unlock the door from the inside.

On the counter were several paper packets, each marked with a kind of light: noon, late afternoon, the weak sun before rain. One packet was open, and the shadow in it had pulled itself into a small dark corner. The lender said a shadow could usually tell whether it was being put away for the night or being hidden from sight. He asked Mina to hold the open packet steady while he lit a lamp. She could tell from the way he prepared the lamp that he was about to show her something he had rarely seen himself.

When she finally arrived at the shop, the sun had set. She expected a fine. Instead, the lender showed her a new shadow on the wall. It was wider than the old one, but only when someone else stepped into it.

“That one’s yours,” he said.`,
    },
    {
      title: 'Une Ombre en prêt',
      text: `Dans une ville où l’on pouvait emprunter des ombres, chacun en choisissait une grande pour un entretien ou une fine pour une photo. Le jour le plus chaud de l’année, Mina en emprunta une très large. Le prêteur lui demanda de la rendre avant le coucher du soleil.

À midi, elle aperçut une file devant le dispensaire. Les gens attendaient en plein soleil, car la salle était pleine. Mina leur demanda de se rapprocher et se plaça entre eux et la lumière. Son ombre s’étira le long de la rue.

Mina avait emprunté l’ombre en donnant sa parole. La femme de la boutique l’avait tenue entre deux crochets en lui expliquant qu’il coûtait cher de garder de l’ombre à l’intérieur. Si Mina en prenait soin et la rendait avant le coucher du soleil, elle paierait le tarif habituel. Si l’ombre s’abîmait, il faudrait la remplacer. Mina avait juste de quoi payer l’emprunt et une pièce de plus pour s’offrir à boire.

Les personnes à l’extérieur de la clinique ont d’abord déménagé à contrecœur. Un homme a dit que s’il se déplaçait, il pourrait perdre sa place. Mina a demandé aux femmes en face de lui de lui dire qui est venu après qui. Une infirmière a apporté un morceau de papier et a écrit chaque nom. Après cela, la file d’attente a cessé d’être une ligne droite et est devenue une petite foule. Ils ont déplacé quelques chaises du mur. L’homme qui s’inquiétait pour sa place s’est retrouvé tenant un côté d’une chaise pendant qu’un enfant montait dessus.

Mina était fière de ce qu’elle avait fait. Puis le soleil se leva, et l’ombre se mit à bouger. Pour le garder sur la file d’attente, elle a dû se tenir au milieu du trottoir, où quelqu’un a laissé tomber un sac à provisions contre l’une de ses chevilles. Elle s’est éloignée. L’ombre glissa de l’enfant dans la chaise, qui fronça les sourcils à la lumière soudaine. Une autre personne a demandé si Mina ne pouvait pas marcher un peu plus loin dans la route. Elle a dit non. Elle l’aiderait, mais elle ne se tiendrait pas devant un bus.

Le conducteur du bus suivant a remarqué la foule et a sorti un panneau d’avertissement pliant. Ils l’ont mis au bord du trottoir, et il a tiré plusieurs mètres plus loin. Une personne a apporté un verre à Mina. Elle lui a offert une pièce de monnaie supplémentaire; il a secoué la tête et a dit qu’il avait deux bouteilles dans son sac parce qu’il s’attendait à une promenade plus chaude à la maison. Quelqu’un au bout de la file d’attente a crié que si Mina voulait s’asseoir une minute, plusieurs d’entre eux pourraient tenir les chaises exactement là où ils étaient.

Elle s’est assise. Pendant qu’elle reposait ses pieds, l’ombre resta un moment et commença à reculer vers elle. L’enfant a atteint une main dedans, comme si elle testait la température d’un bain. L’ombre a cessé de rétrécir. La grand-mère de l’enfant entra à côté d’elle, et l’ombre se répandit sur leurs deux pieds. Mina n’avait jamais vu une ombre empruntée se comporter comme ça. Elle a fait sortir toute la foule tout de suite, juste pour voir ce qui allait se passer. Il y a eu une explosion de protestations, mais l’ombre s’est repliée aussi proprement qu’un fan. Lorsqu’ils revinrent, il s’ouvrit.

À la fermeture, l’infirmière est sortie et a dit qu’il ne restait que deux noms sur la liste. Mina attendit avec ces deux personnes, bien que les ombres des bâtiments soient maintenant assez loin de l’autre côté de la route pour qu’ils se tiennent sous un auvent. Elle regarda vers la boutique. Son signe a été fait d’un mince morceau d’argent, qui est devenu sombre dès que le soleil l’a quitté. Au moment où elle pouvait voir le panneau à nouveau dans les lampadaires, le soleil était couché.

Mina recula lentement. La plus petite ombre qu’elle avait passée cet après-midi-là avait appartenu à une femme en fauteuil roulant qui avait eu trop chaud pour parler. Elle pensait à la femme et aux mains qui avaient déplacé les chaises. S’ils lui demandaient de remplacer l’ombre, elle pouvait payer par tranches ou travailler quelques soirs au magasin. Elle était encore en train de décider comment expliquer les dommages quand elle a vu le prêteur déverrouiller la porte de l’intérieur.

Sur le comptoir se trouvaient plusieurs paquets de papier, chacun marqué d’une sorte de lumière: midi, fin d’après-midi, le soleil faible avant la pluie. Un paquet était ouvert, et l’ombre s’y était glissée dans un petit coin sombre. Le prêteur a déclaré qu’une ombre pouvait généralement dire si elle était mise de côté pour la nuit ou cachée de la vue. Il a demandé à Mina de maintenir le paquet ouvert pendant qu’il allumait une lampe. Elle pouvait voir par la façon dont il préparait la lampe qu’il était sur le point de lui montrer quelque chose qu’il avait rarement vu lui-même.

Quand elle arriva enfin à la boutique, le soleil était couché. Elle s’attendait à payer une amende. Mais le prêteur lui montra une nouvelle ombre sur le mur. Elle était plus large que l’ancienne, seulement quand quelqu’un d’autre s’y abritait.

« Celle-là est à toi », dit-il.`,
    }),
  story('seventh-message', 'scienceFiction',
    {
      title: 'The Seventh Message',
      text: `On the research ship, a message to Earth took six hours to arrive. Rami sent six messages in his first week. Five were work reports. The sixth was to his daughter: “The bread here is terrible. I miss yours.”

Before breakfast the next day, the printer in the galley began to hum. It printed a recipe, then six photographs of his daughter’s hands mixing dough. In the last picture she had used a mug as a measuring cup. It was the blue mug he thought he had packed.

It had been twenty years since Rami learned to make bread. His older brother had taught him by standing on the other side of the table and taking the bowl away each time Rami tried to add more flour. On the ship, the air was dry, the flour came in flat paper sacks, and the water from the tap tasted faintly of metal. Nothing behaved as he remembered.

He set the bowl against the wall so it would not slide and used a plastic cup from the cupboard. His daughter had drawn a line halfway up the blue mug in one of the photographs. He measured the diameter of the plastic cup with two fingers and guessed where to put the line. The engineer who was having breakfast at the next table watched him for a while, then fetched a clean measuring cylinder from the laboratory. Rami said that seemed like cheating. The engineer said that using a mug was only a different kind of instrument.

They left the dough to rise beside a vent. Two hours later it had spread across the bottom of the bowl, but it was no taller than before. Rami thought the yeast was dead. The engineer pointed out that the air coming from the vent was cold. The ship had been running its night cycle for most of the morning to preserve power. There was a warm place by the window in the engine room, she said, though he would have to check with the people working there.

He carried the bowl downstairs. Nobody objected to the dough, but the chief mechanic said it would be a shame to leave it unattended. Every so often she took it off the shelf, turned it over, and put it back down. When someone told her it wasn't a machine, she asked them to explain why every person who walked past stopped to check whether it was working.

By late afternoon the dough had grown over the edge of the bowl. Rami cooked it while the galley was between meals. The smell crept under the sliding door. A geologist came in and said it smelled like a street in his hometown just before the shops opened. Another passenger admitted that she had been saving a packet of jam for an occasion but had not been able to find one.

Someone asked Rami whether the recipe had come from a book. He showed them the photographs. In the third one, his daughter had her sleeves rolled up in the way she used to do before painting signs for her school. He had been looking at the cup so intently that he had not noticed her hands. They no longer looked like a child's hands. He had last made bread with her when she was thirteen; she was twenty-one now.

He wanted to tell her that he had noticed. Instead, he wrote, “I used the same amount of water you did. You were right not to add more flour.” Then he deleted the message. Another photograph was a better way to answer hers. The person with the jam found a candle and the mechanic produced a mug from the engine room. They could not put an open flame near the instruments, so they set the candle in the mug without lighting it. Nobody asked if that defeated the point. They stood around the table while Rami waited for the camera on the ship's tablet to stop trying to focus on the window. Beyond the glass there was no view that would have told his daughter what they had been doing that day. He turned the camera back towards the table.

One of the mechanics first moved his hand out of the picture because it was covered with grease. Then he put it back next to the loaf. Rami's daughter would understand the picture better that way: her bread had ended up in the middle of people's working day. He thought about waiting until they could all stand straight and smile. By then the jam would be put away and there would be scarcely any loaf to photograph. He pressed the button while they were still reaching for it.

His seventh message home was another photograph. Four hands were reaching for bread; at the edge of the frame, a borrowed mug held a birthday candle.`,
    },
    {
      title: 'Le Septième Message',
      text: `À bord du vaisseau de recherche, un message mettait six heures à parvenir sur Terre. Rami en envoya six la première semaine. Les cinq premiers étaient des rapports. Le sixième était pour sa fille : « Le pain est mauvais, ici. Le tien me manque. »

Le lendemain, avant le petit-déjeuner, l’imprimante de la cuisine se mit à ronronner. Elle imprima une recette, puis six photos des mains de sa fille en train de pétrir. Sur la dernière, elle se servait d’un mug pour mesurer la farine. C’était le mug bleu qu’il croyait avoir emporté.

Rami avait appris à faire du pain vingt ans plus tôt. Son frère aîné se tenait de l’autre côté de la table et lui retirait le bol chaque fois qu’il voulait rajouter de la farine. Dans le vaisseau, l’air était sec, la farine arrivait dans des sacs en papier tout plats et l’eau du robinet avait un léger goût de métal. Rien ne se passait comme dans ses souvenirs.

Il a placé le bol contre le mur pour qu’il ne glisse pas et a utilisé une tasse en plastique de l’armoire. Sa fille avait tracé une ligne à mi-hauteur du mug bleu sur l’une des photographies. Il a mesuré le diamètre de la tasse en plastique avec deux doigts et a deviné où mettre la ligne. L’ingénieur qui prenait son petit déjeuner à la table suivante l’observa pendant un moment, puis alla chercher un cylindre de mesure propre au laboratoire. Rami a dit que cela semblait tricher. L’ingénieur a dit que l’utilisation d’une tasse n’était qu’un autre type d’instrument.

Ils ont quitté la pâte pour monter à côté d’un évent. Deux heures plus tard, il s’était répandu au fond du bol, mais il n’était pas plus grand qu’avant. Rami pensait que la levure était morte. L’ingénieur a fait remarquer que l’air provenant de l’évent était froid. Le navire avait effectué son cycle de nuit pendant la majeure partie de la matinée pour préserver l’énergie. Il y avait un endroit chaud près de la fenêtre dans la salle des machines, a-t-elle dit, bien qu’il doive vérifier avec les personnes qui y travaillaient.

Il a porté le bol en bas. Personne ne s’est opposé à la pâte, mais le mécanicien en chef a dit qu’il serait dommage de la laisser sans surveillance. De temps en temps, elle l’a retiré de l’étagère, l’a retourné et l’a remis. Quand quelqu’un lui a dit que ce n’était pas une machine, elle leur a demandé d’expliquer pourquoi chaque personne qui passait devant s’arrêtait pour vérifier si cela fonctionnait.

En fin d’après-midi, la pâte avait poussé sur le bord du bol. Rami l’a cuisiné pendant que la cuisine était entre les repas. L’odeur se glissa sous la porte coulissante. Un géologue est entré et a dit que cela sentait comme une rue dans sa ville natale juste avant l’ouverture des magasins. Une autre passagère a admis qu’elle avait gardé un paquet de confiture pour une occasion, mais qu’elle n’avait pas pu en trouver un.

Quelqu’un a demandé à Rami si la recette venait d’un livre. Il leur a montré les photos. Dans le troisième, sa fille avait les manches retroussées comme elle le faisait avant de peindre des panneaux pour son école. Il avait regardé la coupe si attentivement qu’il n’avait pas remarqué ses mains. Ils ne ressemblaient plus aux mains d’un enfant. Il avait fait du pain pour la dernière fois avec elle quand elle avait treize ans; elle avait maintenant vingt et un ans.

Il voulait lui dire qu’il avait remarqué. Au lieu de cela, il a écrit : « J’ai utilisé la même quantité d’eau que vous. Vous aviez raison de ne pas ajouter plus de farine. » Puis il a supprimé le message. Une autre photo était une meilleure façon de répondre à la sienne. La personne avec la confiture a trouvé une bougie et le mécanicien a produit une tasse de la salle des machines. Ils ne pouvaient pas mettre une flamme nue près des instruments, alors ils ont mis la bougie dans la tasse sans l’allumer. Personne ne s’est demandé si cela allait à l’encontre de ce point. Ils se tenaient autour de la table pendant que Rami attendait que la caméra sur la tablette du navire cesse d’essayer de se concentrer sur la fenêtre. Au-delà du verre, il n’y avait aucune vue qui aurait dit à sa fille ce qu’ils avaient fait ce jour-là. Il tourna la caméra vers la table.

L’un des mécaniciens a d’abord retiré sa main de l’image parce qu’elle était recouverte de graisse. Puis il le remit à côté de la miche. La fille de Rami comprendrait mieux l’image de cette façon: son pain avait fini au milieu de la journée de travail des gens. Il pensa attendre jusqu’à ce qu’ils puissent tous se tenir droit et sourire. D’ici là, la confiture serait mise de côté et il n’y aurait presque plus de pain à photographier. Il appuya sur le bouton alors qu’ils l’atteignaient encore.

Son septième message fut une photo. Quatre mains se tendaient vers le pain. Au bord de l’image, un mug emprunté servait de bougeoir.`,
    }),
  story('ink-stains', 'historical',
    {
      title: 'Ink Stains',
      text: `In 1911, Jeanne worked at a small printing shop. Her employer paid her to set the letters in their trays, but never let her write the notices. One winter evening the shop received a handwritten appeal: the river had risen, and families needed blankets.

The message had arrived after the last delivery of the evening. The man who brought it had ridden from a village downstream. Water ran off the hem of his coat and gathered beneath his boots while he unfolded the paper. He wanted fifty copies before dawn. The printer said that a paying order for a set of railway timetables had to be finished first. The man put three coins on the counter. They would not pay for fifty copies. He knew it and left them there anyway.

Jeanne could hear the machine striking the last of the timetables in the room behind her. Once the order was ready, there would be a heap of offcuts on the floor. They were too narrow for an ordinary notice but large enough for a few lines of type. She went to look and found that the smallest strips could be printed sideways. She asked the apprentice to put the dry ones in a box before he swept the rest into the bin.

The man had written down three places the water had reached. Jeanne could make out the school and the mill, but the third word might have been the name of a road or a family. Before he left, she caught him on the steps and asked him to say it aloud. It was the name of a farm. A woman had taken twelve people upstairs and sent him to town to find somewhere they could go. He had got across the bridge just before the council closed it. He did not know whether he would be allowed back.

Jeanne set the farm's name in the same size as the other two. Her employer would have put the mill first, because the mill paid to have notices printed every month. She printed the three places as they had come in the man's letter, then checked the spelling by reading the type in a small mirror. A narrow letter had slipped sideways. She pushed it back with a pin and made a trial impression on the blank side of a timetable.

The apprentice read the notice out loud. “Families need blankets,” he said, “but how will anyone know where to take them?” There was a place mentioned in the handwritten letter, but it was a warehouse across the bridge. The man had forgotten to change the address after the bridge was closed. Jeanne looked at the stack of railway orders, then at the door to the shop. The shop had a wide door. It was on the dry side of the river. If they put the parcels on the floor in the front room, the apprentice could label them without interrupting the next morning's work.

She knew that her employer would have asked the council first. By the time someone could go to the council clerk's house and wake him, the last baker would have locked his shop and the street lamps would have gone out. Jeanne lowered the form into the press. The apprentice held up the first sheet she ran through. It was a little darker on one side than the other. Together they adjusted the pressure and tried again.

They divided the notices into piles. The apprentice knew a woman who sold newspapers early in the morning. Jeanne knew the men who took the first cart to the market. Rather than go home, she waited for them by the loading door. She gave each of them some printed strips to hand out wherever they stopped. As the first cart pulled away, its driver asked her what he should do if someone had a spare mattress. “Bring it here,” she said, and opened the other half of the shop door.

By the time the office clock struck five, Jeanne's fingers were black at the tips. She tried to wash them in a basin and made the water so dark that she had to throw it away and fetch more. The apprentice asked why she did not go home now that the notices had gone out. Jeanne said she ought to be there if someone brought something before the shop opened. While she was speaking, a woman appeared at the window with two bundles tied together with string. Jeanne dried her hands on yesterday's newspaper and let her in.

By morning, the pavement was covered with bundles. Her employer looked at the address in his own window, then at the people waiting to unload a cart.

“Next time,” he said, “ask me before you put my shop on a notice.”

He handed Jeanne a pencil. “And put your name on the next one. They should know who wrote it.”`,
    },
    {
      title: 'Taches d’encre',
      text: `En 1911, Jeanne travaillait dans une petite imprimerie. Son patron la payait pour ranger les caractères dans les casses, mais il ne la laissait jamais rédiger les annonces. Un soir d’hiver, l’atelier reçut un appel à l’aide écrit à la main : la rivière avait débordé et des familles manquaient de couvertures.

Le message était arrivé après la dernière livraison de la soirée. Le messager venait à vélo d’un village en aval. L’eau dégoulinait de son manteau et formait une flaque sous ses bottes. Il voulait cinquante exemplaires avant l’aube. Le patron répondit qu’il fallait d’abord terminer une commande payée d’horaires de train. L’homme posa trois pièces sur le comptoir. Il savait qu’elles ne suffiraient pas, mais il les laissa quand même.

Jeanne pouvait entendre la machine frapper le dernier des horaires dans la pièce derrière elle. Une fois l’ordre prêt, il y aurait un tas de chutes sur le sol. Ils étaient trop étroits pour un avis ordinaire, mais assez grand pour quelques lignes de type. Elle est allée regarder et a constaté que les plus petites bandes pouvaient être imprimées sur le côté. Elle a demandé à l’apprenti de mettre les secs dans une boîte avant qu’il ne balaie le reste dans la poubelle.

L’homme avait écrit trois endroits où l’eau avait atteint. Jeanne pouvait distinguer l’école et le moulin, mais le troisième mot aurait pu être le nom d’une route ou d’une famille. Avant de partir, elle l’a attrapé sur les marches et lui a demandé de le dire à haute voix. C’était le nom d’une ferme. Une femme avait emmené douze personnes à l’étage et l’avait envoyé en ville pour trouver un endroit où elles pourraient aller. Il avait traversé le pont juste avant que le conseil ne le ferme. Il ne savait pas s’il serait autorisé à revenir.

Jeanne a mis le nom de la ferme dans la même taille que les deux autres. Son employeur aurait mis l’usine en premier, parce que l’usine a payé pour avoir des avis imprimés tous les mois. Elle imprima les trois endroits comme ils étaient venus dans la lettre de l’homme, puis vérifia l’orthographe en lisant le type dans un petit miroir. Une lettre étroite avait glissé sur le côté. Elle l’a repoussé avec une épingle et a fait une impression d’essai sur le côté blanc d’un calendrier.

L’apprenti lit l’avis à haute voix. « Les familles ont besoin de couvertures », a-t-il dit, « mais comment quelqu’un saura-t-il où les emmener ? » Il y avait un endroit mentionné dans la lettre manuscrite, mais c’était un entrepôt de l’autre côté du pont. L’homme avait oublié de changer d’adresse après la fermeture du pont. Jeanne regarda la pile des ordres de chemin de fer, puis la porte de la boutique. Le magasin avait une grande porte. C’était sur le côté sec de la rivière. S’ils mettent les colis par terre dans la pièce de devant, l’apprenti peut les étiqueter sans interrompre le travail du lendemain matin.

Elle savait que son employeur aurait d’abord demandé au conseil. Au moment où quelqu’un pourrait aller à la maison du greffier du conseil et le réveiller, le dernier boulanger aurait verrouillé son magasin et les lampadaires seraient sortis. Jeanne abaissa le formulaire dans la presse. L’apprentie souleva la première feuille qu’elle traversa. C’était un peu plus sombre d’un côté que de l’autre. Ensemble, ils ont ajusté la pression et essayé à nouveau.

Ils ont divisé les avis en piles. L’apprentie connaissait une femme qui vendait des journaux tôt le matin. Jeanne connaissait les hommes qui apportaient la première charrette au marché. Plutôt que de rentrer chez elle, elle les attendait près de la porte de chargement. Elle a donné à chacun d’eux des bandes imprimées à distribuer partout où ils se sont arrêtés. Lorsque le premier chariot s’est retiré, son chauffeur lui a demandé ce qu’il devait faire si quelqu’un avait un matelas de rechange. « Amenez-le ici », dit-elle, et elle ouvrit l’autre moitié de la porte du magasin.

Au moment où l’horloge du bureau sonnait cinq heures, les doigts de Jeanne étaient noirs à l’extrémité. Elle a essayé de les laver dans un bassin et a rendu l’eau si sombre qu’elle a dû la jeter et en chercher plus. L’apprentie a demandé pourquoi elle ne rentrait pas chez elle maintenant que les avis étaient sortis. Jeanne dit qu’elle devrait être là si quelqu’un apportait quelque chose avant l’ouverture de la boutique. Pendant qu’elle parlait, une femme est apparue à la fenêtre avec deux paquets attachés ensemble avec une ficelle. Jeanne a séché ses mains sur le journal d’hier et l’a laissée entrer.

Au matin, le trottoir était couvert de ballots. Le patron regarda l’adresse affichée dans sa vitrine, puis les gens qui attendaient pour décharger une charrette.

« La prochaine fois, demandez-moi avant de mettre mon adresse sur une annonce. »

Il tendit un crayon à Jeanne. « Et signez la prochaine. On doit savoir qui l’a écrite. »`,
    }),
  story('wrong-map', 'adventure',
    {
      title: 'The Wrong Side of the Map',
      text: `On the island, Davi found a map folded inside an old bottle. It led him past three stones and a crooked tree to a patch of bare sand. He dug until his hands hurt and found nothing but a broken spoon.

On his way home, rain soaked the map. When he held it up to the light, he saw faint lines on the back: a house, a well and the name of his grandmother. He took it to her.

She studied it for a long time. “My drawing,” she said. “I made it when my brother left the island. I wanted him to know how to find us if the paths changed.”

His grandmother used the back of a spoon to flatten the map. She started with the house. It had a chimney in the drawing, but the real house had never had one. Her brother had made fun of her for drawing it. She told him that it meant there would always be a fire for him, and he had promised that when he came back he would bring her a piece of coal from somewhere far away. That was the kind of promise people could make when they were children.

He had left at seventeen to work on ships. At first he sent letters addressed to their father. Later he sent postcards to her, with only a few words on each one because he thought the pictures said the rest. When their father moved the family to a different part of the island, she tried to draw the old route and the new one so that her brother would recognise the place he came from. She drew on the back of a treasure map he had made before leaving. She had put both drawings in the bottle while the ink dried, then lost the bottle when the kitchen flooded.

Davi showed her the spoon he had found. He had scraped sand off the handle and found a small letter cut into it. His grandmother turned it to the light, then got an identical spoon from a drawer. Their father had marked each child's spoon so there would be no argument at breakfast. Hers had a different letter. One evening the children had buried something by the crooked tree, but she could not remember whether they meant to dig it up next day or when they were old. They had spent so much time burying and hiding things that she could not remember which treasures were worth keeping.

“Did you ever send him another map?” asked Davi.

She said that she had tried writing the directions in a letter. Their father had been ill, and before the letter was finished it had become a message about hospital visiting hours, meals, and the cost of a ticket. Her brother replied that he could not leave the ship for another six weeks. By then the directions would have needed changing again. She was still waiting for a better occasion when both of them stopped writing.

Davi asked what her brother's address was. She brought him a postcard from a drawer and showed him the name of a small town by the port. They looked it up in the telephone directory and found a shop with the same street number. On the telephone the shopkeeper said the old rooms above it were still there and an islander used to rent the one with the large window. He gave Davi a forwarding address. It was a building a mile from the sea.

Before he went home, Davi asked his grandmother to draw the missing part of the route. She tried to draw the well and stopped. It had been filled in years earlier. On a second sheet she drew a bus shelter and the supermarket, and put a little cross where the well had been. She left enough space for him to mark where the paths now ran. Davi realised that a person could follow the new map without ever seeing the old house; he asked her to add it anyway. She drew it with the chimney again. Then she added a line for her brother, in the small writing she used to label jars: “The fire is still yours if you want it.” Davi put the drawing in his pocket beside the spoon and went out to find the shortest way to the post office.

On the way she passed the filled-in well and stopped to mark the bus shelter on her own copy. In the margin she wrote something that a stranger would not need but her great-uncle might want to know: the crooked tree was still there. He would be able to find it by the way the lowest branch pointed towards the sea. She almost added where she had found the spoon, then decided to send it in the envelope instead. If he remembered the letter on its handle, he could work out the rest for himself.

Davi filled the hole the next morning. Then he drew the new paths on the other side and sent the map to his great-uncle.`,
    },
    {
      title: 'Le Verso de la carte',
      text: `Sur l’île, Davi trouva une carte pliée dans une vieille bouteille. Elle le mena au-delà de trois pierres et d’un arbre tordu, jusqu’à une étendue de sable nu. Il creusa jusqu’à avoir mal aux mains et ne trouva qu’une cuillère cassée.

Sur le chemin du retour, la pluie trempa la carte. En la plaçant devant la lumière, il aperçut au verso des traits pâles : une maison, un puits et le nom de sa grand-mère. Il alla lui montrer sa découverte.

Elle examina la carte longtemps. « C’est moi qui l’ai dessinée quand mon frère a quitté l’île. Je voulais qu’il puisse nous retrouver si les chemins changeaient. »

Sa grand-mère aplatit la carte avec le dos d’une cuillère. Elle commença par la maison. Elle lui avait dessiné une cheminée, alors que la vraie n’en avait jamais eu. Son frère s’en était moqué. Elle lui avait répondu que cela voulait dire qu’il y aurait toujours un feu pour lui. Il avait promis de rapporter d’un pays lointain un morceau de charbon à son retour. C’était le genre de promesse que l’on pouvait faire quand on était enfant.

Il était parti à dix-sept ans pour travailler sur des navires. Au début, il envoya des lettres à son père. Plus tard, il lui a envoyé des cartes postales, avec seulement quelques mots sur chacune d’elles, car il pensait que les images disaient le reste. Lorsque leur père a déménagé la famille dans une autre partie de l’île, elle a essayé de dessiner l’ancienne route et la nouvelle afin que son frère reconnaisse l’endroit d’où il venait. Elle dessina sur le dos d’une carte au trésor qu’il avait faite avant de partir. Elle avait mis les deux dessins dans la bouteille pendant que l’encre séchait, puis avait perdu la bouteille lorsque la cuisine était inondée.

Davi lui montra la cuillère qu’il avait trouvée. Il avait gratté le sable de la poignée et avait trouvé une petite lettre coupée dedans. Sa grand-mère l’a tourné vers la lumière, puis a obtenu une cuillère identique d’un tiroir. Leur père avait marqué la cuillère de chaque enfant pour qu’il n’y ait pas de débat au petit déjeuner. La sienne avait une lettre différente. Un soir, les enfants avaient enterré quelque chose près de l’arbre tordu, mais elle ne se souvenait pas s’ils avaient l’intention de le déterrer le lendemain ou quand ils étaient vieux. Ils avaient passé tellement de temps à enterrer et à cacher des choses qu’elle ne se souvenait plus quels trésors valaient la peine d’être conservés.

« Lui avez-vous déjà envoyé une autre carte ? » demanda Davi.

Elle a dit qu’elle avait essayé d’écrire les instructions dans une lettre. Leur père était malade, et avant que la lettre ne fût terminée, c’était devenu un message sur les heures de visite à l’hôpital, les repas et le coût d’un billet. Son frère a répondu qu’il ne pouvait pas quitter le navire avant six semaines. D’ici là, les directions auraient dû changer à nouveau. Elle attendait toujours une meilleure occasion quand ils ont tous les deux cessé d’écrire.

Davi demanda quelle était l’adresse de son frère. Elle lui apporta une carte postale d’un tiroir et lui montra le nom d’une petite ville près du port. Ils l’ont cherché dans l’annuaire téléphonique et ont trouvé un magasin avec le même numéro de rue. Au téléphone, le commerçant a dit que les vieilles chambres au-dessus étaient toujours là et qu’un islandais louait celle avec la grande fenêtre. Il a donné une adresse à Davi. C’était un bâtiment à un kilomètre de la mer.

Avant de rentrer chez lui, Davi a demandé à sa grand-mère de dessiner la partie manquante de la route. Elle essaya de tirer le puits et s’arrêta. Il avait été comblé des années auparavant. Sur un second drap, elle dessina un abribus et le supermarché, et mit une petite croix là où le puits avait été. Elle lui laissa assez d’espace pour marquer l’endroit où les chemins couraient maintenant. Davi a réalisé qu’une personne pouvait suivre la nouvelle carte sans jamais voir l’ancienne maison; il lui a demandé de l’ajouter de toute façon. Elle le dessina de nouveau avec la cheminée. Puis elle a ajouté une ligne pour son frère, dans le petit écrit qu’elle avait l’habitude d’étiqueter des pots: "Le feu est toujours à vous si vous le voulez." Davi mit le dessin dans sa poche à côté de la cuillère et sortit pour trouver le chemin le plus court vers le bureau de poste.

Sur le chemin, elle a passé le puits rempli et s’est arrêtée pour marquer l’abribus sur sa propre copie. Dans la marge, elle écrivait quelque chose dont un étranger n’aurait pas besoin, mais son grand-oncle pourrait vouloir savoir: l’arbre tordu était toujours là. Il serait capable de le trouver par la manière dont la branche la plus basse pointait vers la mer. Elle a presque ajouté où elle avait trouvé la cuillère, puis a décidé de l’envoyer dans l’enveloppe à la place. S’il se souvenait de la lettre sur sa poignée, il pourrait travailler sur le reste pour lui-même.

Le lendemain, Davi reboucha son trou. Puis il dessina les nouveaux chemins de l’autre côté de la carte et l’envoya à son grand-oncle.`,
    }),
  story('blue-bowl', 'family',
    {
      title: 'The Blue Bowl',
      text: `Leila wanted to throw away her father’s chipped blue bowl. It took up space in a kitchen where nothing matched and where her father kept receipts from restaurants that had closed years ago. He asked her to leave it until Sunday.

On Sunday he put flour in it, added water without measuring, and waited for her to take the bowl with both hands. “Your mother used to say you could tell when the dough was right by the sound it made against the sides.”

Leila listened. At first she heard only the fridge. Then she heard the soft slap of the dough, and her father began to tell her a story she had never heard about the morning they bought the bowl.

Her father began with the bus. It had been late, which meant they had reached the market just as the stallholders were packing. Her mother wanted a small bowl for soup because the kitchen cupboard in their new flat was shallow. The stallholder had one small white bowl and one large blue one. The white bowl would have fitted. Her father had argued for it. Then he had seen her mother pick up the large bowl and close her eyes for a second, as if she could feel the weight of a piece of something she knew.

She was thinking about her own mother's kitchen. Her father had proposed that they go back for the white bowl on the following Saturday, after her mother had decided whether she really needed this one. Her mother pointed out that when you are poor you spend a lot of time going back for things. She put the blue bowl on the counter, counted out the coins, and asked the stallholder whether he could wrap it. He wrapped it in yesterday's newspaper and told them he had also just bought something too big for his flat. He did not say what it was, and they were too shy to ask.

The bowl took up a whole shelf in the cupboard. Her mother moved the plates to the table and began baking on Sundays because the new oven worked better than the stove. At first the bread was so heavy that they ate it with a knife and fork. Her father suggested changing the flour. Her mother said that when he started making bread he could change whatever he liked. The following Sunday she handed him the bowl and stood on the other side of the worktop, calling out the next step each time he hesitated.

Over the years, they made birthday cakes in the bowl and carried salads in it to their neighbours. A week before Leila was born, her father tried to use it to catch a leak under the sink. His wife discovered it just before the plumber arrived and replaced it with a bucket. The plumber asked why they had taken such care with a chipped bowl. Her father could not remember when the bowl had chipped; she was sure it was the day he had tried to make bread alone and put it down too hard on the stone worktop. They went on disagreeing about that afternoon for years.

Leila kneaded a little longer than she needed to. She had come to tidy the shelf because lately the kitchen made her nervous. There were things she could take out and put in the bin, and while she did that she could avoid talking about the things she could not change. She had not expected to find out that her mother ever bought something she could not fit in a cupboard. By the time Leila was old enough to notice, the bowl had its place and the plates had theirs. She had imagined that the kitchen had been arranged that way from the start.

Her father put the dough under a tea towel. While they waited, she asked him which of the old restaurant receipts mattered. He looked at them one by one. Most did not matter, he said, although he wanted to keep one for a place where she had once told the waiter he brought the wrong soup and then eaten it all. He asked her to read the small print because his eyes were tired. She read the prices aloud and he told her what they ordered. On the back of the only receipt they kept, she wrote the bread recipe in his words, including the part about listening.

When the bread was ready, Leila's father sliced the first piece in two. The ends had always been her mother's favourite. He laid them on a small plate and asked Leila whether she wanted one. She did. She had used to think that talking about her mother would make an afternoon harder, but the kitchen had become easier to be in while they talked. The bowl was soaking in the sink. Leila washed it before she left, and waited until it was dry to put it away.

The next time she cleared a shelf, she made room for it at the front.`,
    },
    {
      title: 'Le Bol bleu',
      text: `Leila voulait jeter le bol bleu ébréché de son père. Il prenait de la place dans une cuisine où rien n’était assorti et où son père gardait des tickets de restaurants fermés depuis des années. Il lui demanda de le laisser jusqu’à dimanche.

Dimanche, il y versa de la farine, ajouta de l’eau sans mesurer et attendit que Leila prenne le bol à deux mains. « Ta mère disait qu’on reconnaît une pâte prête au bruit qu’elle fait contre les parois. »

Leila écouta. Au début, elle n’entendit que le réfrigérateur. Puis elle perçut le bruit mou de la pâte, et son père lui raconta une histoire qu’elle ne connaissait pas sur le matin où ils avaient acheté le bol.

Son père commença par lui parler du bus. Il avait eu du retard et ils étaient arrivés au marché au moment où les marchands remballaient. Sa mère voulait un petit bol à soupe parce que le placard du nouvel appartement était peu profond. Le marchand avait un petit bol blanc et un grand bol bleu. Le blanc aurait tenu dans le placard, et son père avait plaidé en sa faveur. Puis il avait vu sa mère soulever le grand bol et fermer brièvement les yeux, comme si elle reconnaissait le poids d’un objet familier.

Elle pensait à la cuisine de sa mère. Son père avait proposé qu’ils reviennent pour le bol blanc le samedi suivant, après que sa mère eut décidé si elle en avait vraiment besoin. Sa mère a souligné que lorsque vous êtes pauvre, vous passez beaucoup de temps à revenir en arrière pour les choses. Elle mit le bol bleu sur le comptoir, compta les pièces de monnaie et demanda à l’étalier s’il pouvait l’envelopper. Il l’a enveloppé dans le journal d’hier et leur a dit qu’il venait d’acheter quelque chose de trop grand pour son appartement. Il n’a pas dit ce que c’était, et ils étaient trop timides pour demander.

Le bol a pris une étagère entière dans le placard. Sa mère a déplacé les assiettes vers la table et a commencé à cuire le dimanche parce que le nouveau four fonctionnait mieux que le poêle. Au début, le pain était si lourd qu’ils l’ont mangé avec un couteau et une fourchette. Son père lui proposa de changer la farine. Sa mère a dit que quand il a commencé à faire du pain, il pouvait changer ce qu’il voulait. Le dimanche suivant, elle lui tendit le bol et se tint de l’autre côté du plan de travail, appelant l’étape suivante chaque fois qu’il hésitait.

Au fil des ans, ils ont fait des gâteaux d’anniversaire dans le bol et y ont apporté des salades à leurs voisins. Une semaine avant la naissance de Leila, son père a essayé de l’utiliser pour attraper une fuite sous l’évier. Sa femme l’a découvert juste avant l’arrivée du plombier et l’a remplacé par un seau. Le plombier demanda pourquoi ils avaient pris tant de soin avec un bol ébréché. Son père ne se rappelait pas quand le bol avait été ébréché ; elle était sûre que c’était le jour où il avait essayé de faire du pain seul et de le poser trop fort sur le plan de travail en pierre. Ils ont continué à être en désaccord sur cet après-midi pendant des années.

Leila pétrit un peu plus longtemps qu’elle n’en avait besoin. Elle était venue ranger l’étagère parce que dernièrement la cuisine la rendait nerveuse. Il y avait des choses qu’elle pouvait sortir et mettre dans la poubelle, et pendant qu’elle le faisait, elle pouvait éviter de parler des choses qu’elle ne pouvait pas changer. Elle ne s’attendait pas à découvrir que sa mère avait jamais acheté quelque chose qu’elle ne pouvait pas mettre dans un placard. Au moment où Leila était assez âgée pour le remarquer, le bol avait sa place et les assiettes avaient la leur. Elle avait imaginé que la cuisine avait été aménagée de cette façon dès le début.

Son père a mis la pâte sous un torchon. Pendant qu’ils attendaient, elle lui demanda lequel des anciens reçus du restaurant importait. Il les regarda un par un. La plupart n’ont pas d’importance, dit-il, bien qu’il voulait en garder un pour un endroit où elle avait dit une fois au serveur qu’il avait apporté la mauvaise soupe et ensuite tout mangé. Il lui demanda de lire les petits caractères car ses yeux étaient fatigués. Elle a lu les prix à haute voix et il lui a dit ce qu’ils avaient commandé. Sur le dos du seul reçu qu’ils conservaient, elle a écrit la recette du pain dans ses mots, y compris la partie sur l’écoute.

Quand le pain fut prêt, le père de Leila coupa le premier morceau en deux. La fin avait toujours été la préférée de sa mère. Il les posa sur une petite assiette et demanda à Leila si elle en voulait une. Elle l’a fait. Elle avait l’habitude de penser que parler de sa mère rendrait un après-midi plus difficile, mais la cuisine était devenue plus facile à vivre pendant qu’ils parlaient. Le bol trempait dans l’évier. Leila le lava avant de partir, et attendit qu’il soit sec pour le ranger.

La fois suivante qu’elle rangea l’étagère, elle lui fit une place tout devant.`,
    }),
  story('lane-six', 'sports',
    {
      title: 'Lane Six',
      text: `A week before the school race, Malik started training in lane six. He had always run in lane one, where he could see everyone ahead of him. From the outside lane there was nobody to chase.

On race day someone had chalked a small star at the starting line. “My little brother,” said Jo, the runner beside him. “He says it’s for whoever needs it.”

Malik started too fast. At the bend his breath caught, and he heard his coach shouting the rhythm they had practised. He settled into it. When he finished, three runners were already across the line. For the first time, he had beaten his own best time.

The coach told Malik to walk to the gate and back before sitting down. He did as he was told, counting the tiles instead of looking at the scoreboard. All week he had imagined the race ending with a medal or with everybody pretending that only taking part mattered. He had not imagined the feeling that came with knowing he had done something better and still having three people ahead of him.

At the gate his father was speaking to a woman whose son had won. Malik slowed down. The woman said she would like to take a photograph of all the runners before they left, including the ones who had finished at the back. Her son did not want to stand in the centre of the picture. He had never won a race before, and somebody had shouted so loudly during the last few metres that he had thought the race was being stopped.

“You were the one in the outside lane,” the woman said to Malik. “How did you know when to speed up?”

Malik almost explained that he had done it at the wrong time. Instead, he tried to show her how the markings staggered the starts. He followed one of the white lines with his finger. From there, the advantage that had looked unfair from the stands looked like exactly the amount of track each runner needed. He had understood the explanation when the coach gave it at practice, but he understood it differently now that somebody had asked him to show them.

His coach was folding the stopwatches into a bag. Malik asked whether the time he had set counted if there had been a tailwind. She said there was always something to explain a time: wind, the kind of track, the hour of the day, what you ate before you ran. If he waited for a clean comparison, he would never be pleased with anything he did. Then she made him get his water bottle and told him to come back and help record the times before anybody rubbed them off.

He wrote down each name and number. One runner asked for a photograph of his time because his parents had missed the race. Another said, without much embarrassment, that she had come last and was going to run the same race again next year. Malik realised that each of them had a different reason to want the result written down, although only the first three had their names announced.

When he got to Jo's name, he found one figure uncertain. The coach went to check. While she was gone, Malik saw where the star had been written in the morning. The centre was almost gone, but the four end points remained clear. He remembered Jo's brother at the starting line, waving to everyone before the runners had been called. He had not asked which lane his sister was in. He had asked where people generally felt loneliest.

Jo came up the track to collect her jacket, carrying one shoe in her hand. A lace had broken on the bend; she had finished wearing the loose shoe because it seemed better to finish than to stop and remove it. Malik showed her what he had written. When the coach confirmed the missing figure, Jo tapped the page. “That’s a respectable time for one and a half shoes.”

Malik folded the time sheet and put an elastic around it so the wind could not take it. The boy who had won had gone to stand next to the runners by the gate, and the mother with the camera was calling them over. Malik held up a finger to say he would be there in a moment. He wanted to check that Jo had got her jacket and ask her about the star before they left.

She told him her brother had asked if the star had worked. Jo had said no, because she hadn't won. Then she had thought about it and told him she might have judged too soon. “We can say it worked for you,” she said. Malik looked back towards the starting line. He had noticed the star without ever standing on it, and it had made him speak to the runner next to him. He said her brother should decide for himself whether that was how a star was supposed to work.

They walked back together and rubbed the star off the track. Next time, Jo said, her brother could put it in a different lane.`,
    },
    {
      title: 'Couloir six',
      text: `Une semaine avant la course de l’école, Malik commença à s’entraîner dans le couloir six. Il avait toujours couru dans le premier couloir, d’où il voyait tous les autres devant lui. Dans le couloir extérieur, il n’avait personne à rattraper.

Le jour de la course, quelqu’un avait tracé une petite étoile à la craie sur la ligne de départ. « C’est mon petit frère, dit Jo, la coureuse à côté de lui. Il dit qu’elle est pour la personne qui en a besoin. »

Malik partit trop vite. Dans le virage, le souffle lui manqua et il entendit son entraîneur lui crier le rythme qu’ils avaient travaillé. Il reprit sa cadence. Trois coureurs avaient déjà franchi la ligne, mais Malik avait battu son propre record.

L’entraîneuse demanda à Malik d’aller jusqu’au portail et de revenir avant de s’asseoir. Il obéit en comptant les dalles plutôt qu’en regardant le tableau des résultats. Toute la semaine, il s’était imaginé finir la course avec une médaille, ou entendre tout le monde dire que l’essentiel était de participer. Il n’avait pas imaginé ce que cela ferait de savoir qu’il avait progressé tout en voyant trois coureurs devant lui.

A la porte, son père parlait à une femme dont le fils avait gagné. Malik ralentit. La femme a dit qu’elle aimerait prendre une photo de tous les coureurs avant leur départ, y compris ceux qui avaient terminé à l’arrière. Son fils ne voulait pas se tenir au centre de la photo. Il n’avait jamais gagné une course auparavant, et quelqu’un avait crié si fort au cours des derniers mètres qu’il avait pensé que la course était arrêtée.

« C’est toi qui étais sur la couloir extérieur », dit la femme à Malik. « Comment as-tu su quand accélérer ? »

Malik a presque expliqué qu’il l’avait fait au mauvais moment. Au lieu de cela, il a essayé de lui montrer comment les marques ont décalé les départs. Il suivit une des lignes blanches avec son doigt. À partir de là, l’avantage qui avait semblé injuste dans les tribunes ressemblait exactement à la quantité de piste dont chaque coureur avait besoin. Il avait compris l’explication quand l’entraîneur l’a donnée à l’entraînement, mais il l’a comprise différemment maintenant que quelqu’un lui avait demandé de les montrer.

Son entraîneur pliait les chronomètres dans un sac. Malik demanda si l’heure qu’il avait fixée comptait s’il y avait eu un vent arrière. Elle a dit qu’il y avait toujours quelque chose à expliquer à un moment: le vent, le type de piste, l’heure de la journée, ce que vous avez mangé avant de courir. S’il attendait une comparaison nette, il ne serait jamais satisfait de tout ce qu’il faisait. Puis elle lui a fait prendre sa bouteille d’eau et lui a dit de revenir et d’aider à enregistrer les temps avant que quelqu’un ne les frotte.

Il a écrit chaque nom et chaque numéro. Un coureur a demandé une photo de son temps parce que ses parents avaient manqué la course. Une autre a dit, sans trop d’embarras, qu’elle était arrivée la dernière et qu’elle allait courir la même course l’année prochaine. Malik s’est rendu compte que chacun d’entre eux avait une raison différente de vouloir que le résultat soit écrit, bien que seuls les trois premiers aient eu leurs noms annoncés.

Quand il est arrivé au nom de Jo, il a trouvé un personnage incertain. Le coach est allé vérifier. Alors qu’elle était partie, Malik a vu où l’étoile avait été écrite le matin. Le centre avait presque disparu, mais les quatre points d’arrivée restaient clairs. Il se souvint du frère de Jo à la ligne de départ, faisant signe à tout le monde avant que les coureurs aient été appelés. Il n’avait pas demandé dans quelle voie se trouvait sa sœur. Il avait demandé où les gens se sentaient généralement les plus seuls.

Jo remonta la piste pour récupérer sa veste, portant une chaussure à la main. Une dentelle s’était cassée sur le coude; elle avait fini de porter la chaussure lâche parce qu’il semblait préférable de finir que de s’arrêter et de l’enlever. Malik lui montra ce qu’il avait écrit. Lorsque l’entraîneur a confirmé le chiffre manquant, Jo a tapé sur la page. "C’est un moment respectable pour une chaussure et demie."

Malik a plié la feuille de temps et a mis un élastique autour de lui pour que le vent ne puisse pas le supporter. Le garçon qui avait gagné était allé se tenir à côté des coureurs près de la porte, et la mère avec la caméra les appelait. Malik leva un doigt pour dire qu’il serait là dans un instant. Il voulait vérifier que Jo avait eu sa veste et lui poser des questions sur la star avant leur départ.

Elle lui a dit que son frère lui avait demandé si la star avait travaillé. Jo avait dit non, parce qu’elle n’avait pas gagné. Elle y avait réfléchi et lui avait dit qu’elle aurait peut-être jugé trop tôt. « Nous pouvons dire que cela a fonctionné pour vous », a-t-elle dit. Malik regarda en arrière vers la ligne de départ. Il avait remarqué l’étoile sans jamais se tenir dessus, et cela l’avait fait parler au coureur à côté de lui. Il a dit que son frère devrait décider par lui-même si c’était ainsi qu’une étoile était censée fonctionner.

Ensemble, ils effacèrent l’étoile. La prochaine fois, Jo dit que son frère pourrait la dessiner dans un autre couloir.`,
    }),
  story('return-ticket', 'travel',
    {
      title: 'The Return Ticket',
      text: `At the bus station in Faro, Bea bought a ticket for the last bus to the coast. When she showed it to the driver, he shook his head. She had asked for a return ticket but taken the one for the opposite direction.

“Where does this one go?” she asked.

“To a village where the café closes at six,” he said. “My mother makes the cakes.”

Bea could have waited until morning. Instead, she climbed aboard.

The driver sold her a ticket on board and told her not to worry about it. It was the same price whichever way she went. Usually, he added, people going to the coast sat on the left, because that was where the water first appeared. Where they were going, either side would do. Bea sat on the right so she could see the places where people climbed on and off.

At the first stop a woman got on with a box of seedlings, which she set on the floor beside Bea. The woman said that the soil at home was too salty for the plants she loved and that the woman in the next village had agreed to take them. She got off before Bea could ask what they were. The smell they left behind reminded Bea of the tomatoes her father used to grow in cans. She had spent most of her trip taking pictures of places she had been told to see; she opened her notebook and wrote down the smell.

The bus waited at a junction while a flock of sheep passed. A girl near the front asked when they would move. The driver said he could try asking the sheep, but they had already agreed amongst themselves how long it would take. When the road was clear he drove more slowly, because one lamb had been left on the far side and was running to catch up. Bea did not take her phone out. It had stopped raining, and through a wet patch on the window she could see the field where the flock was gathering. The lamb ran straight past the others to find its mother.

Her guidebook described the village in two lines. There was a square, it said, and a café, which closed early. The book listed the village after several beaches, under a heading about rainy days. Bea tried to think of a place near her own home that might appear in a guidebook that way. There was a town where she used to change buses as a child, and she remembered the people at the stop much better than the view. One man had advised her to put a dried bean in each shoe if she was nervous about getting on the right bus. She had laughed and asked why. He said it would give her something else to think about.

At the last stop the girl from the front got off with a bag of oranges. She gave Bea one from the top because Bea had helped her get the bag down from the rack. The fruit was warm on one side. Bea kept it in her pocket. There were five benches in the square, which was much smaller than the photograph in the guidebook had led her to expect. The café door was shut. One table remained outside and a broom stood propped against the wall.

By the time she arrived, the café was closed, but the driver’s mother was sweeping the pavement. She brought out two slices of almond cake and asked Bea to help carry in the chairs.

After they carried in the chairs, the driver's mother asked what Bea had missed by coming there. Bea told her she had planned to walk along the coast before dark and find the place where the lighthouse could be seen from the road. The woman thought for a while. She had been to that lighthouse once, but the smell of the sea was stronger than the view. Then she broke off a piece of the edge of her cake and said that Bea could have a second slice if she stayed to hear about her mother's village. It was a small place even further inland, where as far as she knew the buses did not go at all. Bea took out her notebook again, this time to write down the names of the people who lived there.

The mother's account of her childhood was interrupted by a woman coming to borrow a baking tin. They carried on talking while she opened two cupboards, rejected a tin with a leaking base, and found an older one that still fitted inside the lid of her shopping basket. Bea watched long enough to understand how people got to know each other there. They talked because they needed things, and because there was time between needing them and taking them home. She asked if she could stay upstairs that night, and the café owner offered her a blanket for the cold.

The next morning, Bea bought another ticket. This time she checked the destination twice, then slipped the wrong ticket inside her guidebook.`,
    },
    {
      title: 'Le Billet de retour',
      text: `À la gare routière de Faro, Bea acheta un billet pour le dernier bus vers la côte. Lorsqu’elle le montra au chauffeur, il secoua la tête. Elle avait demandé un aller-retour, mais le billet qu’elle avait pris indiquait la direction opposée.

« Où va celui-ci ? » demanda-t-elle.

« Dans un village où le café ferme à six heures. C’est ma mère qui fait les gâteaux. »

Bea aurait pu attendre le lendemain. Elle monta dans le bus.

Le chauffeur lui vendit un billet à bord et lui dit de ne pas s’en faire. Le prix était le même dans les deux directions. D’habitude, ajouta-t-il, les gens qui allaient vers la côte s’asseyaient à gauche, là où la mer apparaissait en premier. Sur leur trajet, les deux côtés se valaient. Bea choisit la droite pour voir où les voyageurs montaient et descendaient.

Au premier arrêt, une femme monta avec une boîte de plantules, qu’elle posa sur le sol à côté de Bea. La femme a dit que le sol à la maison était trop salé pour les plantes qu’elle aimait et que la femme du village voisin avait accepté de les prendre. Elle est descendue avant que Bea puisse demander ce qu’ils étaient. L’odeur qu’ils laissaient derrière eux rappelait à Bea les tomates que son père avait l’habitude de cultiver dans des boîtes de conserve. Elle avait passé la plus grande partie de son voyage à prendre des photos d’endroits qu’on lui avait dit de voir; elle ouvrit son carnet et écrivit l’odeur.

Le bus attendait à un carrefour pendant qu’un troupeau de moutons passait. Une fille près du front a demandé quand ils se déplaceraient. Le chauffeur a dit qu’il pouvait essayer de demander aux moutons, mais ils avaient déjà convenu entre eux combien de temps cela prendrait. Quand la route était dégagée, il conduisait plus lentement, car un agneau avait été laissé de l’autre côté et courait pour rattraper son retard. Bea n’a pas sorti son téléphone. Il avait cessé de pleuvoir, et à travers une tache humide sur la fenêtre, elle pouvait voir le champ où le troupeau se rassemblait. L’agneau a couru droit devant les autres pour trouver sa mère.

Son guide décrit le village en deux lignes. Il y avait une place, disait-on, et un café, qui fermait tôt. Le livre a énuméré le village après plusieurs plages, sous une rubrique sur les jours de pluie. Bea a essayé de penser à un endroit près de sa propre maison qui pourrait apparaître dans un guide de cette façon. Il y avait une ville où elle avait l’habitude de changer de bus quand elle était enfant, et elle se souvenait des gens à l’arrêt beaucoup mieux que la vue. Un homme lui avait conseillé de mettre une fève séchée dans chaque chaussure si elle était nerveuse à l’idée de monter dans le bon bus. Elle avait ri et demandé pourquoi. Il a dit que ça lui donnerait autre chose à penser.

Au dernier arrêt, la fille du front est descendue avec un sac d’oranges. Elle en a donné un à Bea parce que Bea l’avait aidée à faire descendre le sac du rack. Le fruit était chaud d’un côté. Bea le gardait dans sa poche. Il y avait cinq bancs sur la place, ce qui était beaucoup plus petit que la photographie dans le guide l’avait amenée à s’attendre. La porte du café était fermée. Une table est restée à l’extérieur et un balai était appuyé contre le mur.

À son arrivée, le café était fermé, mais la mère du chauffeur balayait le trottoir. Elle sortit deux parts de gâteau aux amandes et demanda à Bea de l’aider à rentrer les chaises.

Après qu’ils aient porté dans les chaises, la mère du chauffeur a demandé ce que Bea avait manqué en venant là. Bea lui a dit qu’elle avait prévu de marcher le long de la côte avant la tombée de la nuit et de trouver l’endroit où le phare pouvait être vu de la route. La femme réfléchit un moment. Elle avait déjà été à ce phare, mais l’odeur de la mer était plus forte que la vue. Puis elle a cassé un morceau du bord de son gâteau et a dit que Bea pourrait avoir une deuxième tranche si elle restait pour entendre parler du village de sa mère. C’était un petit endroit encore plus à l’intérieur des terres, où, à sa connaissance, les bus ne allaient pas du tout. Bea sortit à nouveau son carnet, cette fois pour écrire les noms des personnes qui y vivaient.

Le récit de sa mère sur son enfance fut interrompu par une femme qui venait emprunter une boîte de cuisson. Ils continuèrent à parler pendant qu’elle ouvrait deux placards, rejetait une boîte d’étain avec une base qui fuyait et en trouvait une plus ancienne qui tenait toujours dans le couvercle de son panier. Bea a regardé assez longtemps pour comprendre comment les gens ont appris à se connaître. Ils ont parlé parce qu’ils avaient besoin de choses, et parce qu’il y avait du temps entre avoir besoin d’eux et les ramener à la maison. Elle a demandé si elle pouvait rester à l’étage cette nuit-là, et le propriétaire du café lui a offert une couverture pour le froid.

Le lendemain matin, Bea acheta un autre billet. Cette fois, elle vérifia deux fois la destination, puis glissa le mauvais billet dans son guide de voyage.`,
    }),
  story('two-kites', 'friendship',
    {
      title: 'Two Kites',
      text: `Tom and Amara built kites from the same sheet of paper. Tom painted his gold; Amara drew a map of the park on hers. When Tom’s kite climbed higher, he asked for more string. Amara thought the wind was getting too strong, but he let the whole roll go. The string snapped.

They searched until the park closed. Tom wanted to go home. Amara pointed to a gold triangle caught in the fence, and together they pulled it free.

Before he took the scissors to the kite, Tom had spent a long time trying to think of a different repair. The paper left on the kitchen table was too heavy. Newspaper would work if he glued two layers together, but he could see where the dark letters would show through the paint. His kite had been the first one in the air that afternoon. If he cut it up, he would have to make another before they could go back to the park.

Amara was still wearing her shoes. She was sitting on the back step, waiting for her father to come and fetch her. She had not said anything about the torn map, although Tom knew what the smallest marks on it were. The curved line near the top was the path where they had found a squirrel's nest. Two dots by the corner were the windows of the caretaker's shed. Amara had drawn the gate open because she hated it when parks were shown with the gates closed, as if nobody was meant to go inside.

Tom carried the scissors outside and asked if she minded losing one corner of the map. She said she had already lost it. The tear went straight through the place where she had drawn the playground, but she could draw it again next time. What she minded was that he had run after the gold kite without looking to see if she was following. She had caught her own kite on the fence because she had tried to hold both rolls of string at once.

“I thought yours was safe,” Tom said.

“I told you it wasn’t.”

He remembered something Amara had said about the wind. He had heard it while staring up at the string and assumed she would be as pleased as he was when the kite climbed. They sat quietly for a while, looking at the brown mark on his knee where he had run into a puddle. He wanted to tell her that the sky had looked so large through that thin gold paper that he had forgotten about everything else. It was true, but it was not the thing she needed to hear first.

He asked her to show him where the paper had torn. They spread her kite on the step. In daylight it was easy to see that the tear had started at a place where the frame was too tight. They loosened the string and put a book on one edge to hold it down. Amara fetched the glue and showed Tom how to make the patch extend beyond the end of the tear. He wanted to use the whole strip. She cut it in two and set aside the other piece for the next time either of them needed it.

After they had put the kite back together, they made a plan for taking it out again. They would both bring a roll of string. One person would watch the kite and the other would watch people walking behind them. If the wind got too strong, neither of them wanted to have to say “I told you so,” so they agreed to stop whenever one of them said “tree.” It was a word they could both shout without sounding cross.

Amara's father pulled up outside and tapped the horn. She did not move at first. She looked at the patch from the left, where it caught the light, and from the right, where it looked like a window into the kite Tom had made. Then she asked if he had any paint left. He opened the little tin and brought her the brush he had washed and left to dry beside the sink.

Before Amara's father had time to tap the horn again, she painted a gold corner on the map. Tom brought her a piece of string they could tie around the frame so the new patch would hold while the glue dried. When they tried to explain to her father why it had taken them so long, he held the kite up to the light and saw the new mark. He asked whether they had found a new place in the park. Amara turned the kite so he could see which way the path ran. She pointed to the gold patch and waited for Tom to notice what it was.

“That’s the fence,” she said. “Now we’ll know where to look.”`,
    },
    {
      title: 'Deux Cerfs-volants',
      text: `Tom et Amara fabriquèrent deux cerfs-volants dans la même feuille de papier. Tom peignit le sien en doré ; Amara dessina le plan du parc sur le sien. Quand le cerf-volant de Tom monta plus haut, il réclama davantage de fil. Amara trouvait le vent trop fort, mais il déroula toute la bobine. Le fil cassa.

Ils cherchèrent jusqu’à la fermeture du parc. Tom voulait rentrer. Amara aperçut un triangle doré pris dans le grillage et, ensemble, ils le dégagèrent.

Avant de prendre les ciseaux, Tom avait longtemps cherché une autre façon de réparer le cerf-volant. Le papier qui restait sur la table de la cuisine était trop lourd. Deux couches de papier journal auraient convenu, mais les lettres noires se verraient sous la peinture. Son cerf-volant avait été le premier à décoller cet après-midi-là. S’il le découpait, il devrait en refaire un avant de retourner au parc.

Amara portait toujours ses chaussures. Elle était assise sur la marche arrière, attendant que son père vienne la chercher. Elle n’avait rien dit sur la carte déchirée, bien que Tom savait quelles étaient les plus petites marques. La ligne courbe près du sommet était le chemin où ils avaient trouvé un nid d’écureuil. Deux points par le coin étaient les fenêtres du hangar du gardien. Amara avait ouvert la porte parce qu’elle détestait que les parcs soient montrés avec les portes fermées, comme si personne n’était censé y entrer.

Tom a porté les ciseaux à l’extérieur et a demandé si elle pensait perdre un coin de la carte. Elle a dit qu’elle l’avait déjà perdu. La larme traversa directement l’endroit où elle avait dessiné le terrain de jeu, mais elle pouvait le dessiner à nouveau la prochaine fois. Ce qui l’inquiétait, c’était qu’il avait couru après le cerf-volant d’or sans chercher à voir si elle le suivait. Elle avait attrapé son propre cerf-volant sur la clôture parce qu’elle avait essayé de tenir les deux rouleaux de ficelle à la fois.

« Je croyais que le tien ne risquait rien », dit Tom.

« Je t’avais dit que ce n’était pas le cas. »

Il se souvint de quelque chose qu’Amara avait dit au sujet du vent. Il l’avait entendu en regardant la corde et supposait qu’elle serait aussi heureuse que lui lorsque le cerf-volant a grimpé. Ils se sont assis tranquillement pendant un moment, en regardant la marque brune sur son genou où il avait couru dans une flaque d’eau. Il voulait lui dire que le ciel avait semblé si grand à travers ce mince papier d’or qu’il avait oublié tout le reste. C’était vrai, mais ce n’était pas ce qu’elle avait besoin d’entendre en premier.

Il lui demanda de lui montrer où le journal s’était déchiré. Ils étendirent son cerf-volant sur la marche. En plein jour, il était facile de voir que la déchirure avait commencé à un endroit où le cadre était trop serré. Et ils se mirent à écrire un livre sur le dos. Amara a récupéré la colle et a montré à Tom comment faire en sorte que le patch s’étende au-delà de la fin de la larme. Il voulait utiliser tout le strip. Elle le coupa en deux et mit de côté l’autre pièce pour la prochaine fois que l’un ou l’autre en avait besoin.

Après avoir remis le cerf-volant ensemble, ils ont fait un plan pour le sortir à nouveau. Les deux apporteraient un rouleau de ficelle. Une personne regardait le cerf-volant et l’autre regardait les gens marcher derrière eux. Si le vent devenait trop fort, aucun d’eux ne voulait avoir à dire « Je te l’avais dit », alors ils ont accepté d’arrêter chaque fois que l’un d’eux disait « arbre ». C’était un mot qu’ils pouvaient tous les deux crier sans sonner de croix.

Le père d’Amara s’est arrêté dehors et a tapé sur la corne. Elle n’a pas bougé au début. Elle regarda le patch de la gauche, où il capturait la lumière, et de la droite, où il ressemblait à une fenêtre sur le cerf-volant que Tom avait fabriqué. Elle lui demanda s’il lui restait de la peinture. Il ouvrit la petite boîte et lui apporta le pinceau qu’il avait lavé et laissé sécher à côté de l’évier.

Avant que le père d’Amara ait eu le temps de taper à nouveau sur la corne, elle a peint un coin en or sur la carte. Tom lui a apporté un morceau de ficelle qu’ils pouvaient attacher autour du cadre afin que le nouveau patch tienne pendant que la colle sèche. Quand ils ont essayé d’expliquer à son père pourquoi il leur avait fallu si longtemps, il a tenu le cerf-volant à la lumière et a vu la nouvelle marque. Il a demandé s’ils avaient trouvé une nouvelle place dans le parc. Amara tourna le cerf-volant pour qu’il puisse voir dans quel sens le chemin courait. Elle montra du doigt la pièce d’or et attendit que Tom s’en aperçoive.

« C’est le grillage. Maintenant, on saura où chercher. »`,
    }),
  story('dark-house', 'suspense',
    {
      title: 'The Light in the Empty House',
      text: `Eli was locking his bicycle when a light flashed in the empty house across the road. The house had stood vacant for months. He counted three flashes, a pause, then three more.

Eli had first walked past the house on the way back from the swimming pool. The estate agent's sign had been there since the winter. In February a storm had turned it so it faced the wall. Nobody had turned it back until that morning. He remembered the sign because he used it to check that he had turned down the right street at the end of his ride, when the other houses all looked the same.

At first he wondered whether the flashing came from a television. The gap between the flashes seemed too regular. He looked in through the garden fence, but the front curtains were drawn. A woman walking a dog slowed down and asked whether he had lost something. Eli said he thought there might be someone in the house. The woman said she had seen the caretaker earlier, near the church. She offered to stay while he called, and then the dog sat down by the gate and refused to leave.

The caretaker came with the keys in one hand and the corner of his dinner napkin tucked into his coat. He turned on the hall light. Behind the door was a pile of messages the estate agent had taken down while she was showing the house. She had written the phone numbers on the back of a plan of the ground floor; the caretaker rang one of them. A prospective buyer answered and said she had left soon after the viewing because she had a bus to catch. The agent had stayed behind to check something the buyer had asked about the cellar.

The caretaker found the door at the back of the kitchen. An old latch had slipped into place. On the inside, where a handle should have been, there was a square hole and a little mark in the paint. He had removed the handle to repair it, then forgotten to put a note on the door. He told the woman across the road to ring his office and ask the joiner to bring the handle. From outside the house, he could hear the agent trying to push something against the door.

“Please stop pushing,” he called. “I need to see what the latch is doing.”

For a few seconds the house became completely quiet. Then the dog barked, and the voice from inside asked whether that was a dog. The woman holding the dog answered that it was, and asked whether the agent was hurt. She was tired and cold but unhurt. She had been standing on two boxes to get the torch near enough to the small window. One of the boxes had collapsed, and she had not dared climb back up. Eli went to the side of the house and found the window. It opened outwards but was too narrow for her to get through, even with a ladder. He asked her to move away from it while the caretaker worked on the door.

The joiner arrived carrying a toolbox. She looked at the latch, asked the caretaker why he had left the door unfinished, and then opened it within a minute. The agent stood in the doorway blinking away the light. The dog strained to get into the hall. While the agent drank some water, Eli asked why she had kept making groups of three flashes. She said she did not know a signal and had only wanted to make a pattern long enough to notice. Eli had assumed she knew exactly what she was doing. It pleased him that she had been making it up as she went along, because he had been doing the same thing. He took his bicycle back to the street and found his jacket still hanging from the handlebars, wet all along the sleeves.

Before the caretaker left, he asked Eli to write down his number so that the agent could thank him in the morning if she wanted. Eli did, on the edge of the plan where the agent had written the earlier messages. It was the only square of paper still blank. He added a drawing of three short lines, then stopped because he could not think how to draw the pause. He left a space. The woman with the dog looked at the paper and said there had been just enough of a space for anyone to notice. When Eli got home he tried the same pattern with the light in the hall. His brother came to see whether something was wrong. Eli told him what had happened, and his brother switched the light on and off three times to say that he understood.

The next week, the house had a new tenant—and a spare key with the caretaker.`,
    },
    {
      title: 'Une Lumière dans la maison vide',
      text: `Eli attachait son vélo quand une lumière clignota dans la maison vide d’en face. Personne n’y habitait depuis des mois. Il compta trois éclats, une pause, puis trois autres.

Eli était passé devant la maison pour la première fois en rentrant de la piscine. Le panneau de l’agence était là depuis l’hiver. En février, une tempête l’avait tourné vers le mur. Personne ne l’avait remis en place avant ce matin. Eli s’en souvenait bien : à la fin de son trajet à vélo, quand toutes les maisons lui paraissaient semblables, ce panneau lui permettait de vérifier qu’il avait pris la bonne rue.

Au début, il se demanda si le flash provenait d’une télévision. L’écart entre les éclairs semblait trop régulier. Il regarda à travers la clôture du jardin, mais les rideaux avant étaient tirés. Une femme qui promenait un chien a ralenti et a demandé s’il avait perdu quelque chose. Eli a dit qu’il pensait qu’il pourrait y avoir quelqu’un dans la maison. La femme a dit qu’elle avait vu le gardien plus tôt, près de l’église. Elle a offert de rester pendant qu’il appelait, puis le chien s’est assis près de la porte et a refusé de partir.

Le gardien est venu avec les clés dans une main et le coin de sa serviette de table caché dans son manteau. Il alluma la lumière du hall. Derrière la porte se trouvait une pile de messages que l’agente immobilière avait pris alors qu’elle montrait la maison. Elle avait écrit les numéros de téléphone au dos d’un plan du rez-de-chaussée ; le gardien sonna l’un d’eux. Un acheteur potentiel a répondu et a dit qu’elle était partie peu de temps après la visite parce qu’elle avait un bus à attraper. L’agent était resté pour vérifier quelque chose que l’acheteur avait demandé à propos de la cave.

Le gardien a trouvé la porte à l’arrière de la cuisine. Un vieux loquet s’était mis en place. A l’intérieur, où une poignée aurait dû être, il y avait un trou carré et une petite marque dans la peinture. Il avait enlevé la poignée pour la réparer, puis avait oublié de mettre une note sur la porte. Il a dit à la femme de l’autre côté de la route de sonner son bureau et de demander au menuisier d’apporter la poignée. De l’extérieur de la maison, il pouvait entendre l’agent essayer de pousser quelque chose contre la porte.

"Arrêtez de pousser", a-t-il appelé. « J’ai besoin de voir ce que fait le loquet. »

Pendant quelques secondes, la maison est devenue complètement calme. Puis le chien a aboyé, et la voix de l’intérieur a demandé si c’était un chien. La femme tenant le chien a répondu que c’était le cas et a demandé si l’agent était blessé. Elle était fatiguée et froide mais indemne. Elle était debout sur deux boîtes pour approcher suffisamment la torche de la petite fenêtre. Une des boîtes s’était effondrée, et elle n’avait pas osé remonter. Eli est allé sur le côté de la maison et a trouvé la fenêtre. Il s’ouvrait vers l’extérieur mais était trop étroit pour qu’elle puisse passer, même avec une échelle. Il lui a demandé de s’en éloigner pendant que le gardien travaillait sur la porte.

Le menuisier est arrivé avec une boîte à outils. Elle regarda le loquet, demanda au gardien pourquoi il avait laissé la porte inachevée, puis l’ouvrit en une minute. L’agent se tenait dans la porte clignotant loin de la lumière. Le chien s’efforça d’entrer dans le hall. Alors que l’agent buvait de l’eau, Eli a demandé pourquoi elle avait continué à faire des groupes de trois flashs. Elle a dit qu’elle ne connaissait pas un signal et avait seulement voulu faire un motif assez longtemps pour remarquer. Eli avait supposé qu’elle savait exactement ce qu’elle faisait. Cela lui plaisait qu’elle l’ait inventé au fur et à mesure, parce qu’il avait fait la même chose. Il a ramené son vélo dans la rue et a trouvé sa veste encore suspendue au guidon, mouillée tout le long des manches.

Avant que le gardien ne parte, il a demandé à Eli d’écrire son numéro afin que l’agent puisse le remercier le matin si elle le voulait. Eli a fait, sur le bord du plan où l’agent avait écrit les messages précédents. C’était le seul carré de papier encore vierge. Il a ajouté un dessin de trois courtes lignes, puis s’est arrêté parce qu’il ne pouvait pas penser comment dessiner la pause. Il a laissé un espace. La femme avec le chien a regardé le papier et a dit qu’il y avait juste assez d’espace pour que quelqu’un le remarque. Quand Eli est rentré à la maison, il a essayé le même modèle avec la lumière dans le hall. Son frère est venu voir si quelque chose n’allait pas. Eli lui raconta ce qui s’était passé, et son frère alluma et éteignit la lumière trois fois pour lui dire qu’il comprenait.

La semaine suivante, la maison avait un nouveau locataire, et le gardien, une clé de secours.`,
    }),
  story('one-minute-late', 'romance',
    {
      title: 'One Minute Late',
      text: `At the cooking class, Omar always arrived one minute late. The only seat left was next to Elise. She began setting out a second apron before he arrived, although she told herself it was only to save time.

One evening he was ten minutes early. Elise came in and found him at a different table. Before she could say anything, he explained that the last class was coming up and he wanted to practise sitting somewhere else, so he wouldn’t miss the old seat so much.

“Would you miss the seat,” she asked, “or the person next to it?”

He laughed, then made the chef’s first mistake of the evening by putting sugar in the soup. They went for dinner afterwards.

The waitress brought two menus and a little dish of olives. Omar reached for an olive, then asked whether Elise preferred a table by the window. She said the table they had was fine. It was near the kitchen and every time somebody opened the door they could hear the cooks calling to one another. The sound reminded both of them of the class before they had got to know anyone by name.

They had started in October. Elise had gone because her sister told her that if she knew how to make one good dinner she would stop buying sandwiches on the way home. Omar had gone because he had been given a large pan when he moved and had never used it. They had both paid for the entire course, so neither of them could pretend, on the evening of the sugar incident, that they had come only for this one lesson.

Elise told him she had noticed when he was early. She had also noticed when he stopped bringing his enormous backpack, which used to take up the space where they were meant to put their mixing bowls. He told her he had moved closer and did not need to carry his work clothes around. He added that it meant he could get to class on time, so for a few weeks he had waited outside until the last person had gone in. He had wanted to give her the chance to sit somewhere else if she preferred.

“I thought you were struggling with the buses,” she said.

“I was. At the beginning.”

The main dishes arrived. Omar had ordered fish, and Elise something with lentils. After they had eaten a little, she told him that she had been offered a place on a training course in another city. It would last four months. She had applied before they met and had spent the evening trying to decide if it would be fair to tell him, as if they had agreed on something that could be broken before either of them knew what it was.

Omar asked when she would be leaving. “Two weeks after the last class,” she said. “That’s why I almost didn’t come this evening.”

He put his fork down. For someone who worked with timetables, he said, she gave people surprisingly little time to get used to an idea. Then he asked the name of the city and wrote it in the margin of the receipt. It was one he had always meant to visit, which she thought was an obvious lie until he told her the name of a tiny museum that closed three months each year because it was privately owned. She knew the place. It was near her new flat.

They spent longer in the restaurant than either had planned. While the waitress stacked the unused chairs, they worked out when they could see each other after the course ended. No promises were made about the months after that. Omar was going to come for one weekend, and Elise would show him the museum if it was open. If it was closed, she said, they could find a recipe they both knew and find out whether they could cook it in a different kitchen.

At the station she took the earlier train because she had work in the morning. He stood on the platform with both aprons folded under his arm. She wrote to him as the train pulled away to make sure he knew she had taken home the sugar, which the teacher had let her keep after she helped him clean the pan. He replied that if all else failed they could open a sweet soup shop. She laughed loudly enough that the man across the aisle lowered his newspaper.

She kept the receipt from the restaurant tucked inside her wallet. During her four months away there were times when it looked like an ordinary bill and times when she took it out to read the name of the city, written twice because the pen had run out in the middle of the first attempt. The museum was open on the weekend Omar visited. They stayed for twenty minutes, then went back to her flat to cook dinner. He arrived one minute late. Elise had borrowed a second apron, so she was ready.

Neither of them mentioned the soup again, until they were choosing a date for their wedding.`,
    },
    {
      title: 'Une Minute de retard',
      text: `Au cours de cuisine, Omar arrivait toujours avec une minute de retard. La seule place libre était à côté d’Élise. Elle prit l’habitude de préparer un deuxième tablier avant son arrivée, en se disant que c’était seulement pour gagner du temps.

Un soir, il arriva avec dix minutes d’avance. Élise entra et le trouva à une autre table. Il lui expliqua que le dernier cours approchait. Il voulait s’habituer à une autre place pour que l’ancienne lui manque moins.

« C’est la place qui te manquerait, ou la personne d’à côté ? »

Il se mit à rire, puis fit la première erreur de la soirée : il mit du sucre dans la soupe. Ils allèrent dîner ensemble après le cours.

La serveuse apporta deux cartes et une coupelle d’olives. Omar prit une olive, puis demanda à Élise si elle préférait une table près de la fenêtre. Celle qu’ils avaient lui convenait. Ils étaient près de la cuisine. Chaque fois que la porte s’ouvrait, ils entendaient les cuisiniers s’interpeller. Cela leur rappelait le début du cours, quand ils ne connaissaient encore le prénom de personne.

Ils avaient commencé en octobre. Élise s’était inscrite parce que sa sœur lui avait dit que si elle savait comment préparer un bon dîner, elle arrêterait d’acheter des sandwichs sur le chemin du retour. Omar s’était inscrit parce qu’on lui avait donné une grande casserole quand il avait déménagé et qu’il ne l’avait jamais utilisée. Ils avaient tous les deux payé la totalité des cours, de sorte qu’aucun d’eux ne pouvait prétendre, le soir de l’incident du sucre, qu’ils n’étaient venus que pour cette seule leçon.

Élise lui a dit qu’elle avait remarqué quand il était tôt. Elle avait également remarqué quand il avait cessé d’apporter son énorme sac à dos, qui prenait l’espace où ils étaient censés mettre leurs bols de mélange. Il lui a dit qu’il s’était rapproché et qu’il n’avait pas besoin de porter ses vêtements de travail. Il a ajouté que cela signifiait qu’il pouvait se rendre en classe à l’heure, alors pendant quelques semaines, il avait attendu dehors jusqu’à ce que la dernière personne soit entrée. Il voulait lui donner la chance de s’asseoir ailleurs si elle préférait.

« Je croyais que tu avais du mal avec les bus », dit-elle.

« Oui, au début. »

Les plats principaux sont arrivés. Omar avait commandé du poisson, et Élise quelque chose avec des lentilles. Après qu’ils eurent mangé un peu, elle lui dit qu’on lui avait offert une place dans un cours de formation dans une autre ville. Elle durerait quatre mois. Elle avait fait sa demande avant qu’ils ne se rencontrent et avait passé la soirée à essayer de décider s’il serait juste de lui dire, comme s’ils s’étaient mis d’accord sur quelque chose qui pourrait être brisé avant que l’un ou l’autre d’entre eux ne sache ce que c’était.

Omar lui demanda quand elle partirait. « Deux semaines après le dernier cours », a-t-elle dit. « C’est pour ça que j’ai failli ne pas venir ce soir. »

Il a baissé sa fourchette. Pour quelqu’un qui a travaillé avec des horaires, dit-il, elle a donné aux gens étonnamment peu de temps pour s’habituer à une idée. Puis il demanda le nom de la ville et l’écrivit en marge du reçu. C’était une ville qu’il avait toujours voulu visiter. Elle pensa qu’il inventait jusqu’à ce qu’il lui dise le nom d’un petit musée qui fermait trois mois par an parce qu’il était une propriété privée. Elle connaissait l’endroit. C’était près de son nouvel appartement.

Ils ont passé plus de temps dans le restaurant que prévu. Pendant que la serveuse empilait les chaises inutilisées, ils cherchèrent quand ils pourraient se revoir après la fin du cours. Aucune promesse n’a été faite sur les mois qui ont suivi. Omar allait venir pour un week-end, et Élise lui montrerait le musée s’il était ouvert. Si le musée était fermé, dit-elle, ils pourraient trouver une recette qu’ils connaissaient tous les deux et savoir s’ils pouvaient la cuisiner dans une cuisine différente.

À la gare, elle a pris le premier train parce qu’elle avait du travail le matin. Il se tenait sur le quai avec les deux tabliers pliés sous son bras. Elle lui a écrit alors que le train s’éloignait pour s’assurer qu’il savait qu’elle avait ramené le sucre à la maison, que le professeur lui avait laissé garder après l’avoir aidé à nettoyer la casserole. Il a répondu que si tout le reste échouait, ils pourraient ouvrir un magasin de soupe sucrée. Elle rit assez fort pour que l’homme de l’autre côté de l’allée baisse son journal.

Elle gardait le reçu du restaurant caché dans son portefeuille. Pendant ses quatre mois d’absence, il y avait des moments où cela ressemblait à une simple addition et des moments où elle l’a pris pour lire le nom de la ville, écrit deux fois parce que le stylo n’écrivait plus au milieu de la première tentative. Le musée était ouvert le week-end où Omar est venu. Ils sont restés vingt minutes, puis sont retournés à son appartement pour préparer le dîner. Il est arrivé une minute en retard. Élise avait emprunté un deuxième tablier, alors elle était prête.

Ils ne reparlèrent de la soupe que le jour où ils fixèrent la date de leur mariage.`,
    }),
  story('wrong-audience', 'comedy',
    {
      title: 'The Wrong Audience',
      text: `Nadia had rehearsed her speech about growing tomatoes for three weeks. When she arrived at the town hall, the usher showed her into a room of people in evening clothes. She took the microphone and began talking about the dangers of watering too much.

Halfway through her speech she noticed the banner: Annual Amateur Magic Competition. Too late to retreat, she planted a seed in a pot and placed a second pot on the table. From the second she raised a ripe tomato.

“This,” she said, “takes eleven weeks.”

The room applauded. A magician in the front row asked how she had done it. Nadia showed him the label from the market, still stuck to the bottom.

Nadia had the wrong room because both events had asked for a table and a microphone. The usher was standing between the two doors with a list that said only “tables” on one side and “microphones” on the other. When Nadia arrived carrying two pots and a bag, he saw the lids on the pots and thought she must be hiding something. He pointed to the competition room and asked whether she needed an assistant. She said she could manage on her own, as she had practised in front of a mirror. This confirmed his impression.

On the other side of the hall, the gardening club had decorated their room with seed packets and labels. They were waiting for a woman to show them how to make tomatoes grow in pots when there was barely room for a chair on the balcony. Nadia lived in a flat with a balcony only just big enough for one chair. She had brought a second pot to show how to plant two varieties side by side. She had bought the ripe tomato because hers were still green, and she wanted to show people what to expect in a few weeks.

When the photographer across the hall tried to take a picture of the winner, she moved the trophy out of the way. “I haven’t won anything,” she said. The woman behind the camera said that she had won a small silver cup and the admiration of several people who had never seen anyone do a trick without pretending it was a trick. The chairman of the competition told Nadia that he had spent forty years making bouquets appear from his sleeves and nobody had ever asked him how much water they needed.

The gardener who ran the other event came to find her. He tapped on the door and asked whether anybody had seen a woman with tomato plants. The chairman asked if it was part of the illusion that she would be collected by a real gardener. The gardener thought about this, then took off his name badge to see whether he had accidentally put on one that said “Assistant.” He had not. Nadia got up to follow him and found the usher standing in the aisle, looking as if he was waiting for a complaint. She gave him one of the tomato plants and asked him to look after it until the following year.

In the gardening room the first person to speak was a man from a retirement home who wanted to know whether two people could share the work of watering one plant. Nadia said yes, as long as they agreed which of them was going to water it each day. A woman at the back wrote that down. Several others took a photograph of the green tomatoes, which were much smaller than the one Nadia had held up in the competition. She told them that the biggest mistake people made was to give the plants more water after seeing a photograph of a big ripe tomato. The plants grew at their own pace, she said; her demonstration at the other event had been the exception.

Before she left she gave away the ripe tomato. The gardener promised to put it in a salad for the next meeting. Someone asked whether they should call ahead to see which room they would be using. Nadia said they should, unless they wanted to make the salad appear from a hat. Then she carried the silver cup out through the double doors. The magician who had asked how the trick worked was waiting there with a plant care leaflet. He asked how long it would take him to grow a tomato on his windowsill. Nadia said eleven weeks if he was patient. He looked genuinely relieved. He had thought it would take a talent he did not have.

On the pavement outside, the usher held his tomato plant as carefully as somebody might hold a trophy that could break. He asked Nadia whether she was coming back to the hall the following month. She said she was, and would look for the right room. He promised to write a name on each of the doors next time. Then he asked if she would teach him another trick. Nadia said she knew how to make three pots fit on a balcony that only had space for two. He guessed that the third pot stood on the chair. She said he was ready for the competition.

Nadia went home with an empty tomato pot, a trophy for originality, and an invitation to come back the following year.`,
    },
    {
      title: 'Le Mauvais Public',
      text: `Nadia répétait depuis trois semaines son exposé sur la culture des tomates. À la mairie, l’agent d’accueil la conduisit dans une salle où tout le monde était en tenue de soirée. Elle prit le micro et commença à expliquer les dangers d’un arrosage excessif.

Au milieu de son discours, elle remarqua la banderole : Concours annuel de magie amateur. Trop tard pour reculer. Elle planta une graine dans un pot et en posa un deuxième sur la table. Du second pot, elle sortit une tomate mûre.

« Ça, annonça-t-elle, prend onze semaines. »

La salle applaudit. Un magicien du premier rang demanda comment elle avait fait. Nadia lui montra l’étiquette du marché, encore collée dessous.

Nadia s’était trompée de salle parce que les deux événements avaient demandé une table et un micro. L’agent d’accueil se tenait entre les portes avec une liste qui indiquait seulement « tables » d’un côté et « micros » de l’autre. En voyant Nadia arriver avec deux pots et un sac, il remarqua les couvercles et crut qu’elle cachait quelque chose. Il lui montra la salle du concours et lui demanda si elle avait besoin d’un assistant. Elle répondit qu’elle avait répété devant un miroir et se débrouillerait seule. Cela le conforta dans son idée.

De l’autre côté de la salle, le club de jardinage avait décoré leur chambre avec des paquets de graines et des étiquettes. Ils attendaient qu’une femme leur montre comment faire pousser des tomates dans des pots alors qu’il y avait à peine de la place pour une chaise sur le balcon. Nadia vivait dans un appartement avec un balcon juste assez grand pour une chaise. Elle avait apporté un deuxième pot pour montrer comment planter deux variétés côte à côte. Elle avait acheté la tomate mûre parce que la sienne était encore verte, et elle voulait montrer aux gens à quoi s’attendre dans quelques semaines.

Lorsque la photographe de l’autre côté du couloir a essayé de prendre une photo du gagnant, elle a déplacé le trophée hors du chemin. « Je n’ai rien gagné », dit-elle. La femme derrière la caméra a dit qu’elle avait gagné une petite coupe d’argent et l’admiration de plusieurs personnes qui n’avaient jamais vu personne faire un tour sans prétendre que c’était un tour. Le président du concours a dit à Nadia qu’il avait passé quarante ans à faire apparaître des bouquets dans ses manches et que personne ne lui avait jamais demandé combien d’eau ils avaient besoin.

Le jardinier qui a couru l’autre événement est venu la trouver. Il tapota sur la porte et demanda si quelqu’un avait vu une femme avec des plants de tomates. Le président a demandé si cela faisait partie de l’illusion qu’elle serait recueillie par un vrai jardinier. Le jardinier y a réfléchi, puis a enlevé son badge pour voir s’il en avait accidentellement enfilé un qui disait «Assistant». Il n’avait pas. Nadia se leva pour le suivre et trouva l’huissier debout dans l’allée, regardant comme s’il attendait une plainte. Elle lui donna un des plants de tomate et lui demanda de s’en occuper jusqu’à l’année suivante.

Dans la salle de jardinage, la première personne à parler était un homme d’une maison de retraite qui voulait savoir si deux personnes pouvaient partager le travail d’arrosage d’une plante. Nadia a dit oui, tant qu’ils étaient d’accord pour savoir lequel d’entre eux allait l’arroser chaque jour. Une femme à l’arrière a écrit cela. Plusieurs autres ont pris une photo des tomates vertes, qui étaient beaucoup plus petites que celle que Nadia avait tenue dans la compétition. Elle leur a dit que la plus grande erreur des gens était de donner plus d’eau aux plantes après avoir vu une photo d’une grosse tomate mûre. Les plantes poussaient à leur propre rythme, dit-elle; sa démonstration à l’autre événement avait été l’exception.

Avant de partir, elle a donné la tomate mûre. Le jardinier a promis de le mettre dans une salade pour la prochaine réunion. Quelqu’un a demandé s’ils devaient appeler à l’avance pour voir quelle pièce ils utiliseraient. Nadia a dit qu’ils devraient, à moins qu’ils ne veuillent faire apparaître la salade d’un chapeau. Puis elle sortit la coupe d’argent par les doubles portes. Le magicien qui avait demandé comment fonctionnait le truc attendait là avec un dépliant de soins des plantes. Il lui demanda combien de temps il lui faudrait pour faire pousser une tomate sur son rebord de fenêtre. Nadia a dit onze semaines s’il était patient. Il avait l’air vraiment soulagé. Il pensait qu’il lui faudrait un talent qu’il n’avait pas.

Sur le trottoir à l’extérieur, l’huissier tenait son plant de tomate aussi soigneusement que quelqu’un pourrait tenir un trophée qui pourrait se briser. Il demanda à Nadia si elle reviendrait dans la salle le mois suivant. Elle a dit qu’elle l’était, et qu’elle chercherait la bonne pièce. Il a promis d’écrire un nom sur chacune des portes la prochaine fois. Puis il lui demanda si elle allait lui apprendre un autre truc. Nadia a dit qu’elle savait comment faire tenir trois pots sur un balcon qui n’avait de l’espace que pour deux. Il a deviné que le troisième pot se tenait sur la chaise. Il a dit qu’il était prêt pour la compétition.

Nadia rentra chez elle avec un pot vide, un trophée d’originalité et une invitation pour l’année suivante.`,
    }),
  story('night-garden', 'children',
    {
      title: 'The Night Garden',
      text: `Suri wanted to see who was eating the lettuce. She drew a sign: Please leave some for breakfast. Then she sat on the step with a torch and a blanket.

A snail came out from under a pot. It climbed one leaf, took one tiny bite, and carried on across the garden. Suri followed it to the wall, where she found a row of young snails hiding from the dry wind.

The next day she left a lettuce leaf near the wall and invited her little brother to watch. He brought a magnifying glass. They were so busy looking at the snails’ eyes that they forgot to check the vegetables.

Suri's little brother was called Niko. He usually lost interest in the garden before he had both shoes on, but the magnifying glass made a difference. He could see stripes on the snails' shells, and faint marks where they had once been much smaller. He looked at his own hands for similar marks. Suri told him his fingernails had lines because he was alive and growing, although she had no idea whether snails had ever thought about such things.

The larger snail began to creep back towards the pots. Niko moved a piece of bark so it could get through. The snail put its head out and touched the bark very gently, then went over it anyway. “It didn't need me to help,” he said. Suri said it had allowed him to help, which was almost the same as needing him. The next snail went under the bark and stayed there, so they left the piece between the pots and the wall, where it could be a path or a roof.

Their mother called them to wash their hands. On the way in Niko saw a row of holes in a leaf and said it must have been the snails. Their mother took the leaf to the back door and held it to the light. A little caterpillar was lying beside one of the holes. Niko had wanted to blame the snails for the holes because he had seen one eating. Now that they knew there were other creatures in the garden, Suri suggested they make a list of the things they could find.

They went out with a notebook and a pencil. They drew the caterpillar, a beetle and something that ran so quickly they could only draw a line where it had been. One drawing was of Niko's thumb, which was covering half of what Suri was trying to see. They crossed it out, but Niko still counted it in the list because his thumb was alive and it had been in the garden.

After a while they noticed that the little lettuce leaf under the wall had disappeared. Niko went to fetch the whole head of lettuce in its place. Suri stopped him. “We were going to have some,” she said. They put down one more leaf and picked the rest for their mother. She showed them how to cut the outside leaves so that the plant would keep growing. That let them make a new sign with two arrows: pick here for the kitchen, leave the middle to grow.

The following morning, a line of slime ran across the sign. It made the letters shine like silver. Niko said it looked as if the snail had written back. Suri said a snail would not know which way an arrow pointed, but that the snail might have noticed the leaf and remembered where it had been. They set the sign on the path and decided to see whether it would come back.

They waited under the table while their mother washed the lettuce, so that she would not catch them spying through the kitchen door. A cold drop of water fell on Niko's nose. He thought of a joke about being watered like a plant and told it so many times that Suri stopped laughing, then began to laugh again because he had not stopped. The two of them could see their mother going to the garden to pick up the notebook they had left there. She found their first sign on the step. They watched her read it, turn it over, and carry it back to the kitchen.

Niko wanted to ask their mother what she did with things she found in the garden. Suri said she used some of them in her cooking. They made another list to show her that some things were better left where they were. Niko put snails and his thumb at the top. Suri added the old bark and the shiny line on the sign. When they took the list to the kitchen, the table was already laid. Their mother read it with great attention and asked if there was anything on it that they would be willing to try for breakfast.

At breakfast their mother served a salad. Inside the bowl was Suri’s sign. Her brother turned it over and wrote: Please leave some for lunch.`,
    },
    {
      title: 'Le Jardin de nuit',
      text: `Suri voulait savoir qui mangeait la laitue. Elle dessina une pancarte : Laissez-en pour le petit-déjeuner, s’il vous plaît. Puis elle s’assit sur la marche avec une lampe et une couverture.

Un escargot sortit de dessous un pot. Il grimpa sur une feuille, en croqua un minuscule morceau et poursuivit son chemin. Suri le suivit jusqu’au mur, où une rangée de petits escargots s’abritait du vent sec.

Le lendemain, elle posa une feuille de laitue près du mur et invita son petit frère à observer les escargots. Il apporta une loupe. Ils regardèrent leurs yeux avec tant d’attention qu’ils oublièrent les légumes.

Le petit frère de Suri s’appelait Niko. D’ordinaire, le jardin cessait de l’intéresser avant même qu’il ait fini de mettre ses chaussures, mais la loupe changeait tout. Il distinguait les rayures sur les coquilles et les fines marques laissées quand les escargots étaient plus petits. Il chercha des marques semblables sur ses mains. Suri lui dit que ses ongles avaient des lignes parce qu’il était vivant et qu’il grandissait, même si elle ne savait pas du tout si les escargots se posaient ce genre de questions.

Le plus gros escargot a commencé à remonter vers les pots. Niko a déplacé un morceau d’écorce pour qu’il puisse passer. L’escargot a sorti sa tête et a touché l’écorce très doucement, puis l’a quand même survolée. « Il n’avait pas besoin que je l’aide », a-t-il dit. Suri a dit qu’il lui avait permis d’aider, ce qui était presque la même chose que d’avoir besoin de lui. L’escargot suivant est allé sous l’écorce et est resté là, donc ils ont laissé la pièce entre les pots et le mur, où il pourrait être un chemin ou un toit.

Leur mère les a appelés à se laver les mains. Sur le chemin à Niko a vu une rangée de trous dans une feuille et a dit que ce devait être les escargots. Leur mère a pris la feuille à la porte arrière et l’a tenue à la lumière. Une petite chenille gisait à côté d’un des trous. Niko avait voulu blâmer les escargots pour les trous parce qu’il en avait vu un manger. Maintenant qu’ils savaient qu’il y avait d’autres créatures dans le jardin, Suri leur a suggéré de faire une liste des choses qu’ils pouvaient trouver.

Ils sont sortis avec un cahier et un crayon. Ils dessinèrent la chenille, un coléoptère et quelque chose qui courait si vite qu’ils ne pouvaient que tracer une ligne là où elle avait été. Un dessin était du pouce de Niko, qui couvrait la moitié de ce que Suri essayait de voir. Ils l’ont rayé, mais Niko l’a toujours compté dans la liste parce que son pouce était vivant et qu’il avait été dans le jardin.

Après un certain temps, ils ont remarqué que la petite feuille de laitue sous le mur avait disparu. Niko est allé chercher toute la tête de laitue à sa place. Suri l’arrêta. « On voulait en manger aussi », dit-elle. Ils ont mis une feuille de plus et ont pris le reste pour leur mère. Elle leur a montré comment couper les feuilles extérieures pour que la plante continue de croître. Cela leur a permis de faire un nouveau signe avec deux flèches: choisissez ici pour la cuisine, laissez le milieu pour grandir.

Le lendemain matin, une ligne de slime traversa le panneau. Les lettres brillaient comme de l’argent. Niko a dit qu’il semblait que l’escargot avait écrit en retour. Suri a dit qu’un escargot ne saurait pas dans quel sens une flèche pointait, mais que l’escargot aurait pu remarquer la feuille et se rappeler où elle avait été. Ils ont mis le signe sur le chemin et ont décidé de voir s’il reviendrait.

Ils ont attendu sous la table pendant que leur mère lavait la laitue, afin qu’elle ne les surprenne pas en train d’espionner à travers la porte de la cuisine. Une goutte d’eau froide tomba sur le nez de Niko. Il a pensé à une blague sur le fait d’être arrosé comme une plante et l’a dit tant de fois que Suri a cessé de rire, puis a recommencé à rire parce qu’il ne s’était pas arrêté. Tous deux pouvaient voir leur mère aller au jardin prendre le carnet qu’ils avaient laissé là. Elle a trouvé son premier signe sur le pas. Ils l’ont regardée le lire, le retourner et le ramener à la cuisine.

Niko voulait demander à leur mère ce qu’elle faisait des choses qu’elle trouvait dans le jardin. Suri a dit qu’elle en avait utilisé dans sa cuisine. Ils ont fait une autre liste pour lui montrer que certaines choses étaient mieux laissées là où elles étaient. Niko a mis des escargots et son pouce au sommet. Suri ajouta la vieille écorce et la ligne brillante sur le panneau. Quand ils ont pris la liste à la cuisine, la table était déjà posée. Leur mère le lut avec beaucoup d’attention et demanda s’il y avait quelque chose qu’ils seraient prêts à essayer pour le petit déjeuner.

Au petit-déjeuner, leur mère servit une salade. Dans le bol se trouvait la pancarte. Le frère la retourna et écrivit : Laissez-en pour le déjeuner, s’il vous plaît.`,
    }),
  story('empty-frame', 'mystery',
    {
      title: 'The Empty Frame',
      text: `On the first day of the exhibition, the centre of the wall was empty. The label beneath it read: “A Portrait of the Person Who Carries the Keys.” Mira, who carried the museum keys, thought someone was making fun of her.

A visitor stopped in front of the empty place. She asked Mira what the portrait looked like. Mira explained that the artist had missed the opening and nobody knew.

“Would you mind if I came back tomorrow?” asked the visitor. She was carrying a sketchbook.

The next day she brought a drawing of Mira opening the museum door. Over the following week more drawings appeared, including one by a child who drew the keys twice as large as Mira.

Before the exhibition opened, Mira had made a list of the objects that belonged on each wall. The list named twenty-six works. The empty place was number twenty-seven, added in different ink. She had thought there would be another delivery, and when the gallery was full she had not gone back to check the list. The artist's assistant had kept the blank frame in position while Mira swept around the ladder. She remembered him asking whether he ought to leave the frame a little further from the other pictures, so that there would be room to get close to it.

The first drawing brought people to the wall because it looked familiar. Everyone who came into the gallery had seen the double doors, though most had not seen Mira open them. In the drawing she was holding the door with her shoulder while looking out through the gap. She asked the woman why she had chosen that moment. The woman said the face was not the most important thing. It was important that you could tell somebody else was about to come in.

The child brought her drawing after school. She said she used to think the keys were for locking visitors out when the gallery was full. Her mother had told her they were also used to open the store cupboard when they needed a folding chair, and the drawer where the spare paper was kept. The girl wanted to draw each key, so Mira put the ring down on the counter and waited while she counted them. There were fifteen. The child said that was too many and drew six big ones instead.

Other people drew things besides the keys. A retired teacher drew the time on the clock just before opening. A young man drew the window where Mira sat to eat her sandwiches. One woman made a drawing from memory and got the shape of the door entirely wrong, but the blue chair near the entrance was right. The girl who had drawn the keys moved the woman's drawing a little higher on the wall so nobody would bump it with a bag.

Mira still wanted to know what the artist had originally intended. She sent an email to the address on the exhibition flyer. The assistant replied that the artist was staying with her sister and would come on the final afternoon. He added one sentence: “You needn’t wait to use the frame.” Mira took the drawing of the door down and tried it inside the frame. It was too small and left a wide gap at the bottom. She put the drawing back and used the frame for a sheet on which visitors could write something they had noticed about the gallery that day.

People noticed a smell of wet coats; a tile whose design was different from all the others; a person who stood by the window and seemed to be waiting for someone. Mira wrote a note of her own. She said that the keys were heaviest just before the exhibition opened and lightest when somebody held the door for her. Then she went to the office to make tea for a volunteer who had been standing by the stairs for an hour.

On the last afternoon, there was no room in the frame for another sheet. The child with the big keys came back to collect her drawing. She decided to leave it until the doors closed, because a visitor was looking at it and she wanted to see what he wrote. Mira was waiting by the entrance when a woman came up the steps with the assistant and a small packet. She recognised the woman from the flyer. For a moment Mira thought the packet would contain the missing work. It held a box of drawing pins.

Mira offered the woman a spare drawing pin and showed her the rules on the noticeboard. Drawings were to be collected at closing. Anything people did not want to take would be kept in a flat box in the office. The artist asked Mira which drawing she was going to keep. Mira pointed to the notes, including her own. She would keep the sheets of things people had noticed, she said, because somebody would be opening the same door after she was gone and it would be good for that person to know what people saw when they came in.

On the final day, the artist arrived. “Good,” she said, looking at the wall. “I wondered who would finish it.”`,
    },
    {
      title: 'Le Cadre vide',
      text: `Le premier jour de l’exposition, le centre du mur était vide. L’étiquette indiquait : « Portrait de la personne qui porte les clés. » Mira, qui portait les clés du musée, crut qu’on se moquait d’elle.

Une visiteuse s’arrêta devant l’emplacement vide. Elle demanda à quoi ressemblait le portrait. Mira lui expliqua que l’artiste avait manqué le vernissage et que personne ne le savait.

« Puis-je revenir demain ? » demanda la visiteuse. Elle tenait un carnet de croquis.

Le lendemain, elle apporta un dessin de Mira ouvrant la porte du musée. D’autres dessins apparurent au cours de la semaine. Sur celui d’un enfant, les clés étaient deux fois plus grandes que Mira.

Avant l’ouverture, Mira avait noté toutes les œuvres prévues sur chaque mur. La liste en comptait vingt-six. L’emplacement vide portait le numéro vingt-sept, ajouté avec une autre encre. Mira avait cru qu’une livraison restait à venir. Une fois la galerie pleine, elle n’avait pas repris la liste. L’assistant de l’artiste avait tenu le cadre vide en place pendant qu’elle balayait autour de l’échelle. Elle se rappelait qu’il lui avait demandé s’il valait mieux laisser un peu plus d’espace entre le cadre et les autres tableaux, pour qu’on puisse s’en approcher.

Le premier dessin a amené les gens au mur parce qu’il semblait familier. Tous ceux qui entraient dans la galerie avaient vu les doubles portes, mais la plupart n’avaient pas vu Mira les ouvrir. Dans le dessin, elle tenait la porte avec son épaule tout en regardant à travers l’écart. Elle demanda à la femme pourquoi elle avait choisi ce moment. La femme a dit que le visage n’était pas la chose la plus importante. Il était important que vous puissiez dire à quelqu’un d’autre était sur le point d’entrer.

L’enfant l’a amenée dessiner après l’école. Elle a dit qu’elle avait l’habitude de penser que les clés étaient pour verrouiller les visiteurs lorsque la galerie était pleine. Sa mère lui avait dit qu’ils étaient également utilisés pour ouvrir le placard du magasin quand ils avaient besoin d’une chaise pliante, et le tiroir où le papier de rechange était conservé. La fille a voulu tirer chaque clé, alors Mira a posé l’anneau sur le comptoir et a attendu pendant qu’elle les comptait. Il y en avait quinze. L’enfant a dit que c’était trop et a dessiné six grands à la place.

D’autres personnes ont dessiné des choses en plus des clés. Un enseignant à la retraite a dessiné l’heure sur l’horloge juste avant l’ouverture. Un jeune homme dessina la fenêtre où Mira était assise pour manger ses sandwichs. Une femme a fait un dessin de mémoire et a eu la forme de la porte complètement fausse, mais la chaise bleue près de l’entrée était juste. La fille qui avait dessiné les clés déplaça le dessin de la femme un peu plus haut sur le mur pour que personne ne le heurte avec un sac.

Mira voulait toujours savoir ce que l’artiste avait prévu à l’origine. Elle a envoyé un courriel à l’adresse figurant sur le dépliant de l’exposition. L’assistante a répondu que l’artiste logeait chez sa sœur et viendrait le dernier après-midi. Il a ajouté une phrase : « Vous n’avez pas besoin d’attendre pour utiliser le cadre. » Mira prit le dessin de la porte et l’essaya à l’intérieur du cadre. Il était trop petit et laissait un grand écart au fond. Elle a remis le dessin en arrière et a utilisé le cadre pour une feuille sur laquelle les visiteurs pouvaient écrire quelque chose qu’ils avaient remarqué sur la galerie ce jour-là.

Les gens ont remarqué une odeur de manteaux mouillés; une tuile dont le design était différent de tous les autres; une personne qui se tenait près de la fenêtre et semblait attendre quelqu’un. Mira a écrit sa propre note. Elle a dit que les clés étaient les plus lourdes juste avant l’ouverture de l’exposition et les plus légères quand quelqu’un lui tenait la porte. Ensuite, elle est allée au bureau pour faire du thé pour un bénévole qui se tenait près de l’escalier depuis une heure.

Le dernier après-midi, il n’y avait pas de place dans le cadre pour une autre feuille. L’enfant avec les grandes clés est revenu pour récupérer son dessin. Elle a décidé de la laisser jusqu’à ce que les portes se ferment, parce qu’un visiteur la regardait et elle voulait voir ce qu’il écrivait. Mira attendait près de l’entrée quand une femme monta les marches avec l’assistant et un petit paquet. Elle reconnut la femme du flyer. Mira pensa un instant que le paquet contiendrait le travail manquant. Il tenait une boîte de crayons.

Mira a offert à la femme une épingle de dessin de rechange et lui a montré les règles sur le panneau d’affichage. Les dessins devaient être collectés à la clôture. Tout ce que les gens ne voulaient pas prendre serait conservé dans une boîte plate dans le bureau. L’artiste demanda à Mira quel dessin elle allait garder. Mira a souligné les notes, y compris les siennes. Elle gardait les feuilles de choses que les gens avaient remarquées, dit-elle, parce que quelqu’un ouvrirait la même porte après son départ et il serait bon pour cette personne de savoir ce que les gens voyaient quand ils entraient.

Le dernier jour, l’artiste arriva. « Bien, dit-elle en regardant le mur. Je me demandais qui finirait le portrait. »`,
    }),
  story('seed-bank', 'adventure',
    {
      title: 'The Seed Bank',
      text: `When the mountain path ended in snow, Amina wanted to turn back. Her uncle pointed to a green line on the map and said the seed bank was on the other side. They were carrying beans that had grown in the valley for generations. A flood had taken most of that year’s crop.

Amina took two more steps, then stopped. The sun was dropping. She spread the map on a rock and noticed that the green line followed a stream. They could trace it downhill instead of climbing.

They reached the seed bank at dusk.

The first thing the keeper asked was whether they had dried the beans. Amina said her mother had spread them on a cloth by the stove and turned them every day. The keeper brought a lantern closer. She checked three beans for marks, rolled one under a finger, and said they had done well to bring them when they did. Later in the winter the path would be harder to read and there might be no one at the bank every day.

The room smelled of paper and wood. There were labels on the shelves, on the drawers, and even on some of the empty jars. Amina had expected to see only packets for plants like their beans, which people knew were worth growing. The keeper showed her a jar of seeds from a little purple flower. Nobody had thought much about it until it stopped appearing along the road where it used to grow. Then an old woman brought in the few seeds she had found on a bank by her house. If the flowers after the winter grew well, the keeper said she would send another packet home with her.

Amina's uncle wanted to know if there would be enough beans left in the village to plant before spring. He had asked the same question twice on the way. The flood had taken the boxes where most families stored the previous year's seed. Amina's mother had put a few jars upstairs when water first came through the doorstep, because she had seen the river behave this way before. The keeper said they could divide this packet, weigh both portions, and leave half of it at the bank. If they lost the beans they kept at home, they would know where to find more.

The uncle said he had been planning to do the whole walk in a morning. He had thought he would be back in time for lunch and had brought one piece of bread. The keeper made soup and set three bowls on the table. During the meal she asked Amina how she had decided to follow the stream. Amina said that when she was younger she had lost a ball in the water and followed it until it stopped next to a farm gate. Her mother had been furious. The uncle asked whether that was the time the gate had fallen into the stream. Amina confessed that it was. Nobody had told him she was the one who had climbed on it to get the ball.

The keeper found a map of the valley on the wall and pointed out the high path. She said two more people might be coming from the other direction, carrying seed potatoes in sacks. They were supposed to arrive that afternoon. She and Amina used stones to mark the point where the path disappeared, and the keeper went out to hang a lantern where the other walkers would notice it. While she was gone, Amina wrote down their lower route on a piece of paper, including the place where they had stepped across the shallow water. Her uncle copied it on the back of the empty soup packet so they could bring the directions home.

The two walkers arrived later, wet but laughing because they had reached the same stream from the other side. One of them said he had only spotted the lantern because he had stopped to tie his boot. The keeper fetched another two bowls of soup. When everyone had eaten, she took the beans out of the cloth and weighed them. She found a small paper envelope and tipped the smaller half back into it for the walk home. Amina held it carefully while the keeper looked for a pencil to mark the larger packet that would stay on the shelf.

The keeper asked Amina if she had ever planted beans herself. Amina had put seeds in the ground at school, but that was different: somebody else brought the seeds, and at the end of the term the caretaker pulled up the plants. Her uncle said she could plant these in a dry corner of his garden when the soil warmed. They would leave the plants growing until the pods were brown and full. In the following autumn she could bring a new packet to the bank. The keeper made space for it on the shelf before they had even left the room.

The keeper put the packet beside hundreds of others and asked them to write where it came from. Amina wrote the village name, then added a second line: “Reach us by the stream when the high path is closed.”`,
    },
    {
      title: 'La Banque de graines',
      text: `Quand le sentier de montagne disparut sous la neige, Amina voulut faire demi-tour. Son oncle montra une ligne verte sur la carte : la banque de graines se trouvait de l’autre côté. Ils transportaient des haricots cultivés dans la vallée depuis des générations. Une crue avait emporté presque toute la récolte de l’année.

Amina fit encore deux pas, puis s’arrêta. Le soleil baissait. Elle étala la carte sur un rocher et remarqua que la ligne longeait un ruisseau. Ils pouvaient le suivre en descendant au lieu de monter.

Ils atteignirent la banque à la tombée du jour.

La responsable lui demanda d’abord si les haricots avaient été séchés. Amina expliqua que sa mère les avait étalés sur un linge près du poêle et les avait retournés chaque jour. La responsable approcha une lanterne. Elle examina trois haricots pour repérer d’éventuelles taches, puis en fit rouler un sous son doigt. Ils avaient bien fait de venir maintenant, dit-elle. Plus tard dans l’hiver, le sentier serait plus difficile à repérer et la banque de graines ne serait pas ouverte tous les jours.

La chambre sentait le papier et le bois. Il y avait des étiquettes sur les étagères, sur les tiroirs et même sur certains des pots vides. Amina s’attendait à ne voir que des paquets pour des plantes comme leurs haricots, que les gens savaient qu’il valait la peine de cultiver. La responsable lui a montré un pot de graines d’une petite fleur pourpre. Personne n’y avait beaucoup pensé jusqu’à ce qu’il cesse d’apparaître le long de la route où il poussait. Puis une vieille femme apporta les quelques graines qu’elle avait trouvées sur une banque près de chez elle. Si les fleurs après l’hiver poussaient bien, la gardienne a dit qu’elle enverrait un autre paquet chez elle.

L’oncle d’Amina voulait savoir s’il y aurait assez de haricots dans le village pour les planter avant le printemps. Il avait posé la même question deux fois en chemin. L’inondation avait pris les boîtes où la plupart des familles stockaient les semences de l’année précédente. La mère d’Amina avait mis quelques pots à l’étage quand l’eau est entrée par le seuil, parce qu’elle avait vu la rivière se comporter de cette façon avant. La responsable a dit qu’ils pouvaient diviser ce paquet, peser les deux portions, et en laisser la moitié à la banque. S’ils perdaient les haricots qu’ils gardaient à la maison, ils sauraient où en trouver davantage.

L’oncle a dit qu’il avait prévu de faire toute la promenade dans une matinée. Il pensait être de retour à l’heure du déjeuner et avait apporté un morceau de pain. La responsable a fait de la soupe et mis trois bols sur la table. Pendant le repas, elle demanda à Amina comment elle avait décidé de suivre le courant. Amina a dit que quand elle était plus jeune, elle avait perdu une balle dans l’eau et l’avait suivie jusqu’à ce qu’elle s’arrête à côté d’une porte de ferme. Sa mère était furieuse. L’oncle demanda si c’était le moment où la porte était tombée dans le ruisseau. Amina a avoué que c’était le cas. Personne ne lui avait dit que c’était elle qui avait grimpé dessus pour récupérer la balle.

La responsable a trouvé une carte de la vallée sur le mur et a indiqué le chemin élevé. Elle a dit que deux autres personnes pourraient venir de l’autre direction, portant des pommes de terre de semence dans des sacs. Ils devaient arriver cet après-midi-là. Elle et Amina ont utilisé des pierres pour marquer le point où le chemin a disparu, et la responsable est sorti pour accrocher une lanterne où les autres marcheurs le remarqueraient. Alors qu’elle était partie, Amina a noté leur itinéraire inférieur sur un morceau de papier, y compris l’endroit où ils avaient marché sur l’eau peu profonde. Son oncle l’a copié sur le dos du paquet de soupe vide afin qu’ils puissent ramener les directions à la maison.

Les deux marcheurs sont arrivés plus tard, mouillés mais riant parce qu’ils avaient atteint le même ruisseau de l’autre côté. L’un d’eux a dit qu’il avait seulement repéré la lanterne parce qu’il s’était arrêté pour attacher sa botte. La responsable a apporté deux autres bols de soupe. Quand tout le monde eut mangé, elle prit les haricots du tissu et les pesa. Elle a trouvé une petite enveloppe en papier et y a remonté la plus petite moitié pour la maison. Amina le tenait soigneusement pendant que la responsable cherchait un crayon pour marquer le plus grand paquet qui resterait sur l’étagère.

La responsable a demandé à Amina si elle avait déjà planté des haricots elle-même. Amina avait mis des graines dans le sol à l’école, mais c’était différent: quelqu’un d’autre a apporté les graines, et à la fin du terme, la responsable a tiré les plantes. Son oncle a dit qu’elle pouvait les planter dans un coin sec de son jardin lorsque le sol se réchauffait. Ils laisseraient les plantes pousser jusqu’à ce que les gousses soient brunes et pleines. À l’automne suivant, elle pourrait apporter un nouveau paquet à la banque. La responsable lui a fait de la place sur l’étagère avant même qu’ils aient quitté la pièce.

La responsable plaça le sachet à côté de centaines d’autres et leur demanda d’en indiquer la provenance. Amina écrivit le nom du village, puis ajouta : « Suivez le ruisseau quand le sentier du haut est fermé. »`,
    }),
];
