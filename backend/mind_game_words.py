"""Single-word vocabulary banks for the academy's memory game."""

WORD_BANKS = {
    'en': {
        'travel': """
            airport arrival baggage beach boarding booking border cabin campsite capital carriage cruise
            departure destination detour driver embassy excursion ferry flight guide harbor holiday hostel
            hotel island itinerary journey landmark luggage map motel museum passenger passport platform
            lounge rail reservation resort route runway safari schedule shuttle sightseeing
            station suitcase terminal ticket tour tourist train tram transfer transit transportation
            traveler trolley vacation visa voyage wallet wander weekend yacht
        """,
        'weather': """
            air aridity atmosphere autumn avalanche breeze blizzard climate cloud cold condensation
            cyclone dawn degree drizzle drought dust evening flood fog forecast freeze frost gale gust
            hail heat heatwave humidity hurricane ice lightning mist monsoon noon overcast ozone
            precipitation pressure rain rainbow rainstorm season shower sleet snow snowflake spring
            squall storm summer sunlight sunshine temperature thaw thunder tornado tropical twilight
            vapor visibility warmth whirlwind wind winter
        """,
        'economy': """
            asset auction balance bank bargain bond budget capital cash commerce commission competition
            consumer contract cost credit currency customer debt deficit demand deposit discount dividend
            earnings economy enterprise equity exchange expense export fee finance forecast fund growth
            import income industry inflation interest inventory investment labor loan loss market mortgage
            payment price profit purchase recession refund rent revenue savings shortage stock supply
            surplus tariff tax trade transaction value wage wealth withdrawal
        """,
        'medicine': """
            ambulance anatomy ankle antibody appointment artery bandage blood bone brain bruise capsule
            care cartilage clinic cough digestion dose doctor elbow examination fever fracture gauze
            healing heart hospital hygiene illness injection joint kidney ligament liver lung medicine
            muscle nurse nutrition ointment operation patient pharmacy physician plaster pulse recovery
            referral remedy retina screening skeleton specialist sprain surgery symptom tablet therapy
            tissue treatment vaccine vein vision ward wrist
        """,
        'technology': """
            algorithm antenna archive audio automation backup battery bandwidth browser cable camera chip
            cloud code compiler console cursor database desktop device display download drone encryption
            firmware folder format framework gadget graphics hardware headset interface keyboard laptop
            laser memory microphone modem monitor network notebook password pixel printer processor
            programming protocol reboot robot router scanner screen script sensor server software
            speaker storage tablet terminal touchscreen update upgrade upload video wireless
        """,
        'psychology': """
            ability affection ambition anger anxiety attention attitude awareness behavior belief bias calm
            character childhood cognition compassion confusion concentration confidence conflict conscience
            consciousness cooperation creativity curiosity decision desire development discipline dream
            emotion empathy fear focus frustration grief habit happiness hope identity imagination
            impulse insight instinct intuition judgment language learning logic memory motivation
            observation patience perception personality reasoning recognition reflection relaxation
            resilience satisfaction sensation stress thought trust understanding
        """,
        'food': """
            almond apple apricot asparagus avocado banana basil bean beet bread broccoli butter cabbage
            carrot celery cheese cherry chicken chocolate cinnamon cucumber dessert eggplant fig flour
            garlic ginger grape hazelnut honey leek lemon lentil lettuce lime melon mushroom mustard
            noodle olive onion orange parsley pasta peach pear pepper pineapple plum potato pumpkin
            radish raspberry rice rosemary salmon salt sauce soup spinach strawberry tomato vanilla
            walnut watermelon yogurt
        """,
        'nature': """
            acorn algae ant bark bay bear bee birch bloom branch brook butterfly canyon cave cedar
            cliff coast coral creek deer dolphin dune eagle elm fern field finch fir forest fox frog
            glacier grass grove hill insect lake leaf lichen meadow moss mountain oak otter owl palm
            petal pine pond prairie rabbit reef river root sand seed shell shore shrub sparrow spruce
            stream swan tide trunk valley vole wetland willow wolf
        """,
        'sports': """
            athlete badminton baseball basketball bench bicycle bowling boxing captain champion coach
            competition court cricket cycling dance defense drill endurance exercise fencing field
            finish fitness football game goal goalkeeper golf gymnastics handball hockey hurdle javelin
            jersey jogging jump lane league marathon match medal net offense paddle penalty pitch
            player race racket referee relay rowing rugby skating skiing sprint stadium striker
            swimming team tennis track tournament training trophy volleyball wrestling
        """,
        'arts': """
            actor album ballet brush canvas ceramic charcoal cinema clay collage color comedy composition
            concert costume craft dance design director drawing duet easel edition exhibition fabric
            film frame fresco gallery glaze graphic harmony illustration ink instrument jazz landscape
            literature melody model mosaic mural museum novel opera orchestra painting palette paper
            pastel performance photograph piano play poem portrait print rehearsal rhythm sculpture
            sketch stage studio theater violin watercolor
        """,
    },
    'fr': {
        'travel': """
            aéroport agence arrivée auberge autobus avion bagage bateau billet boussole cabine camping
            car carte chauffeur chemin citoyen croisière départ détour douane escale excursion ferry
            frontière gare gîte guide hébergement hôtel île itinéraire lac littoral logement métro
            montagne monument musée navette nuitée passager passeport péage plage port quai randonnée
            réservation retour route sac safari séjour station taxi terminal touriste trajet tramway
            train transfert transport traversée vacances valise visa visite voyage wagon
        """,
        'weather': """
            air averse automne avalanche brise brouillard bruine canicule chaleur ciel climat condensation
            cyclone degré dégel déluge éclair éclaircie été flocon foudre fraîcheur froid gel givre
            glace grêle humidité hiver inondation isobare météo mousson neige nébulosité nuage nuit
            orage ouragan ozone pluie précipitation prévision printemps rafale rayonnement refroidissement
            rosée saison sécheresse soleil solstice souffle tempête température thermomètre tonnerre
            tornade tourbillon turbulence typhon vapeur vent visibilité zénith
        """,
        'economy': """
            achat action actif argent assurance banque bénéfice bilan bourse budget capital carte
            chèque commerce commission concurrence contrat coût crédit croissance débiteur dette
            devise dividende droit économie emprunt entreprise excédent exportation facture faillite
            finance fiscalité fonds gain importation impôt inflation investissement loyer marge marché
            monnaie obligation offre paiement patrimoine pénurie perte placement pouvoir prix production
            profit recette remboursement rendement revenu risque salaire solde stock subvention taux
            taxe transaction transfert trésorerie valeur vente
        """,
        'medicine': """
            abdomen ambulance anatomie articulation bandage blessure bras cartilage cellule cerveau
            cheville chirurgie clinique cœur comprimé consultation coude crâne dent diagnostic digestion
            docteur douleur examen fièvre fracture gorge guérison hôpital hygiène injection intestin
            jambe ligament maladie médicament médecine muscle nerf ordonnance organe os pansement
            patient peau pharmacie pilule plâtre pouls poumon prévention régime remède respiration
            rétine salive sang seringue soin squelette symptôme thérapie tissu toux traitement vaccin veine
        """,
        'technology': """
            algorithme antenne application archive audio batterie bibliothèque boîte câble caméra canal
            capteur carte casque chargeur circuit clavier clic logiciel code compilateur composant
            console curseur disque donnée dossier écran fichier filtre format gadget graphisme
            hébergement icône image imprimante ingénierie interface internet laser lien matériel
            mémoire microphone modem moniteur navigateur numérique ordinateur périphérique pixel
            plateforme processeur programme protocole réseau robot routeur sauvegarde scanner serveur
            stockage tablette téléchargement télécommande terminal transistor vidéo
        """,
        'psychology': """
            affection ambition angoisse apprentissage assurance attention attitude autonomie aversion
            biais calme caractère choix cognition colère compassion comportement concentration confiance
            conflit conscience coopération courage créativité croyance curiosité décision désir empathie
            émotion enfance espoir esprit estime expérience fatigue frustration habitude honte identité
            imagination impression instinct intelligence intuition jalousie joie jugement langage
            logique mémoire motivation observation patience pensée perception personnalité peur
            plaisir raisonnement réflexion repos résilience sensation sentiment souvenir stress
            tristesse volonté
        """,
        'food': """
            abricot ail amande ananas artichaut asperge aubergine avocat banane basilic betterave
            beurre biscuit brocoli cacao cannelle carotte céleri cerise champignon chocolat chou
            citron concombre courgette crème farine fève figue fraise framboise fromage gingembre
            haricot lait laitue lentille mangue melon miel moutarde navet noisette noix oignon olive
            orange pain paprika pâte pêche persil poire poireau pois poivre pomme poulet prune
            radis raisin riz romarin salade saumon soupe tomate vanille yaourt
        """,
        'nature': """
            abeille algue arbre baie bambou branche bruyère buisson cascade cèdre cerf champ chêne
            chouette côte crique cygne dune écureuil feuille falaise fleur fleuve forêt fourmi
            fougère glacier gland grenouille grotte herbe hibou hirondelle hêtre insecte lac lierre
            lichen loutre marais marée mer mousse montagne mouette nid nuée orme ours oiseau
            papillon parc pétale pierre pin plage pollen prairie racine récif renard rivière roche
            roseau ruisseau sable sapin saule sentier souche source terre tronc vallée
        """,
        'sports': """
            arbitre arc arène athlète attaque aviron badminton ballon basket batte boxe but capitaine
            carrière championnat club compétition corde course cyclisme danse défense départ disque
            endurance entraîneur entraînement équipe escrime exercice finale football gardien golf
            gymnastique handball haltère haie hockey javelot joueur karaté lancer ligue maillot marche
            marathon match médaille natation patinage penalty piscine piste podium raquette relais
            record rugby saut score ski sport sprint stade tacle terrain tennis tournoi trophée
            vélo vitesse volley
        """,
        'arts': """
            acteur album aquarelle argile atelier auteur ballet bande batterie cadence cadre caméra
            canevas céramique chant chanson chorale cinéma collage comédie composition concert
            contrebasse costume couleur crayon danse décor dessin duo encre estampe exposition
            fable film galerie gravure guitare harmonie illustration instrument jazz lumière manuscrit
            masque mélodie mise modèle mosaïque musée musique nature note opéra orchestre papier
            pastel peinture photographie piano pinceau plan poème portrait répétition roman rythme
            scène sculpture studio tableau théâtre tissu toile vernis violon
        """,
    },
}

WORD_BANKS = {
    language: {category: tuple(words.split()) for category, words in categories.items()}
    for language, categories in WORD_BANKS.items()
}
