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

Inès took her tea there. The man was on a bench with two cups and no newspaper. For the first time in years, she let her train leave without her.`,
    },
    {
      title: 'Le Café du quai quatre',
      text: `Tous les jeudis, Inès commandait du thé au café de la gare. Tous les jeudis, l’homme à la table voisine essayait de finir ses mots croisés. Un matin, il lui tendit le journal. « Sept lettres. Quelque chose qu’on donne avant de le recevoir. »

« La confiance », répondit-elle. Il compta les lettres, puis fronça les sourcils. La réponse était « sourire ».

La semaine suivante, il n’était pas là. Sur sa table, une définition était entourée : « Un endroit où deux personnes peuvent s’asseoir sans regarder l’heure des trains. » Dessous, il avait écrit l’adresse d’un petit jardin derrière la gare.

Inès y emporta son thé. L’homme était sur un banc, avec deux tasses et sans journal. Pour la première fois depuis des années, elle laissa partir son train.`,
    }),
  story('mayors-goat', 'comedy',
    {
      title: 'The Mayor’s Other Assistant',
      text: `On Monday the mayor asked Luc to bring the attendance list to the council meeting. The list was on a clipboard in the garden, where Luc had stopped to eat lunch. By the time he remembered, the gardener’s goat had eaten everything except the names of the mayor and the treasurer.

Luc could have rewritten it. Instead, he brought the goat. “Our new assistant is very good at reducing paperwork,” he said.

Nobody laughed until the goat walked up to the microphone and sneezed. The mayor laughed hardest of all. Then she asked whether the new assistant could help with the annual budget.

“Only the cover page,” said Luc. “We’re still training her.”

The next morning, a sign by the garden read: Please feed the goat vegetables. All other proposals must be submitted in writing.`,
    },
    {
      title: 'L’Autre Assistante de la maire',
      text: `Lundi, la maire demanda à Luc d’apporter la liste de présence à la réunion du conseil. La feuille était sur une planchette dans le jardin, où Luc avait déjeuné. Quand il s’en souvint, la chèvre du jardinier avait tout mangé, sauf les noms de la maire et du trésorier.

Luc aurait pu refaire la liste. Il amena la chèvre à la place. « Notre nouvelle assistante est très efficace pour réduire la paperasse », annonça-t-il.

Personne ne rit avant que la chèvre s’approche du micro et éternue. La maire rit plus fort que tout le monde. Puis elle demanda si l’assistante pouvait s’occuper du budget annuel.

« Uniquement de la couverture. Elle est encore en formation. »

Le lendemain, une pancarte apparut : Veuillez donner des légumes à la chèvre. Toute autre proposition doit être remise par écrit.`,
    }),
  story('little-cloud', 'children',
    {
      title: 'The Cloud That Missed the Sea',
      text: `Pip was a little cloud who wanted to see the sea. The wind took him over roofs, roads and a field of sunflowers. In the field, a rabbit was trying to pull a carrot out of dry ground. The rabbit pulled until his ears shook, but the carrot did not move.

“If I rain here, I’ll be too small to reach the sea,” Pip said. Then he saw that the sunflowers had bent their heads and that the rabbit had stopped pulling.

Pip let the rain fall. The ground softened. The rabbit ate one carrot and left another beside a puddle.

That afternoon the sun warmed the puddle, and a wisp of water rose into the sky. It was Pip again, a little thinner but still moving. This time the wind smelled of salt.`,
    },
    {
      title: 'Le Petit Nuage qui voulait voir la mer',
      text: `Pip était un petit nuage qui voulait voir la mer. Le vent l’emporta au-dessus des toits, des routes et d’un champ de tournesols. Dans le champ, un lapin essayait d’arracher une carotte à la terre sèche. Il tira jusqu’à ce que ses oreilles tremblent, mais la carotte ne bougea pas.

« Si je fais tomber la pluie ici, je serai trop petit pour atteindre la mer », dit Pip. Puis il vit que les tournesols baissaient la tête et que le lapin avait cessé de tirer.

Pip laissa tomber la pluie. La terre s’assouplit. Le lapin mangea une carotte et en posa une autre près d’une flaque.

