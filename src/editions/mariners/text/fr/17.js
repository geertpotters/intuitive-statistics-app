'use strict';
merge(LANG.fr.exp, {
  '17.1': {
    lead: 'Trois capteurs de la salle des machines, suivis pendant les six heures d’une manœuvre. Avant qu’un ordinateur puisse regrouper ce qui se ressemble, quelqu’un doit dire ce que « se ressembler » signifie. Ce quelqu’un, c’est vous.',
    lab: { x: 'Heure', y: 'Valeur mesurée' },
    q: 'B réagit exactement comme A, mais à un niveau bien plus élevé. C a à peu près le même niveau que A, et réagit à l’inverse. Quel capteur ressemble le plus à A ?',
    why: 'Si vous demandez quels capteurs donnent à peu près la même valeur, le niveau compte. Si vous demandez quels capteurs réagissent ensemble, la forme compte.',
    tries: ['Passez du niveau à la forme. Quelle paire est chaque fois la plus proche ?', 'Gardez le niveau, et abaissez B pas à pas. À partir d’où A préfère-t-il B à C ?', 'Comparez la forme, et réglez la réponse de C sur 0,25 : presque plate, mais au même rythme que A. À quelle distance sont-ils à présent ?', 'Utiliseriez-vous le niveau ou la forme pour des navires de consommation journalière semblable ? Et pour des capteurs qui réagissent au même défaut ?'],
    find: 'La distance en ligne droite compare des niveaux : elle associe donc A et C. La distance de corrélation ne regarde que les montées et les descentes : elle met donc A et B à distance 0 et C à l’autre bout, à 2. Aucune n’est bonne ou mauvaise. L’erreur est de laisser choisir le logiciel, car il prend toujours la ligne droite et ne le dit jamais. Notez que la corrélation ignore aussi l’ampleur de la réaction : un capteur qui bouge à peine peut être à distance 0 d’un autre qui bouge beaucoup.'
  },
  '17.2': {
    opts: { data: { iris: 'Navires' } },
    q: 'Les 150 navires de l’expérience 11.2 appartiennent à trois types. Vous demandez trois groupes à k-means, sans montrer les noms. Les groupes seront-ils les types ?',
    o: ['Oui, exactement', 'Un type parfaitement, les deux autres mélangés', 'Pas du tout'],
    why: 'Les porte-conteneurs sont à part. Entre les vraquiers et les pétroliers, il n’y a pas d’écart : k-means coupe donc le nuage en deux moitiés compactes.',
    tries: ['Faites défiler les navires pas à pas. Quand les centres cessent-ils de bouger ?', 'Prenez le grand groupe avec deux petits, et jouez dix fois à partir de nouveaux centres. Arrivez-vous toujours au même endroit ?', 'Regardez les trois longues bandes, comme le trafic sur trois voies. Qu’en fait k-means, et pourquoi ?', 'Demandez cinq groupes là où il y en a trois. k-means proteste-t-il ?']
  },
  '17.3': {
    lead: 'Quinze échantillons d’huile, prélevés un même matin sur l’eau et les quais d’un port, chacun analysé pour six composés marqueurs. Un seul déversement dérive-t-il, ou y en a-t-il plusieurs ? Construisez un arbre : reliez les deux plus proches, puis les deux suivants, jusqu’à ce que tout se tienne. (Chiffres inventés.)',
    params: { sd: 'Bruit au sein d’une même huile (mg/kg)' },
    acts: { again: 'Prendre d’autres échantillons' },
    reads: { ok: 'Accord avec les vraies sources (1 = parfait)' },
    lab: { low: 'Numéro de l’échantillon, et sa vraie source' },
    q: 'Deux échantillons sont côte à côte au bas de l’arbre. Se ressemblent-ils ?',
    tries: ['Retournez les branches plusieurs fois. Qu’est-ce qui change, et qu’est-ce qui reste ?', 'Coupez l’arbre en 2, 3 et 5 groupes. Quelle coupe défendriez-vous devant le capitaine de port ?', 'Portez le bruit à 6 ou plus. Obtenez-vous encore un bel arbre ? Montre-t-il encore les sources ?', 'Gardez ce bruit, et choisissez les membres les plus proches. Que deviennent les tailles des groupes ?'],
    find: 'Avec peu de bruit, de longues branches séparent trois groupes, et chaque méthode trouve les trois huiles. Ce sont ces longs segments verticaux qu’il faut chercher. Augmentez le bruit, et vous obtenez toujours un arbre avec des branches et des groupes, mais ils ne suivent plus les sources : un arbre a toujours l’air convaincant. Les membres les plus proches donnent alors un grand groupe et quelques traînards, car un seul pont de points suffit à relier deux groupes. Si votre conclusion dépend de la méthode, dites-le, et ne vous y fiez pas trop. (Dans une vraie affaire, la comparaison est le travail d’un laboratoire de police scientifique.)'
  },
  '17.4': {
    find: 'Quand les groupes sont bien écartés, les deux méthodes trouvent le bon nombre. Dans un seul nuage sans structure, la silhouette choisit quand même un nombre de groupes, et seule la statistique gap dit un. C’est pourquoi il faut poser cette question d’abord. Rapprochez les groupes, et la statistique gap devient prudente : elle dit un avant vous. Aucune des deux ne connaît le registre des navires. Pour les 150 navires de l’expérience 11.2, la silhouette dit deux, alors que le registre compte trois types, pour des raisons que ces quatre mesures ne montrent pas.'
  },
  '17.5': {
    opts: { data: { iris: 'Navires' } },
    lab: { real: { iris: '3 types' } },
    why: 'Les groupes dus au hasard reviennent rarement : la stabilité est donc un bon signe. Mais la différence entre deux enregistreurs de données revient elle aussi à chaque fois.',
    tries: ['Faites-le 50 fois pour les navires avec 2 groupes, puis avec 3.', 'Demandez 5 groupes de navires. Quelle partie de l’image change d’une fois à l’autre ?', 'Prenez maintenant le nuage sans groupes. À quel point des groupes qui n’existent pas sont-ils stables ?', 'Prenez plusieurs fois un autre nuage, avec 2 à 6 groupes. Quel est le meilleur accord que vous tiriez de rien ?'],
    find: 'Deux groupes de navires reviennent identiques à chaque fois, et trois presque (au-dessus de 0,9), bien que le troisième groupe ne suive pas les types du registre. Avec plus de groupes, l’accord baisse, car les coupes passent au milieu d’un nuage. Dans un nuage sans groupes, l’accord est d’ordinaire bien plus faible, mais il n’est pas nul, et de temps en temps il est assez élevé. La stabilité est donc nécessaire et pas suffisante. Elle vous dit que vous trouveriez les mêmes groupes dans des données recueillies de la même façon. Savoir s’ils veulent dire quelque chose est une question pour de nouvelles données.'
  },
  '17.6': {
    title: 'Le défaut qui n’existait pas',
    lead: 'Deux cents moteurs, cinquante canaux de capteurs, et rien que du bruit. Vous classez les moteurs en deux groupes, puis vous testez chaque canal pour une différence entre les groupes, avec une bonne correction pour les tests multiples. Combien de symptômes du « nouveau défaut » trouvez-vous ?',
    params: { test: 'Quels canaux testez-vous ?', d: 'Vraie différence entre deux sortes de moteurs, dans 10 des canaux (SD)' },
    opts: { test: { same: 'Les canaux qui ont formé les groupes', other: 'D’autres canaux' } },
    acts: { again: 'Prendre d’autres moteurs' },
    reads: { hit: 'Symptômes trouvés', true: 'Vrais symptômes parmi eux', n: 'Canaux testés' },
    lab: { gene: 'Canal', best: 'Valeur du canal {j}' },
    q: 'Il n’y a aucune structure dans ces données. Combien des 50 canaux diffèrent significativement entre les deux groupes, après la correction ?',
    why: 'Les groupes ont été faits pour différer le plus possible précisément dans ces canaux. Bien sûr qu’ils diffèrent.',
    tries: ['Prenez quelques fois d’autres moteurs. Combien de symptômes trouvez-vous à chaque fois, et quelle est la plus petite valeur p ?', 'Testez maintenant les canaux qui n’ont joué aucun rôle dans la formation des groupes. Que reste-t-il ?', 'Créez deux vraies sortes de moteurs, avec une vraie différence de 1 SD. Survivent-elles au test honnête ?', 'Et une vraie différence de 0,5 écart-type ? Que vous disent les deux approches ?'],
    find: 'Avec du bruit pur, vous trouvez quinze à vingt « symptômes », avec de très petites valeurs p. Le test t demande à quel point la différence serait surprenante si les groupes avaient été formés sans regarder les données, mais ils ont été formés en les regardant. Aucune correction pour les tests multiples ne répare cela. Testez sur des canaux qui n’ont pas formé les groupes, et le défaut disparaît, comme il se doit. Une vraie différence survit à ce test si elle est assez grande. Mieux vaut encore une autre sorte de preuve : ouvrez le moteur et regardez.'
  }
});