Cet après-midi-là, le soleil réchauffa la flaque et un peu d’eau monta vers le ciel. C’était Pip, plus mince, mais toujours en route. Cette fois, le vent sentait le sel.`,
    }),
  story('last-bridge', 'action',
    {
      title: 'The Last Bridge',
      text: `When the river covered the road, Salma saw a delivery van stranded on the far bank. Its driver was holding a small dog above the window. The footbridge was still standing, but its rail shook every time a branch hit it.

Salma called for help and told the driver to stay in the van. He pointed to the water pouring in under his door. They had less time than she had hoped.

A rescue crew arrived with a rope and a life jacket. Salma knew the bridge better than anyone, so she showed them where the planks had come loose. The crew crossed from the stronger side and brought the driver back first. The dog came last, tucked inside a jacket.

Later, the driver asked what he could deliver to thank her. “A new bridge,” she said.`,
    },
    {
      title: 'Le Dernier Pont',
      text: `Quand la rivière recouvrit la route, Salma aperçut une camionnette immobilisée sur l’autre rive. Le chauffeur tenait un petit chien au-dessus de la vitre. La passerelle tenait encore, mais sa rambarde tremblait chaque fois qu’une branche la heurtait.

Salma appela les secours et demanda au chauffeur de rester dans le véhicule. Il lui montra l’eau qui entrait sous sa portière. Ils avaient moins de temps qu’elle ne l’espérait.

Les sauveteurs arrivèrent avec une corde et un gilet de sauvetage. Salma connaissait la passerelle mieux que personne et leur indiqua les planches descellées. Ils traversèrent par le côté le plus solide et ramenèrent d’abord le chauffeur. Le chien arriva en dernier, blotti dans une veste.

Plus tard, le chauffeur demanda ce qu’il pouvait lui livrer pour la remercier. « Un nouveau pont », répondit-elle.`,
    }),
  story('silent-bell', 'mystery',
    {
      title: 'The Bell That Rang at Midnight',
      text: `The bell over the bakery door rang every night at midnight. Ana knew because she lived upstairs. The door was locked, the street was empty, and flour dust lay undisturbed on the floor each morning.

One night Ana put a chair by the window and waited. At twelve, the old baker on the opposite side of the street opened his shutters. He pulled a string, and the bell rang.

“I used to ring it when the first bread came out,” he explained the next morning. “My wife worked nights. She’d hear it and know breakfast would be ready when she got home.”

His wife was gone now. He said he didn’t know why he still rang it.

The following night Ana left two warm rolls on her windowsill. At midnight, the bell rang twice.`,
    },
    {
      title: 'La Clochette de minuit',
      text: `La clochette de la boulangerie sonnait chaque nuit à minuit. Ana le savait : elle habitait au-dessus. La porte était fermée à clé, la rue était vide et, chaque matin, la farine sur le sol ne portait aucune trace.

Un soir, Ana posa une chaise près de la fenêtre et attendit. À minuit, le vieux boulanger d’en face ouvrit ses volets. Il tira sur une ficelle, et la clochette tinta.

« Je la faisais sonner quand le premier pain sortait du four, expliqua-t-il le lendemain. Ma femme travaillait de nuit. Elle l’entendait et savait que le petit-déjeuner serait prêt à son retour. »

Sa femme était morte. Il ne savait pas pourquoi il continuait de faire sonner la clochette.

La nuit suivante, Ana posa deux petits pains chauds sur son rebord de fenêtre. À minuit, la clochette sonna deux fois.`,
    }),
  story('borrowed-shadow', 'fantasy',
    {
      title: 'A Shadow on Loan',
      text: `In a town where shadows could be lent, everyone borrowed a tall one for an interview or a slim one for a photograph. Mina borrowed a wide shadow on the hottest day of the year. The lender said she must bring it back before sunset.

At noon she saw a queue outside the clinic. People stood in the sun because the waiting room was full. Mina asked them to move together, then put herself between them and the light. Her borrowed shadow stretched down the street.

When she finally arrived at the shop, the sun had set. She expected a fine. Instead, the lender showed her a new shadow on the wall. It was wider than the old one, but only when someone else stepped into it.

“That one’s yours,” he said.`,
    },
    {
      title: 'Une Ombre en prêt',
      text: `Dans une ville où l’on pouvait emprunter des ombres, chacun en choisissait une grande pour un entretien ou une fine pour une photo. Le jour le plus chaud de l’année, Mina en emprunta une très large. Le prêteur lui demanda de la rendre avant le coucher du soleil.

À midi, elle aperçut une file devant le dispensaire. Les gens attendaient en plein soleil, car la salle était pleine. Mina leur demanda de se rapprocher et se plaça entre eux et la lumière. Son ombre s’étira le long de la rue.

Quand elle arriva enfin à la boutique, le soleil était couché. Elle s’attendait à payer une amende. Mais le prêteur lui montra une nouvelle ombre sur le mur. Elle était plus large que l’ancienne, seulement quand quelqu’un d’autre s’y abritait.

« Celle-là est à toi », dit-il.`,
    }),
  story('seventh-message', 'scienceFiction',
    {
      title: 'The Seventh Message',
      text: `On the research ship, a message to Earth took six hours to arrive. Rami sent six messages in his first week. Five were work reports. The sixth was to his daughter: “The bread here is terrible. I miss yours.”

Before breakfast the next day, the printer in the galley began to hum. It printed a recipe, then six photographs of his daughter’s hands mixing dough. In the last picture she had used a mug as a measuring cup. It was the blue mug he thought he had packed.

Rami made a loaf and took it to the engine room, where three people had birthdays that month and no one had said so.

His seventh message home was another photograph. Four hands were reaching for bread; at the edge of the frame, a borrowed mug held a birthday candle.`,
    },
    {
      title: 'Le Septième Message',
      text: `À bord du vaisseau de recherche, un message mettait six heures à parvenir sur Terre. Rami en envoya six la première semaine. Les cinq premiers étaient des rapports. Le sixième était pour sa fille : « Le pain est mauvais, ici. Le tien me manque. »

Le lendemain, avant le petit-déjeuner, l’imprimante de la cuisine se mit à ronronner. Elle imprima une recette, puis six photos des mains de sa fille en train de pétrir. Sur la dernière, elle se servait d’un mug pour mesurer la farine. C’était le mug bleu qu’il croyait avoir emporté.

Rami fit un pain et l’apporta à la salle des machines, où trois personnes fêtaient leur anniversaire ce mois-là sans en avoir parlé.

Son septième message fut une photo. Quatre mains se tendaient vers le pain. Au bord de l’image, un mug emprunté servait de bougeoir.`,
    }),
  story('ink-stains', 'historical',
    {
      title: 'Ink Stains',
      text: `In 1911, Jeanne worked at a small printing shop. Her employer paid her to set the letters in their trays, but never let her write the notices. One winter evening the shop received a handwritten appeal: the river had risen, and families needed blankets.

The handwriting was hard to read. Jeanne set the type, then added a line of her own: “Bring what you can spare to the shop on Rue des Tilleuls.”

By morning, the pavement was covered with bundles. Her employer looked at the address in his own window, then at the people waiting to unload a cart.

“Next time,” he said, “ask me before you put my shop on a notice.”

He handed Jeanne a pencil. “And put your name on the next one. They should know who wrote it.”`,
    },
    {
      title: 'Taches d’encre',
      text: `En 1911, Jeanne travaillait dans une petite imprimerie. Son patron la payait pour ranger les caractères dans les casses, mais il ne la laissait jamais rédiger les annonces. Un soir d’hiver, l’atelier reçut un appel à l’aide écrit à la main : la rivière avait débordé et des familles manquaient de couvertures.

L’écriture était difficile à déchiffrer. Jeanne composa le texte, puis ajouta une ligne : « Apportez ce dont vous pouvez vous passer à l’imprimerie de la rue des Tilleuls. »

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

Davi filled the hole the next morning. Then he drew the new paths on the other side and sent the map to his great-uncle.`,
    },
    {
      title: 'Le Verso de la carte',
      text: `Sur l’île, Davi trouva une carte pliée dans une vieille bouteille. Elle le mena au-delà de trois pierres et d’un arbre tordu, jusqu’à une étendue de sable nu. Il creusa jusqu’à avoir mal aux mains et ne trouva qu’une cuillère cassée.

Sur le chemin du retour, la pluie trempa la carte. En la plaçant devant la lumière, il aperçut au verso des traits pâles : une maison, un puits et le nom de sa grand-mère. Il alla lui montrer sa découverte.

Elle examina la carte longtemps. « C’est moi qui l’ai dessinée quand mon frère a quitté l’île. Je voulais qu’il puisse nous retrouver si les chemins changeaient. »

Le lendemain, Davi reboucha son trou. Puis il dessina les nouveaux chemins de l’autre côté de la carte et l’envoya à son grand-oncle.`,
    }),
  story('blue-bowl', 'family',
    {
      title: 'The Blue Bowl',
      text: `Leila wanted to throw away her father’s chipped blue bowl. It took up space in a kitchen where nothing matched and where her father kept receipts from restaurants that had closed years ago. He asked her to leave it until Sunday.

On Sunday he put flour in it, added water without measuring, and waited for her to take the bowl with both hands. “Your mother used to say you could tell when the dough was right by the sound it made against the sides.”

Leila listened. At first she heard only the fridge. Then she heard the soft slap of the dough, and her father began to tell her a story she had never heard about the morning they bought the bowl.

The next time she cleared a shelf, she made room for it at the front.`,
    },
    {
      title: 'Le Bol bleu',
      text: `Leila voulait jeter le bol bleu ébréché de son père. Il prenait de la place dans une cuisine où rien n’était assorti et où son père gardait des tickets de restaurants fermés depuis des années. Il lui demanda de le laisser jusqu’à dimanche.

Dimanche, il y versa de la farine, ajouta de l’eau sans mesurer et attendit que Leila prenne le bol à deux mains. « Ta mère disait qu’on reconnaît une pâte prête au bruit qu’elle fait contre les parois. »

Leila écouta. Au début, elle n’entendit que le réfrigérateur. Puis elle perçut le bruit mou de la pâte, et son père lui raconta une histoire qu’elle ne connaissait pas sur le matin où ils avaient acheté le bol.

La fois suivante qu’elle rangea l’étagère, elle lui fit une place tout devant.`,
    }),
  story('lane-six', 'sports',
    {
      title: 'Lane Six',
      text: `A week before the school race, Malik started training in lane six. He had always run in lane one, where he could see everyone ahead of him. From the outside lane there was nobody to chase.

On race day someone had chalked a small star at the starting line. “My little brother,” said Jo, the runner beside him. “He says it’s for whoever needs it.”

Malik started too fast. At the bend his breath caught, and he heard his coach shouting the rhythm they had practised. He settled into it. When he finished, three runners were already across the line. For the first time, he had beaten his own best time.

Jo arrived a moment later. They walked back together and rubbed the star off the track. Next time, Jo said, her brother could put it in a different lane.`,
    },
    {
      title: 'Couloir six',
      text: `Une semaine avant la course de l’école, Malik commença à s’entraîner dans le couloir six. Il avait toujours couru dans le premier couloir, d’où il voyait tous les autres devant lui. Dans le couloir extérieur, il n’avait personne à rattraper.

Le jour de la course, quelqu’un avait tracé une petite étoile à la craie sur la ligne de départ. « C’est mon petit frère, dit Jo, la coureuse à côté de lui. Il dit qu’elle est pour la personne qui en a besoin. »

Malik partit trop vite. Dans le virage, le souffle lui manqua et il entendit son entraîneur lui crier le rythme qu’ils avaient travaillé. Il reprit sa cadence. Trois coureurs avaient déjà franchi la ligne, mais Malik avait battu son propre record.

Jo arriva un instant plus tard. Ensemble, ils effacèrent l’étoile. La prochaine fois, son frère la dessinerait dans un autre couloir.`,
    }),
  story('return-ticket', 'travel',
    {
      title: 'The Return Ticket',
      text: `At the bus station in Faro, Bea bought a ticket for the last bus to the coast. When she showed it to the driver, he shook his head. She had asked for a return ticket but taken the one for the opposite direction.

“Where does this one go?” she asked.

“To a village where the café closes at six,” he said. “My mother makes the cakes.”

Bea could have waited until morning. Instead, she climbed aboard. By the time she arrived, the café was closed, but the driver’s mother was sweeping the pavement. She brought out two slices of almond cake and asked Bea to help carry in the chairs.

The next morning, Bea bought another ticket. This time she checked the destination twice, then slipped the wrong ticket inside her guidebook.`,
    },
    {
      title: 'Le Billet de retour',
      text: `À la gare routière de Faro, Bea acheta un billet pour le dernier bus vers la côte. Lorsqu’elle le montra au chauffeur, il secoua la tête. Elle avait demandé un aller-retour, mais le billet qu’elle avait pris indiquait la direction opposée.

« Où va celui-ci ? » demanda-t-elle.

« Dans un village où le café ferme à six heures. C’est ma mère qui fait les gâteaux. »

Bea aurait pu attendre le lendemain. Elle monta dans le bus. À son arrivée, le café était fermé, mais la mère du chauffeur balayait le trottoir. Elle sortit deux parts de gâteau aux amandes et demanda à Bea de l’aider à rentrer les chaises.

Le lendemain matin, Bea acheta un autre billet. Cette fois, elle vérifia deux fois la destination, puis glissa le mauvais billet dans son guide de voyage.`,
    }),
  story('two-kites', 'friendship',
    {
      title: 'Two Kites',
      text: `Tom and Amara built kites from the same sheet of paper. Tom painted his gold; Amara drew a map of the park on hers. When Tom’s kite climbed higher, he asked for more string. Amara thought the wind was getting too strong, but he let the whole roll go. The string snapped.

They searched until the park closed. Tom wanted to go home. Amara pointed to a gold triangle caught in the fence, and together they pulled it free.

At home, Tom cut a strip from the good kite and used it to mend the tear in Amara’s, which had ripped during the search. He thought she would be angry. Instead, she drew a small gold square on her map.

“That’s the fence,” she said. “Now we’ll know where to look.”`,
    },
    {
      title: 'Deux Cerfs-volants',
      text: `Tom et Amara fabriquèrent deux cerfs-volants dans la même feuille de papier. Tom peignit le sien en doré ; Amara dessina le plan du parc sur le sien. Quand le cerf-volant de Tom monta plus haut, il réclama davantage de fil. Amara trouvait le vent trop fort, mais il déroula toute la bobine. Le fil cassa.

Ils cherchèrent jusqu’à la fermeture du parc. Tom voulait rentrer. Amara aperçut un triangle doré pris dans le grillage et, ensemble, ils le dégagèrent.

À la maison, Tom découpa une bande de papier dans la partie intacte de son cerf-volant pour réparer celui d’Amara, déchiré pendant la recherche. Il pensait qu’elle se fâcherait. Elle dessina plutôt un petit carré doré sur son plan.

« C’est le grillage. Maintenant, on saura où chercher. »`,
    }),
  story('dark-house', 'suspense',
    {
      title: 'The Light in the Empty House',
      text: `Eli was locking his bicycle when a light flashed in the empty house across the road. The house had stood vacant for months. He counted three flashes, a pause, then three more.

He called the caretaker and waited on the pavement. As they opened the garden gate, the light stopped. A voice came from the side door. “Could you bring a ladder?”

It was the estate agent, who had locked herself in the cellar while showing the house. Her phone was upstairs. She had found a torch on the stairs and was flashing it through a low window.

Once she was out, she thanked Eli for noticing. “Nobody looks at empty houses,” she said.

“Somebody does now,” he replied. The next week, the house had a new tenant—and a spare key with the caretaker.`,
    },
    {
      title: 'Une Lumière dans la maison vide',
      text: `Eli attachait son vélo quand une lumière clignota dans la maison vide d’en face. Personne n’y habitait depuis des mois. Il compta trois éclats, une pause, puis trois autres.

Il appela le gardien et l’attendit sur le trottoir. Lorsqu’ils ouvrirent le portail, la lumière s’éteignit. Une voix leur parvint de la porte latérale. « Vous pourriez apporter une échelle ? »

C’était l’agente immobilière. Elle s’était enfermée à la cave pendant une visite. Son téléphone était à l’étage. Elle avait trouvé une lampe dans l’escalier et l’agitait devant un soupirail.

Une fois sortie, elle remercia Eli d’avoir remarqué la lumière. « Personne ne regarde les maisons vides.

— Il y a quelqu’un, maintenant. »

La semaine suivante, la maison avait un nouveau locataire, et le gardien, une clé de secours.`,
    }),
  story('one-minute-late', 'romance',
    {
      title: 'One Minute Late',
      text: `At the cooking class, Omar always arrived one minute late. The only seat left was next to Elise. She began setting out a second apron before he arrived, although she told herself it was only to save time.

One evening he was ten minutes early. Elise came in and found him at a different table. Before she could say anything, he explained that the last class was coming up and he wanted to practise sitting somewhere else, so he wouldn’t miss the old seat so much.

“Would you miss the seat,” she asked, “or the person next to it?”

He laughed, then made the chef’s first mistake of the evening by putting sugar in the soup. They went for dinner afterwards. Neither of them mentioned the soup again, until they were choosing a date for their wedding.`,
    },
    {
      title: 'Une Minute de retard',
      text: `Au cours de cuisine, Omar arrivait toujours avec une minute de retard. La seule place libre était à côté d’Élise. Elle prit l’habitude de préparer un deuxième tablier avant son arrivée, en se disant que c’était seulement pour gagner du temps.

Un soir, il arriva avec dix minutes d’avance. Élise entra et le trouva à une autre table. Il lui expliqua que le dernier cours approchait. Il voulait s’habituer à une autre place pour que l’ancienne lui manque moins.

« C’est la place qui te manquerait, ou la personne d’à côté ? »

Il se mit à rire, puis fit la première erreur de la soirée : il mit du sucre dans la soupe. Ils allèrent dîner ensemble après le cours. Ils ne reparlèrent de la soupe que le jour où ils fixèrent la date de leur mariage.`,
    }),
  story('wrong-audience', 'comedy',
    {
      title: 'The Wrong Audience',
      text: `Nadia had rehearsed her speech about growing tomatoes for three weeks. When she arrived at the town hall, the usher showed her into a room of people in evening clothes. She took the microphone and began talking about the dangers of watering too much.

Halfway through her speech she noticed the banner: Annual Amateur Magic Competition. Too late to retreat, she planted a seed in a pot and placed a second pot on the table. From the second she raised a ripe tomato.

“This,” she said, “takes eleven weeks.”

The room applauded. A magician in the front row asked how she had done it. Nadia showed him the label from the market, still stuck to the bottom.

The gardening club was across the hall. She arrived twenty minutes late with a trophy for originality and an invitation to come back next year.`,
    },
    {
      title: 'Le Mauvais Public',
      text: `Nadia répétait depuis trois semaines son exposé sur la culture des tomates. À la mairie, l’agent d’accueil la conduisit dans une salle où tout le monde était en tenue de soirée. Elle prit le micro et commença à expliquer les dangers d’un arrosage excessif.

Au milieu de son discours, elle remarqua la banderole : Concours annuel de magie amateur. Trop tard pour reculer. Elle planta une graine dans un pot et en posa un deuxième sur la table. Du second pot, elle sortit une tomate mûre.

« Ça, annonça-t-elle, prend onze semaines. »

La salle applaudit. Un magicien du premier rang demanda comment elle avait fait. Nadia lui montra l’étiquette du marché, encore collée dessous.

Le club de jardinage était en face. Elle y arriva avec vingt minutes de retard, un trophée d’originalité et une invitation pour l’année suivante.`,
    }),
  story('night-garden', 'children',
    {
      title: 'The Night Garden',
      text: `Suri wanted to see who was eating the lettuce. She drew a sign: Please leave some for breakfast. Then she sat on the step with a torch and a blanket.

A snail came out from under a pot. It climbed one leaf, took one tiny bite, and carried on across the garden. Suri followed it to the wall, where she found a row of young snails hiding from the dry wind.

The next day she left a lettuce leaf near the wall and invited her little brother to watch. He brought a magnifying glass. They were so busy looking at the snails’ eyes that they forgot to check the vegetables.

At breakfast their mother served a salad. Inside the bowl was Suri’s sign. Her brother turned it over and wrote: Please leave some for lunch.`,
    },
    {
      title: 'Le Jardin de nuit',
      text: `Suri voulait savoir qui mangeait la laitue. Elle dessina une pancarte : Laissez-en pour le petit-déjeuner, s’il vous plaît. Puis elle s’assit sur la marche avec une lampe et une couverture.

Un escargot sortit de dessous un pot. Il grimpa sur une feuille, en croqua un minuscule morceau et poursuivit son chemin. Suri le suivit jusqu’au mur, où une rangée de petits escargots s’abritait du vent sec.

Le lendemain, elle posa une feuille de laitue près du mur et invita son petit frère à observer les escargots. Il apporta une loupe. Ils regardèrent leurs yeux avec tant d’attention qu’ils oublièrent les légumes.

Au petit-déjeuner, leur mère servit une salade. Dans le bol se trouvait la pancarte. Le frère la retourna et écrivit : Laissez-en pour le déjeuner, s’il vous plaît.`,
    }),
  story('empty-frame', 'mystery',
    {
      title: 'The Empty Frame',
      text: `On the first day of the exhibition, the centre of the wall was empty. The label beneath it read: “A Portrait of the Person Who Carries the Keys.” Mira, who carried the museum keys, thought someone was making fun of her.

A visitor stopped in front of the empty place. She asked Mira what the portrait looked like. Mira explained that the artist had missed the opening and nobody knew.

“Would you mind if I came back tomorrow?” asked the visitor. She was carrying a sketchbook.

The next day she brought a drawing of Mira opening the museum door. Over the following week more drawings appeared, including one by a child who drew the keys twice as large as Mira.

On the final day, the artist arrived. “Good,” she said, looking at the wall. “I wondered who would finish it.”`,
    },
    {
      title: 'Le Cadre vide',
      text: `Le premier jour de l’exposition, le centre du mur était vide. L’étiquette indiquait : « Portrait de la personne qui porte les clés. » Mira, qui portait les clés du musée, crut qu’on se moquait d’elle.

Une visiteuse s’arrêta devant l’emplacement vide. Elle demanda à quoi ressemblait le portrait. Mira lui expliqua que l’artiste avait manqué le vernissage et que personne ne le savait.

« Puis-je revenir demain ? » demanda la visiteuse. Elle tenait un carnet de croquis.

Le lendemain, elle apporta un dessin de Mira ouvrant la porte du musée. D’autres dessins apparurent au cours de la semaine. Sur celui d’un enfant, les clés étaient deux fois plus grandes que Mira.

Le dernier jour, l’artiste arriva. « Bien, dit-elle en regardant le mur. Je me demandais qui finirait le portrait. »`,
    }),
  story('seed-bank', 'adventure',
    {
      title: 'The Seed Bank',
      text: `When the mountain path ended in snow, Amina wanted to turn back. Her uncle pointed to a green line on the map and said the seed bank was on the other side. They were carrying beans that had grown in the valley for generations. A flood had taken most of that year’s crop.

Amina took two more steps, then stopped. The sun was dropping. She spread the map on a rock and noticed that the green line followed a stream. They could trace it downhill instead of climbing.

They reached the seed bank at dusk. The keeper put the packet beside hundreds of others and asked them to write where it came from. Amina wrote the village name, then added a second line: “Reach us by the stream when the high path is closed.”`,
    },
    {
      title: 'La Banque de graines',
      text: `Quand le sentier de montagne disparut sous la neige, Amina voulut faire demi-tour. Son oncle montra une ligne verte sur la carte : la banque de graines se trouvait de l’autre côté. Ils transportaient des haricots cultivés dans la vallée depuis des générations. Une crue avait emporté presque toute la récolte de l’année.

Amina fit encore deux pas, puis s’arrêta. Le soleil baissait. Elle étala la carte sur un rocher et remarqua que la ligne longeait un ruisseau. Ils pouvaient le suivre en descendant au lieu de monter.

Ils atteignirent la banque à la tombée du jour. La responsable plaça le sachet à côté de centaines d’autres et leur demanda d’en indiquer la provenance. Amina écrivit le nom du village, puis ajouta : « Suivez le ruisseau quand le sentier du haut est fermé. »`,
    }),
];
