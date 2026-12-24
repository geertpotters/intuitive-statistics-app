'use strict';
merge(LANG.fr, {
  ui: {
    title: 'Statistique intuitive pour gens de mer',
    simulated: 'Les données de cette application sont simulées et les chiffres sont inventés, sauf pour les jeux de données fournis avec R, qui sont nommés comme tels. Rien dans cette application n’est une limite opérationnelle.'
  },
  modules: { 1: 'Penser en statisticien, en mer' },
  intro: {
    1: 'Vous ne voyez jamais tous les voyages, seulement un échantillon. Que vous apprend cet échantillon, et de combien peut-il se tromper ?',
    8: 'Des données brutes à une phrase dans votre rapport : toute la route, étape par étape, avec une décision à chaque étape.',
    9: 'Le pilote embarque ou non, un moteur démarre ou non, un certain nombre d’alarmes par quart : de telles données ne suivent pas une droite avec des erreurs normales. Comment les modéliser ?',
    11: 'Quatre mesures par navire, ou 500 canaux de capteurs par moteur : personne ne peut regarder autant de dimensions. Comment trouver la vue qui en montre le plus ?',
    13: 'Deux facteurs à la fois : vitesse et assiette, revêtement et route. L’effet du premier dépend-il du second ?',
    14: 'Dix rapports de midi d’un seul navire ne font pas dix navires. Comment les utiliser tous sans se leurrer ?',
    15: 'Combien de temps avant que quelque chose lâche ? Et que faire des pièces qui fonctionnent encore ?',
    16: 'Et s’il n’y a pas de formule, ou si vous ne croyez pas à ses hypothèses ? Laissez alors l’ordinateur répéter l’étude, avec les données que vous avez.'
  },
  guide: {
    names: 'Remplacez my_data et les noms de colonnes (y, x, group, unit) par les vôtres.',
    ask: {
      cwhat: 'Qu’avez-vous mesuré sur chaque unité ?',
      nrep: 'Combien de mesures avez-vous par unité ?',
      trep: 'Combien de mesures avez-vous par unité ?',
      crep: 'Combien de réponses avez-vous par unité ?',
      corep: 'Combien de comptages avez-vous par unité ?',
      rrep: 'Combien de mesures avez-vous par unité ?',
      lrep: 'Combien de réponses avez-vous par unité ?'
    },
    hint: {
      factors: 'Un facteur est quelque chose que vous faites varier ou qui sert à trier, comme le revêtement, la route ou le type de navire.',
      nrep: 'Une unité est ce qui a reçu le traitement de façon indépendante : un navire, un moteur, un équipage. Dix rapports de midi d’un navire sont dix mesures sur une unité.',
      trep: 'Une unité est ce qui a reçu le traitement de façon indépendante : un navire, un moteur, un équipage.',
      crep: 'Plusieurs réponses viennent-elles du même navire, du même moteur ou de la même personne ?',
      corep: 'Plusieurs comptages viennent-ils du même navire, du même port ou de la même personne ?',
      rrep: 'Plusieurs points viennent-ils du même navire, du même moteur ou de la même personne ?',
      lrep: 'Plusieurs réponses viennent-elles du même navire, du même moteur ou de la même personne ?'
    },
    say: {
      aim: { plan: 'Prévoir combien d’unités il me faut' },
      cwhat: { number: 'Une mesure (carburant, temps, température)', count: 'Un comptage (alarmes, anomalies)', time: 'Le temps jusqu’à ce que quelque chose lâche ou arrive' },
      rwhat: { number: 'Une mesure (carburant, temps, température)', yesno: 'Oui ou non (tombé en panne ou non)', count: 'Un comptage (alarmes, anomalies)', time: 'Le temps jusqu’à ce que quelque chose lâche ou arrive' }
    },
    leaf: {
      T: { check: 'Chaque valeur vient d’une autre unité, et aucune valeur ne domine son groupe.', other: 'Avec des valeurs aberrantes nettes, comparez les rangs (Mann–Whitney). Si les mêmes unités figurent dans les deux groupes, utilisez le test t apparié.' },
      PT: { what: 'Chaque unité est son propre témoin : la variation entre unités disparaît donc. Le test travaille sur les différences.', other: 'Avec des différences asymétriques, utilisez le test des rangs signés de Wilcoxon. Avec plus de deux mesures par unité, utilisez un modèle mixte.' },
      MW: { check: 'Chaque valeur vient d’une autre unité. Si les deux groupes diffèrent aussi par leur forme, ne parlez pas de différence entre médianes.' },
      PERM: { check: 'Les unités doivent être indépendantes, car le mélange suppose que chaque étiquette aurait pu tomber sur n’importe laquelle.' },
      KW: { check: 'Chaque valeur vient d’une autre unité. Avec très peu de valeurs par groupe, les rangs ne peuvent presque rien montrer.' },
      TWOWAY: { check: 'Les résidus, comme dans une ANOVA ordinaire. Avez-vous autant d’unités dans chaque combinaison ? Sinon, l’ordre des facteurs commence à compter (types I, II et III).' },
      LMM: { what: 'Le modèle sait quelles mesures appartiennent à la même unité. Vous les utilisez toutes, sans prétendre qu’elles sont indépendantes.', check: 'Comptez les unités, pas les mesures. Avec moins de cinq unités environ par groupe, aucun modèle ne peut vous sauver.', other: 'Avec autant de mesures pour chaque unité, un test sur une moyenne par unité vous donne presque la même réponse, plus simplement.' },
      CHI: { check: 'Chaque unité figure dans une seule case. Tous les effectifs attendus sont d’environ 5 ou plus.' },
      FISHER: { check: 'Chaque unité figure dans une seule case.' },
      GLMM: { what: 'Un modèle pour oui ou non qui sait quelles réponses viennent de la même unité. Les effets sont des rapports de cotes.', other: 'Avec une réponse par unité, la régression logistique ordinaire suffit.' },
      NB: { what: 'Un modèle pour des comptages qui varient plus que le hasard seul, comme le font d’ordinaire les nombres d’alarmes, de défauts et d’incidents. Ses effets sont des rapports de taux.' },
      CMM: { what: 'Un modèle de Poisson (ou binomial négatif) qui sait quels comptages viennent du même navire ou du même port.', check: 'Comptez les navires ou les ports, pas les comptages. Les comptages varient-ils plus que Poisson ne le permet ? Utilisez alors la version binomiale négative.', other: 'Vous pouvez aussi additionner les comptages par navire et utiliser un modèle ordinaire pour comptages.' },
      SURV: { what: 'Les courbes montrent quelle part attend encore, et le test les compare. Les unités à qui rien n’est encore arrivé comptent aussi, aussi longtemps que vous les avez suivies.', check: 'Pourquoi certaines unités ont-elles quitté l’étude tôt ? Si cela a un rapport avec le résultat (une pièce remplacée parce qu’elle fuyait déjà), les courbes sont trompeuses.' },
      POWERLAW: { what: 'Sur des échelles logarithmiques, une loi de puissance devient une droite, et la pente est l’exposant. C’est ainsi que la taille d’un navire et la puissance de son moteur sont liées.' },
      LOGIT: { what: 'La probabilité d’un oui suit une courbe en S. L’effet est un rapport de cotes, et vous pouvez calculer à quel x la moitié des réponses sont oui.', other: 'Si plusieurs réponses viennent de la même unité, utilisez la version avec un effet aléatoire.' },
      PCA: { check: 'Réduisez les variables si elles ont des unités différentes. Et colorez le graphique par laboratoire ou par voyage, en plus du groupe.' },
      POWER: { what: 'Vous décidez quelle différence compterait, estimez la dispersion, et calculez combien d’unités il vous faut pour la trouver, avant de commencer.' },
      CLUSTER: { what: 'Elle classe les unités en groupes dont les membres se ressemblent. k-means convient à beaucoup d’unités et à des groupes compacts ; un arbre montre comment les groupes sont liés entre eux.', other: 'Connaissez-vous déjà les groupes, et voulez-vous y affecter de nouvelles unités ? C’est de la classification supervisée, qui a ses propres méthodes. Et ne testez jamais les groupes sur les variables qui les ont formés.' }
    }
  },
  data: {
    how: ['Une ligne par observation, une colonne par variable, et les noms des colonnes dans la première ligne.', 'Enregistrez-le en CSV : dans Excel, choisissez Fichier, Enregistrer sous, CSV. Virgules, points-virgules et tabulations conviennent, et les virgules décimales aussi.', 'Laissez une cellule vide, ou écrivez NA, s’il manque une valeur.', 'Avez-vous mesuré le même navire, le même moteur ou la même personne plus d’une fois ? Ajoutez une colonne qui dit lequel c’était.'],
    example: {
      calls: 'Escales de 72 navires dans trois ports',
      engines: 'Températures d’échappement de douze moteurs',
      seals: 'Quatre-vingts joints d’arbre'
    },
    each: 'une unité (en haut : oui, en bas : non)',
    tick: 'Une petite marque sur une courbe est une unité que vous avez cessé de suivre avant que quelque chose n’arrive.',
    norepeat: 'Il y a une valeur par unité : rien n’est donc répété. Choisissez « Comparer des groupes ».',
    manyid: '{n} unités : trop pour les dessiner une à une. Les nombres à côté du graphique sont justes.',
    honest: 'chaque unité compte',
    k: {
      between: 'Chaque unité appartient à un groupe. Le modèle mixte compare les unités, pas les mesures.',
      within: 'Chaque unité a été mesurée dans les deux groupes. La ligne relie ses deux moyennes, et le test utilise les différences.',
      mix: 'Certaines unités figurent dans les deux groupes et d’autres dans un seul. Un modèle mixte en R sait le traiter (voir le code), cette page non.'
    },
    fewid: 'Il y a trop peu d’unités pour une comparaison.'
  },
  ex: {
    '1.a': {
      t: 'Des retards aux moyennes',
      q: 'Les retards des porte-conteneurs à un terminal ont un écart-type de {sd} min. Vous en notez {n}. Quelle est l’erreur standard de la moyenne ?',
      ok: '{sd} / √{n} = {sd} / {root} = {se} min. C’est de cela que la moyenne de votre liste varierait d’un échantillon à l’autre.',
      w: { sd: 'C’est la dispersion des retards eux-mêmes. Une moyenne de {n} retards varie moins que des retards isolés.' }
    },
    '1.b': {
      q: 'L’écart-type est de {sd} min, et vous voulez une erreur standard de {se} min. Combien d’escales vous faut-il ?',
      hint: 'De quel facteur la moyenne doit-elle être plus stable qu’une seule escale ? La taille de l’échantillon est le carré de ce facteur.',
      ok: '{sd} / {se} = {k}, et {k}² = {n} escales. Être deux fois plus précis en demanderait quatre fois plus.',
      w: { root: '{k} est le facteur que vous gagnez en précision. Il vous faut son carré en escales.' }
    },
    '1.c': {
      s: { scale: 'L’horloge de la passerelle avance de 20 minutes, et vous l’utilisez pour chaque arrivée.', small: 'Vous n’avez le temps de noter que quatre escales par semaine.', net: 'Votre liste ne contient que les navires qui ont appelé le pilote à temps.', clumsy: 'Vous lisez les marques de tirant d’eau sans soin, parfois trop haut, parfois trop bas.', reply: 'Vous envoyez un questionnaire à un échantillon aléatoire de capitaines, et ce sont surtout les satisfaits qui répondent.', blank: 'Vous avez oublié de soustraire le poids du flacon vide de tous vos échantillons d’huile.' },
      ok: { scale: 'Chaque moyenne est en retard de 20 minutes : le centre se déplace et la dispersion reste la même. Plus d’arrivées n’y changent rien.', small: 'Une moyenne de quatre escales varie fortement, mais en moyenne elle est juste. Plus d’escales aideraient ici.', net: 'Les navires bien organisés sont surreprésentés : chaque retard moyen est donc trop faible.' }
    },
    '2.a': {
      t: 'Une panne parmi les écluses',
      q: 'Vous avez chronométré {n} éclusages. Pendant l’un d’eux, la porte est tombée en panne. Quelle est la médiane ?',
      ok: 'Dans l’ordre, {med} min se trouve au milieu. La panne de {out} min tire la moyenne jusqu’à {mean} min, et la médiane ne s’en aperçoit pas.',
      w: { mean: 'C’est la moyenne. La panne de {out} min l’a tirée vers le haut.' }
    },
    '2.b': {
      q: 'Quel est l’écart-type de ces quatre pilotages ?',
      ok: 'La moyenne est de {m} min et la somme des carrés des écarts vaut {ss}. Divisée par n − 1 = 3, elle donne une variance de {v} min², dont la racine est {sd} min.',
      w: { n: 'Vous avez divisé par 4. La moyenne vient des quatre mêmes pilotages : divisez donc par n − 1 = 3.', var: 'C’est la variance, en min². Prenez la racine carrée pour revenir aux minutes.' }
    },
    '2.c': {
      s: { trees: 'Vous avez mesuré la longueur de navires tous construits sur les mêmes plans.', seeds: 'Vous avez compté les anomalies par inspection. La plupart des navires en ont quelques-unes, certains énormément.', wound: 'Vous avez noté combien de jours il fallait pour terminer une réparation. Pour quelques navires, cela a pris des mois.', leaves: 'Vous avez comparé 200 positions de midi avec le plan, et l’histogramme des différences est une belle cloche.', genes: 'Vous avez compté les alarmes de 500 canaux. Une poignée d’entre eux sont mille fois plus actifs que les autres.', scale: 'Vous avez mesuré la même citerne 40 fois pour savoir à quel point votre jauge de niveau est précise.' },
      ok: { trees: 'Des navires construits sur les mêmes plans varient symétriquement autour d’une moyenne.', seeds: 'Des comptages avec une longue queue : la médiane dit ce que trouve une inspection typique.', genes: 'Ces quelques canaux détermineraient la moyenne à eux seuls. Un logarithme serait aussi une bonne idée.' }
    },
    '3.b': {
      o: { ill: 'La difficulté de la manœuvre' },
      w: { ill: 'De quelle manœuvre s’agirait-il ?' },
      s: { shoes: 'Les membres d’équipage qui ont plus de cheveux gris connaissent plus de ports.', drug: 'Les navires qui ont demandé un remorqueur de plus ont été endommagés plus souvent que les autres.' },
      ok: { shoes: 'Les membres d’équipage plus âgés ont plus de cheveux gris, et ils naviguent depuis plus longtemps.', drug: 'Les capitaines demandent un remorqueur de plus quand il vente fort et que le poste est étroit. Pour juger les remorqueurs, il faudrait comparer des manœuvres aussi difficiles.' }
    },
    '3.c': {
      s: { coral: 'Les navires qui font plus d’exercices ont moins d’accidents.', coralx: 'faire plus d’exercices', coraly: 'le plus petit nombre d’accidents', nitrogen: 'Les moteurs dont on change l’huile plus souvent tombent moins en panne.', nitrogenx: 'changer l’huile plus souvent', nitrogeny: 'le plus petit nombre de pannes', sleep: 'Les officiers qui dorment plus longtemps réagissent plus vite.', sleepx: 'dormir plus longtemps', sleepy: 'la réaction plus rapide' }
    },
    '4.a': {
      q: 'Vous avez chronométré {n} pilotages : une moyenne de {m} min et un écart-type de {sd} min. Quelle est la limite supérieure de l’intervalle de confiance à 95% ? (Prenez 2 comme facteur.)',
      ok: 'L’erreur standard est {sd} / √{n} = {se} min. L’intervalle va de {low} à {up} min.',
      w: { sd: 'Vous avez utilisé l’écart-type. Il décrit des pilotages isolés ; pour la moyenne, il vous faut l’erreur standard.' }
    },
    '4.b': {
      q: 'Avec un nouveau revêtement, les navires consomment moins de carburant : l’intervalle de confiance à 95% de l’économie va de {lo} à {hi} t par jour. Quelle phrase est juste ?',
      o: { method: 'Cette méthode capture la vraie économie dans 95% de toutes les études', prob: 'Il y a 95% de chances que la vraie économie se trouve entre {lo} et {hi} t par jour', plants: '95% des navires économisent entre {lo} et {hi} t par jour', repeat: 'Dans 95% des nouvelles études, l’économie se trouvera entre {lo} et {hi} t par jour' },
      ok: 'La vraie économie est fixe et ne saute pas d’une valeur à l’autre. Ce qui change d’une étude à l’autre est l’intervalle, et 95% de ces intervalles contiennent la vérité.',
      w: { prob: 'Tentant, et presque tout le monde le dit. Mais la vraie économie est un nombre fixe : elle est dans cet intervalle ou elle n’y est pas.', plants: 'L’intervalle porte sur l’économie moyenne, pas sur des navires isolés. Ceux-ci varient bien davantage.' }
    },
    '4.c': {
      q: 'Une économie de {m} t par jour ou plus rentabiliserait le nouveau revêtement. L’intervalle à 95% va de {a} à {b} t par jour. Que concluez-vous ?',
      hint: 'Comparez l’intervalle à deux valeurs : à zéro, et à {m} t par jour.',
      x: 'Économie (t par jour)',
      rel: 'rentable',
      o: { big: 'Il y a une économie, et elle est assez grande pour compter', small: 'Il y a une économie, mais elle est trop petite pour compter', none: 'S’il y a une économie, elle est trop petite pour compter' },
      ok: { big: 'Tout l’intervalle se trouve au-dessus de {m} t par jour. Même la valeur la plus basse compterait.', small: 'L’intervalle exclut zéro : l’économie est donc significative. Mais il reste sous {m} t par jour : réelle et sans importance.', open: 'Zéro est encore possible, et une économie pertinente aussi. « Non significatif » n’est pas la même chose que « pas d’effet ».', none: 'Zéro est possible, et tout ce qui dépasse {m} t par jour est exclu. C’est ainsi que l’on montre que quelque chose ne compte pas.' },
      w: { big: 'Tout l’intervalle se trouve-t-il au-dessus de {m} t par jour ?', small: 'Pour cette conclusion, zéro doit être hors de l’intervalle et {m} t par jour au-dessus de lui.', open: 'L’intervalle exclut bien l’un des deux : zéro, ou une économie pertinente.', none: 'Pour cette conclusion, zéro doit être dans l’intervalle et {m} t par jour en dehors.' }
    },
    '4.d': {
      q: 'Pour trouver une économie de {d} t par jour (SD {sd} t, puissance 80%), il vous faut {n} navires par groupe. Combien environ pour une économie de {h} t par jour ?',
      ok: 'Environ quatre fois plus : {n4} par groupe. Moitié moins d’effet demande quatre fois plus de navires, et c’est pourquoi les petits effets coûtent si cher.',
      w: { half: 'Un effet plus petit est plus difficile à trouver : il vous faut donc plus de navires.' }
    },
    '5.a': {
      hint: 'Une comparaison, une relation, ou des effectifs par catégorie ? Combien de groupes ? Et les valeurs viennent-elles des mêmes unités ?',
      s: { wings: 'Vous comparez le temps d’accostage de 20 navires avec propulseur d’étrave et de 20 sans. Les valeurs semblent normales.', patients: 'Vous mesurez la température d’échappement de dix moteurs, avant et après une révision. Les changements semblent normaux.', temps: 'Vous testez 60 détecteurs de chacune de trois marques, et comptez combien réagissent à temps.', soil: 'Vous voulez savoir de combien la consommation journalière augmente pour chaque décimètre de tirant d’eau en plus.', mites: 'Vous comptez les anomalies de 14 navires d’une flotte et de 14 d’une autre. Quelques navires ont une très longue liste.', diets: 'Vous faites tourner quatre groupes de 15 moteurs avec quatre huiles de graissage différentes et comparez leur usure. Les valeurs semblent normales.', larvae: 'Vous comparez la durée des réparations dans trois chantiers, dix navires par chantier. Chaque chantier a eu quelques navires qui sont restés une éternité.', sides: 'Vous donnez à 16 navires un nouveau revêtement à bâbord et l’ancien à tribord. Les différences de salissure semblent normales.', moss: 'Vous notez pour 120 escales si le navire était en retard, et s’il est arrivé de jour ou de nuit.', width: 'Vous comparez la température des paliers de 25 pompes d’un fabricant avec 25 d’un autre. Les valeurs semblent normales.' },
      ok: { patients: 'Deux fois les dix mêmes moteurs : le test t apparié, sur les changements.', temps: 'Vous comptez des détecteurs par catégorie (à temps ou non, trois marques) : le test du khi-deux.', diets: 'Quatre groupes avec une mesure normale : l’ANOVA, et Tukey pour savoir quelles huiles diffèrent.', sides: 'Les deux côtés appartiennent au même navire : ils forment donc une paire. C’est le test t apparié.', moss: 'Deux catégories, comptées par escale : le test du khi-deux.' },
      w: { PT: 'Ce test a besoin de paires : le même navire ou moteur, mesuré deux fois.' }
    },
    '5.b': {
      q: '{s} : {c} au total, avec {f} mesures sur chacun. Le rapport donne n = {t}. Combien d’unités indépendantes y a-t-il ?',
      s: { coral: 'Une étude d’un nouveau revêtement a suivi des navires', leaves: 'Une étude de l’usure a examiné des moteurs principaux', cells: 'Une étude de la fatigue a suivi des officiers de quart' },
      ok: 'n = {c}. Les mesures sur une même unité se ressemblent. Elles rendent sa valeur plus précise, mais elles n’ajoutent pas d’unités.',
      w: { all: 'C’est ce que dit le rapport. Mais les mesures sur une même unité ne sont pas indépendantes.', per: 'C’est le nombre de mesures sur chaque unité.' }
    },
    '5.c': { q: 'Quelqu’un compte {f} mesures presque identiques par moteur comme {f} moteurs. De quel facteur son erreur standard est-elle trop petite ?' },
    '5.d': {
      q: 'Vous avez trouvé {a} navires en retard parmi ceux arrivés de nuit. Combien en attendriez-vous là si le retard et l’heure d’arrivée n’avaient aucun rapport ?',
      c0: 'en retard',
      c1: 'à l’heure',
      r0: 'nuit',
      r1: 'jour'
    },
    '6.a': {
      q: 'Pour un petit porte-conteneurs : conteneurs traités = {a} + {b} × heures au port. Combien de conteneurs attendez-vous pour une escale de {x} heures ?',
      hint: 'Remplacez les heures, et n’oubliez pas l’ordonnée à l’origine.',
      ok: '{a} + {b} × {x} = {y} conteneurs, en moyenne pour des escales de cette durée. (Les premières heures vont à l’amarrage, aux panneaux de cale et aux papiers.)'
    },
    '6.b': {
      q: 'Pour un petit porte-conteneurs : conteneurs traités = {a} + {b} × heures au port. Combien de conteneurs de plus attendez-vous pour une escale de {z} heures que pour une de {x} heures ?',
      hint: 'La pente est la différence par heure. L’ordonnée à l’origine disparaît.',
      ok: '{d} heures × {b} conteneurs par heure = {y} conteneurs de plus.',
      w: { one: 'C’est la différence pour une heure.', whole: 'C’est le nombre pour l’escale la plus longue elle-même, pas la différence.' }
    },
    '6.d': {
      t: 'De la tension au niveau',
      q: 'La droite d’étalonnage d’un capteur de niveau dans une citerne de purge est : tension = {b0} + {b1} × niveau. Le capteur donne maintenant {A} V. Quel est le niveau ?',
      ok: '({A} − {b0}) / {b1} = {c} m. Cela ne vaut que dans la plage de votre étalonnage.',
      w: { blank: 'Vous avez oublié de soustraire la tension de la citerne vide, l’ordonnée à l’origine de {b0}.', forward: 'Vous avez mis la tension à la place du niveau. Retournez l’équation.' }
    },
    '7.a': {
      q: 'Vous testez {m} canaux de capteurs au seuil de 5%. En réalité, aucun n’a de problème. Combien de résultats significatifs attendez-vous ?',
      ok: '5% de {m} font {e}. Tous sont faux, et tous ressemblent à un défaut.'
    },
    '7.e': {
      s: { three: 'Un rapport montre trois variables significatives. L’annexe mentionne que quinze ont été mesurées.', story: 'En parcourant les données, vous remarquez que seuls les quarts de nuit s’améliorent. Dans le rapport, vous écrivez : « Nous nous attendions à une amélioration des quarts de nuit. »', none: '« La nouvelle huile n’a pas d’effet sur l’usure (p = 0,40, six moteurs par groupe). »', stop: 'Vous testez après 10, 15 et 20 navires, et vous arrêtez dès que p passe sous 0,05.', group: 'L’étude entière n’a rien donné, sauf pour les pétroliers de plus de quinze ans. L’introduction traite maintenant des pétroliers de plus de quinze ans.', six: '« Les deux types de pompes sont identiques, car la différence n’était pas significative (n = 8). »' },
      ok: { story: 'Les données vous ont donné l’idée : elles ne peuvent donc pas aussi la tester. Dites que c’est exploratoire, et testez-la sur de nouveaux quarts.', none: 'Six moteurs par groupe peuvent manquer un grand effet. Donnez l’intervalle : il montre ce qui est encore possible.', stop: 'Chaque regard est une nouvelle chance de fausse alerte. Fixez d’avance le nombre de navires.' }
    },
    '8.a': {
      o: { design: 'Décider du plan et du nombre d’unités' },
      s: { idea: 'Vous avez l’impression que ce nouveau revêtement « fait quelque chose ».', hyp: 'Vous attendez une différence de consommation moyenne entre les navires avec le nouveau revêtement et ceux avec l’ancien.', data: 'Le dernier navire a envoyé son rapport, et le tableau est complet.', result: 'Vous savez quelle est la taille de la différence, quelle est son incertitude, et si elle compte pour l’armateur.' },
      ok: { idea: 'Quelle variable, sur quels navires, comparée à quoi ? Sans cela, vous ne pouvez rien planifier.', hyp: 'Combien de navires, comment attribuer les revêtements, quelle est l’unité indépendante ? C’est le dernier moment où vous pouvez encore changer cela.' }
    },
    '8.b': {
      q: 'Les navires avec l’ancienne hélice parcourent en moyenne {c} milles marins par tonne de carburant, ceux avec la nouvelle {t}. De combien de pour cent les navires avec la nouvelle hélice vont-ils plus loin ?',
      hint: 'Divisez la différence par la moyenne de l’ancienne hélice.',
      ok: 'La différence est de {d} milles marins, et {d} / {c} = {q}%. Un armateur peut en faire plus que d’une valeur p.',
      w: { diff: 'C’est la différence en milles marins. Comparez-la à l’ancienne hélice.', other: 'Vous avez divisé par la nouvelle hélice. L’ancienne est la référence.', ratio: 'C’est la nouvelle distance en pourcentage de l’ancienne. Combien s’est ajouté ?' }
    },
    '8.c': {
      q: 'Avec {n} navires par groupe, vous trouvez une économie de {m} t par jour (intervalle à 95% de {lo} à {hi}, p = {p}). Qu’écrivez-vous ?',
      o: { open: 'Nous n’avons pas pu montrer d’économie ; tout ce qui se trouve entre {lo} et {hi} t par jour reste possible', none: 'Le revêtement n’a pas d’effet' }
    },
    '9.a': {
      t: 'La moitié d’entre eux',
      q: 'Pour les filtres à carburant d’un moteur : log de la cote qu’un filtre soit encore assez propre = {b0} − {b1} × semaines d’utilisation. Après combien de semaines la moitié d’entre eux sont-ils encore assez propres ? (Chiffres inventés.)',
      unit: 'semaines',
      hint: 'À une probabilité d’un demi, la cote vaut 1 et le log de la cote 0. Pour combien de semaines l’équation donne-t-elle zéro ?',
      ok: '{b0} − {b1} × semaines = 0 : la durée est donc {b0} / {b1} = {x} semaines.',
      w: { sign: 'Bonne taille, mauvais signe : une durée ne peut pas être négative.', int: 'C’est l’ordonnée à l’origine : le log de la cote d’un filtre tout neuf.' }
    },
    '9.b': {
      q: 'Pour les filtres à carburant d’un moteur : log de la cote qu’un filtre soit encore assez propre = {b0} − {b1} × semaines d’utilisation. Quelle est cette probabilité après {d} semaines ? (Entre 0 et 1. Chiffres inventés.)'
    },
    '9.c': {
      q: 'Dans une régression de Poisson, le coefficient du brouillard est {b}. De combien de pour cent le nombre de quasi-accidents augmente-t-il ?',
      ok: 'exp({b}) = {r} : {r} fois plus de quasi-accidents, soit {q}% de plus.'
    },
    '9.d': {
      s: { eggs: 'Vous notez combien de moteurs d’embarcations de sauvetage de chaque flotte démarrent du premier coup.', plate: 'Vous comptez les fausses alertes par quart sur un navire. La variance est égale à la moyenne.', site: 'Vous notez si une moule invasive est présente à chacun de 80 postes à quai.', reads: 'Vous comptez les alarmes par jour sur différents navires. La variance vaut dix fois la moyenne.', mass: 'Vous mesurez la consommation à différentes vitesses, et les résidus semblent normaux.', lice: 'Vous comptez les anomalies par inspection. La plupart des navires n’en ont aucune, quelques-uns en ont cinquante.', decay: 'Vous comptez les navires qui passent une bouée par heure, indépendamment les uns des autres, au cours de différents mois.', enzyme: 'Vous mesurez la pression dans les cylindres à différentes charges, avec partout la même dispersion.' },
      ok: { eggs: 'Tant sur tant : binomiale, avec démarré et non démarré.', lice: 'Les anomalies se concentrent sur quelques navires négligés. De tels comptages demandent la binomiale négative.', decay: 'Les navires arrivent indépendamment les uns des autres : Poisson.' }
    },
    '10.a': {
      q: 'Vous comparez deux huiles de graissage, avec {b} moteurs chacune. Dans chaque échantillon d’huile, vous mesurez {k} grandeurs, et vous mesurez chaque échantillon {t} fois. Cela donne {tot} valeurs. Pour une seule grandeur : que vaut n par huile ?',
      ok: 'n = {b} moteurs. Prenez d’abord la moyenne des {t} mesures répétées. Les autres grandeurs sont d’autres questions, pas des moteurs en plus.',
      w: { tech: 'Vous avez compté les mesures répétées. Elles montrent la précision du laboratoire, pas les différences entre moteurs.', both: 'C’est le nombre total de moteurs. Combien y en a-t-il par huile ?', half: 'Ce sont toutes les valeurs d’une huile, pour toutes les grandeurs et avec toutes les mesures répétées.' }
    },
    '10.b': {
      t: 'Trois séries pour le laboratoire',
      q: 'Vous avez {t} échantillons d’huile de navires avec le nouvel additif et {t} sans, et le laboratoire en analyse {n} par série. Quelle répartition est la meilleure ?',
      hint: 'Si une série donne des valeurs plus élevées qu’une autre, pouvez-vous encore comparer les huiles ?',
      run: 'Série {i} : {a} avec, {b} sans.',
      ok: 'Chaque série contient autant des deux. Si une série dévie, les deux sortes d’échantillons dévient ensemble, et la comparaison reste équitable.',
      w: { split: 'Si la première série donne des valeurs plus élevées, vous prendrez cela pour un effet de l’additif.', slope: 'Mieux que des séries séparées, mais leur part d’échantillons avec l’additif diffère encore. On peut faire sans cela.', first: 'La première série ne contient que des échantillons avec l’additif. Pour ceux-là, vous ne pouvez pas distinguer la série de l’additif.' }
    },
    '10.c': {
      q: 'De combien l’effet du nouvel écran est-il plus grand chez les officiers nouveaux à bord que chez les officiers expérimentés ?',
      hint: 'Calculez d’abord l’effet de l’écran dans chaque ligne, puis la différence entre les deux effets.',
      c0: 'ancien écran',
      c1: 'nouvel écran',
      r0: 'expérimenté',
      r1: 'nouveau à bord',
      cap: 'Nombre moyen de défauts trouvés dans un exercice',
      ok: 'Chez les officiers expérimentés, l’écran ajoute {d1}, chez les nouveaux {d2}. L’interaction est {d2} − {d1} = {i} : les lignes d’un graphique ne seraient pas parallèles.',
      w: { main: 'C’est l’effet moyen de l’écran. Il cache que les deux groupes d’officiers réagissent différemment.', second: 'C’est l’effet chez les nouveaux officiers eux-mêmes. Comparez-le à l’effet chez les officiers expérimentés.', first: 'C’est l’effet chez les officiers expérimentés.', sign: 'Bonne taille, mais inversez la soustraction : nouveau à bord moins expérimenté.' }
    },
    '10.d': {
      hint: 'Des différences connues, des différences inconnues, trop peu d’unités, ou un observateur qui en sait trop ?',
      o: { repl: 'Plus d’unités indépendantes' },
      s: { days: 'Le laboratoire ne peut analyser que huit échantillons par jour, et vous savez que les jours diffèrent.', litter: 'Vos navires appartiennent à cinq séries, et les navires jumeaux se ressemblent.', order: 'Les dix premiers navires qui entrent en cale sèche recevraient l’ancien revêtement. Ce sont peut-être les plus vieux.', bench: 'Vos plaques d’essai pendent le long d’un quai, et vous soupçonnez que chaque endroit ne reçoit pas le même courant, mais vous ignorez où.', mouse: 'Vous avez comparé un navire avec le nouveau revêtement et un avec l’ancien, avec cent rapports de midi chacun.', plate: 'Vous avez prélevé 24 échantillons dans la même citerne d’huile.', judge: 'Vous notez à l’œil l’encrassement des plaques d’essai, et vous espérez que la nouvelle peinture marche.', score: 'L’instructeur qui note l’exercice incendie a aussi donné la nouvelle formation.' },
      ok: { litter: 'Donnez chaque revêtement à des navires de chaque série. La série est alors un bloc.', order: 'Laissez décider sample(), pas l’ordre d’entrée en cale sèche.', bench: 'On ne peut pas former des blocs avec ce qu’on ne connaît pas. Le tirage au sort le répartit entre les peintures.', mouse: 'Cent rapports d’un seul navire restent un seul navire.', plate: 'La citerne est l’unité. Prélevez dans plus de citernes.', judge: 'Sans le vouloir, vous voyez ce que vous espérez. Codez les plaques, et ne faites lever le code qu’après.', score: 'Faites noter quelqu’un d’autre, ou ne dites pas quels équipages ont suivi la formation.' },
      w: { repl: 'Plus d’unités ne supprimeraient pas cette erreur.' }
    },
    '11.b': {
      q: 'Chaque point est un échantillon d’huile. Qu’est-ce qui les sépare le long de l’axe horizontal ?',
      key: 'Bleu : ancien additif. Orange : nouvel additif. Cercles : laboratoire 1. Carrés : laboratoire 2.',
      o: { group: 'L’additif', batch: 'Le laboratoire' },
      ok: { batch: 'Cercles et carrés sont séparés, et les couleurs sont mélangées. La plus grande différence de vos données vient du laboratoire, pas de l’additif.' }
    },
    '12.a': {
      q: 'Ce tableau contient {r} chemises de cylindre, avec une colonne par inspection ({t} inspections). Combien de lignes a-t-il une fois bien rangé, avec une ligne par observation ?',
      plant: 'chemise',
      week: 'inspection {i}',
      hint: 'Une observation est une chemise à une inspection.',
      ok: '{r} chemises × {t} inspections = {n} lignes, avec les colonnes chemise, inspection et usure. En R : pivot_longer().',
      w: { rows: 'C’est le nombre de chemises, comme maintenant. Chaque chemise a été mesurée plus d’une fois.', cols: 'C’est le nombre d’inspections.', cells: 'Vous avez compté aussi la colonne avec les noms des chemises.' }
    },
    '12.c': {
      hint: 'Des mesures de la mer, des animaux observés, des bulletins météo, ou tout le reste ?',
      o: { geo: 'EMODnet (mesures de la mer et des fonds marins)', gbif: 'OBIS (animaux et plantes observés en mer)', pdb: 'Le service météorologique national (messages météo des navires)' },
      s: { rna: 'Vous avez des sondages du fond marin dans les approches d’un port.', birds: 'Vous avez dix ans de baleines vues depuis la passerelle, avec lieu et date.', code: 'Vous avez les scripts R et les figures de votre rapport.', herb: 'Vous avez numérisé 4 000 observations d’oiseaux de mer tirées de vieux journaux de bord.', chip: 'Vous avez mesuré la salinité et la température de l’eau le long d’une route fixe.', table: 'Vous avez un tableau d’usure de moteurs pour lequel il n’existe pas d’archive spécialisée.', fold: 'Vous avez noté vent, pression atmosphérique et vagues toutes les six heures, comme navire d’observation bénévole.', crystal: 'Vous avez la pression atmosphérique et le vent tirés d’années de journaux de passerelle.' },
      ok: { rna: 'EMODnet rassemble des sondages de nombreux pays, pour que d’autres puissent les utiliser dans une carte des fonds marins.', birds: 'Dans OBIS, d’autres peuvent trouver vos observations par espèce et par lieu.', herb: 'Les observations d’espèces en mer ont leur place dans OBIS.', chip: 'Des mesures de l’eau de mer, c’est ce que rassemble EMODnet.', fold: 'Les services météorologiques recueillent ces messages des navires du monde entier, et les prévisions et les études du climat en dépendent.', crystal: 'Les vieux journaux de bord sont précieux pour la recherche sur le climat. Proposez-les au service météorologique.' },
      w: { geo: 'C’est pour les mesures de la mer et des fonds marins.', gbif: 'C’est pour savoir où et quand une espèce a été vue.', pdb: 'C’est pour les messages météo.' }
    },
    '13.a': {
      q: 'Quelle est la taille de l’effet de l’assiette {at} ?',
      hint: 'Restez dans une ligne : sur cul moins assiette nulle.',
      poor: 'assiette nulle',
      rich: 'sur cul',
      low: 'lent',
      high: 'rapide',
      cap: 'Consommation moyenne (t par jour)',
      s: { low: 'à basse vitesse', high: 'à grande vitesse' },
      ok: '{x} − {y} = {e} t par jour. C’est un effet simple : l’effet d’un facteur à un niveau de l’autre.',
      w: { main: 'C’est la moyenne sur les deux vitesses, l’effet principal.', other: 'C’est l’effet à l’autre vitesse.' }
    },
    '13.b': {
      y: 'Carburant (t par jour)',
      n0: 'assiette nulle',
      n1: 'sur cul',
      low: 'lent',
      high: 'rapide',
      o: { a: 'Seule la vitesse compte', b: 'Seule l’assiette compte', inter: 'L’effet de l’assiette dépend de la vitesse' },
      ok: { a: 'Les lignes sont plates (l’assiette ne fait rien) et écartées (la vitesse fait quelque chose).', b: 'Les lignes sont inclinées (l’assiette fait quelque chose) et presque superposées (la vitesse ne fait rien).', inter: 'Les lignes ne sont pas parallèles. L’effet de l’assiette est différent à grande vitesse : ne rapportez donc pas un effet unique.' }
    },
    '13.c': {
      s: { balanced: 'Vous avez dix voyages dans chacune des quatre combinaisons.', lost: 'Quelques voyages ont été annulés : les nombres sont donc inégaux. Il n’y a aucun signe d’interaction.', inter: 'Vos nombres sont inégaux, l’interaction est forte, et le client demande quand même un test des effets principaux.' }
    },
    '14.a': {
      q: 'Tous les navires ensemble ont une consommation moyenne de {M} kg par mille marin. Ce navire a une moyenne de {m}, tirée de quelques rapports de midi seulement. Selon le modèle, ses propres rapports méritent un poids de {w}. Qu’estime le modèle mixte pour ce navire ?',
      hint: 'Partez de la moyenne générale, et faites {wp} du chemin vers la moyenne propre du navire.',
      ok: '{M} + {w} × ({d}) = {e}. Moins un navire a de rapports, plus il emprunte aux autres.',
      w: { all: 'C’est la moyenne générale. Ses propres rapports comptent tout de même.', turned: 'Vous avez échangé les poids : {w} appartient au navire lui-même.' }
    },
    '14.b': {
      q: 'Trois navires sont à la même distance de la moyenne générale. Lequel le modèle mixte tire-t-il le plus vers le milieu ?',
      fish: 'Navire {f}',
      id: 'Navire',
      n: 'Rapports de midi',
      ok: { why: 'Le navire {few}, avec 2 rapports seulement. Sa moyenne peut être loin du compte par hasard : le modèle s’appuie donc davantage sur les autres navires.' },
      w: { k0: 'Celui-ci a plus de rapports : sa moyenne est donc plus fiable.', k1: 'Celui-ci a plus de rapports : sa moyenne est donc plus fiable.', k2: 'Celui-ci a plus de rapports : sa moyenne est donc plus fiable.', eq: 'Ils sont à la même distance, mais ils n’ont pas autant de rapports.' }
    },
    '14.c': {
      hint: 'Y a-t-il plusieurs mesures par unité ? Chaque unité a-t-elle reçu les deux traitements ? La réponse est-elle oui ou non ?',
      s: { half: 'Vous avez dix rapports de midi de chacun de 12 navires. Six navires ont le nouveau revêtement, six non.', both: 'Vous avez mesuré 15 navires au cours de nombreux voyages, avec et sans routage météo. Vous pensez qu’ils n’en profitent pas tous autant.', alive: 'Vous testez 20 élèves officiers cinq fois chacun : trouvent-ils la sortie de la salle d’exercice enfumée ou non ? La moitié d’entre eux ont reçu une formation supplémentaire.', once: 'Vous avez mesuré l’usure de 40 moteurs, une fois chacun. La moitié tourne avec une autre huile.', leaves: 'Vous avez noté dix endroits sur chacune de 16 coques. Huit coques avaient été nettoyées.', diet: 'Douze moteurs ont tourné tour à tour avec les deux carburants, avec plusieurs mesures par carburant. Certains semblent en profiter bien plus que d’autres.', trap: 'Vous avez testé 30 détecteurs de fumée sept jours différents : réagissent-ils ou non ? La moitié des détecteurs a un nouveau boîtier.' },
      ok: { half: 'Plusieurs rapports par navire, et chaque navire n’a qu’un revêtement : un niveau de base par navire (ordonnée à l’origine aléatoire).', both: 'Chaque navire a reçu les deux : vous pouvez donc estimer une réaction propre à chaque navire (pente aléatoire).', alive: 'Oui ou non, répété par élève officier : logistique, avec une ordonnée à l’origine aléatoire.', once: 'Une valeur par moteur : rien n’est répété, la régression ordinaire suffit donc.', leaves: 'C’est la coque qui a été nettoyée, pas l’endroit : un niveau de base par coque.', diet: 'Chaque moteur a reçu les deux carburants, et les réactions diffèrent : une pente aléatoire.', trap: 'Oui ou non, répété par détecteur : logistique, avec une ordonnée à l’origine aléatoire.' },
      w: { int: 'Ce modèle donne à chaque unité son propre niveau de base, pour une réponse mesurée, et la même réaction à toutes.', slope: 'Ce modèle a besoin d’unités qui ont reçu les deux traitements, plusieurs fois.' }
    },
    '15.a': {
      q: 'Voici les mois après lesquels {n} joints d’arbre ont lâché. Un plus signifie que vous avez cessé de suivre ce joint ce mois-là, avant qu’il n’ait lâché. Selon Kaplan et Meier, quelle part fonctionne encore juste après le mois {day} ?',
      hint: 'Pour chaque mois avec une panne : (joints encore en service − 1) / joints encore en service. Multipliez ces fractions. Un joint avec un plus ne compte plus ensuite.',
      ok: '{f} = {s}%. Les joints avec un plus ne font pas de marche, mais ils réduisent bien le nombre encore en service.',
      w: { event: 'Vous avez traité les joints avec un plus comme s’ils avaient lâché.', drop: 'Vous avez écarté complètement les joints avec un plus. Jusqu’à ce mois-là, ils vous disaient pourtant quelque chose : pas encore.', turned: 'C’est la part qui a lâché.' }
    },
    '15.b': {
      q: 'Quelle est la durée de vie médiane des joints dans cet essai ?',
      unit: 'mois',
      x: 'Mois',
      y: 'Fonctionne encore',
      ok: 'La courbe passe sous 50% au mois {m} : à ce moment, la moitié des joints avaient lâché.',
      w: { half: 'C’est la moitié du temps de suivi. Regardez la moitié des joints : 50% sur l’axe vertical.' }
    },
    '15.c': {
      q: 'Pour les nouveaux joints contre l’ancien type, une régression de Cox sur les pannes donne un rapport de risques de {h} (intervalle à 95% de {a} à {b}). Qu’est-ce que cela signifie ?',
      o: { faster: 'À tout moment, un nouveau joint qui fonctionne encore a plus de chances de lâcher', slower: 'À tout moment, un nouveau joint qui fonctionne encore a moins de chances de lâcher', days: 'Les nouveaux joints durent {h} fois autant de mois' },
      ok: { faster: 'Au-dessus de 1, et tout l’intervalle aussi : les nouveaux joints lâchent à {h} fois le taux.', slower: 'Sous 1, et tout l’intervalle aussi : les nouveaux joints lâchent à {h} fois le taux, donc ils durent plus longtemps.', open: 'L’intervalle contient 1 : les nouveaux joints peuvent donc être meilleurs ou moins bons.' },
      w: { days: 'Le rapport compare des taux, pas des durées. Un taux plus élevé signifie une vie plus courte.' }
    },
    '15.d': {
      hint: 'La raison de leur départ a-t-elle un rapport avec leur risque de panne ?',
      w: { fine: 'Ceux qui sont partis avaient-ils les mêmes perspectives que ceux qui sont restés ?', guilty: 'La raison n’a rien à voir avec leur état. Ceux qui restent peuvent parler pour eux.' },
      s: { end: 'L’étude s’est terminée après 60 semaines, et 14 pompes tournaient encore.', sick: 'Vous avez retiré de l’étude les pompes qui fuyaient déjà beaucoup.', power: 'Un navire de la flotte, tiré au sort, a reçu une autre marque à mi-parcours.', moved: 'Les navires dont les pompes marchaient bien n’ont plus envoyé leurs rapports.', drawn: 'Chaque mois, vous avez tiré au sort deux pompes pour une autre étude.', side: 'Des pompes qui vibraient fortement ont été remplacées par précaution, et vous les avez perdues de vue.' },
      ok: { end: 'Toutes tournaient encore à la fin, quel que soit leur état. La méthode est faite pour cela.', sick: 'Vous avez retiré celles qui étaient sur le point de lâcher. La courbe devient bien trop optimiste.', power: 'Le tirage au sort ne regarde pas l’état des pompes.', drawn: 'Le tirage au sort ne regarde pas l’état des pompes.', side: 'Celles qui sont parties allaient sans doute moins bien, et vous ne savez pas quand elles auraient lâché.' }
    },
    '16.c': {
      s: { index: 'Vous avez calculé un indice de sécurité à partir de 60 escales, et vous voulez savoir à quel point il est précis.', half: 'Votre système n’a enregistré aucun retard de moins d’une heure, et vous voulez connaître la vraie médiane.' },
      ok: { index: 'Il n’y a pas de formule, mais il y a assez d’escales : tirez de nouveaux ensembles de 60 escales, et calculez l’indice à chaque fois.', half: 'Le rééchantillonnage répète ce qui est dans votre échantillon, biais compris. Il vous faut un autre enregistrement.' }
    },
    '17.a': {
      s: { blood: 'Vous cherchez des moteurs aux températures, pressions et vibrations semblables.', genes: 'Vous cherchez des alarmes qui montent et descendent ensemble pendant un voyage.', lakes: 'Vous cherchez des ports avec le même profil saisonnier de trafic, même si certains sont bien plus grands que d’autres.', soil: 'Vous cherchez des échantillons d’huile avec à peu près les mêmes quantités de fer, de cuivre et d’eau.', leaf: 'Vous cherchez des navires d’à peu près la même longueur, la même largeur et le même tirant d’eau.', day: 'Vous cherchez des navires qui utilisent leurs propulseurs aux mêmes heures, qu’ils les utilisent beaucoup ou peu.' },
      ok: { blood: 'Une température élevée n’est pas la même chose qu’une basse. Le niveau compte (après réduction, puisque les unités diffèrent).', genes: 'Elles peuvent être fréquentes ou rares : ce qui compte est qu’elles montent et descendent ensemble.', lakes: 'Le grand et le petit port ont le même rythme, et c’est ce que vous demandez.', leaf: 'La taille est un niveau. Deux navires aux mêmes proportions peuvent différer beaucoup en taille.', day: 'Les heures font le profil. L’intensité de l’usage n’importe pas ici.' }
    },
    '17.b': {
      q: 'Dans une partie de k-means, quatre échantillons d’huile appartiennent au même groupe, avec ces quantités de fer : {a} mg/kg. Un cinquième, {out} mg/kg, appartient à un autre groupe. Vers quelle valeur le centre du premier groupe se déplace-t-il ?',
      ok: 'La moyenne de ses quatre propres membres : {sum} / 4 = {m} mg/kg.'
    },
    '17.c': { q: 'Quel échantillon d’huile ressemble le plus à l’échantillon {x} ?', iso: 'Échantillon {n}' },
    '17.d': {
      s: { select: 'Vous sélectionnez les 100 canaux qui diffèrent le plus entre les moteurs tombés en panne et les autres, vous classez les moteurs sur ces canaux, et les deux groupes se séparent.', same: 'Vous classez des navires sur 50 variables, puis comparez les groupes pour ces mêmes 50 variables avec des tests t corrigés.', stain: 'Vous classez des déversements d’huile d’après leur empreinte chimique, puis les journaux de bord révèlent qu’un navire se trouvait près de tous les déversements d’un groupe.', fresh: 'Vous refaites toute l’étude avec d’autres navires, et les mêmes groupes réapparaissent.', half: 'Vous formez les groupes avec la moitié des variables, et vous les comparez pour l’autre moitié.', diet: 'Vous classez des navires d’après leur longueur et leur largeur, puis montrez avec un test t que les groupes diffèrent en longueur.' },
      ok: { select: 'La sélection utilisait déjà la réponse. Ces moteurs doivent se séparer, même si les canaux ne sont que du bruit.', same: 'Les groupes ont été formés pour différer dans ces variables. Aucune correction pour les tests multiples ne répare cela.', stain: 'Les journaux de bord sont une autre sorte de preuve, et ils auraient pu contredire les groupes.' }
    },
    '18.a': {
      q: 'Vous voulez détecter une différence de {d}, et l’écart-type est de {sd}, dans les mêmes unités. Combien de navires par groupe vous faut-il environ, pour une puissance de 80% ?',
      w: { turned: 'Vous avez inversé le rapport. Plus de bruit doit demander plus d’unités.' }
    },
    '18.b': {
      q: 'Pour détecter une différence de {d} g/kWh de consommation spécifique, il vous faut {n} moteurs par groupe. Combien pour une différence de {e} g/kWh ?',
      ok: 'Un effet {k} fois plus petit demande {k}² = {k2} fois plus de moteurs : environ {a} par groupe.',
      w: { turned: 'Un effet plus petit est plus difficile à voir : il vous faut donc plus de moteurs, pas moins.' }
    },
    '18.c': {
      t: 'Que vaut un rapport de midi ?',
      q: 'Un navire envoie {m} rapports de midi, et la part de la variance qui se trouve entre les navires (la corrélation intraclasse) est de {i}. Combien d’observations indépendantes ces {m} rapports valent-ils ?',
      ok: '{m} / {f} = {w}. Les rapports d’un même navire vous racontent en partie la même histoire.',
      w: { all: 'Seulement si les navires ne différaient pas du tout. Les rapports d’un même navire se ressemblent.', one: 'Ce serait le cas si tous les rapports d’un navire étaient identiques. Ils apportent quand même quelque chose.', part: 'La perte croît avec le nombre de rapports. Utilisez la formule de l’indice.' }
    },
    '18.d': {
      s: { eyes: 'Vous testez un revêtement contre les salissures sur 20 navires : 10 reçoivent le nouveau revêtement des deux côtés, et 10 l’ancien des deux côtés.', donors: 'Vous comparez deux huiles dans des groupes électrogènes. Chaque navire a deux groupes identiques, mais vous pensiez utiliser un navire différent pour chaque huile.', shelves: 'Vous comparez quatre peintures sur des plaques d’essai dans six ports, et chaque port a sa propre eau et sa propre température.', days: 'Vous comparez trois procédures au simulateur, vous ne pouvez recevoir que 12 équipages par jour, et aucun jour ne ressemble à l’autre.', pots: 'La formation est donnée à tout un équipage. Vous avez 3 équipages par formation, de 30 personnes chacun.', dishes: 'Vous faites tourner 3 moteurs avec chaque huile, et vous faites 500 mesures sur chaque moteur.' },
      ok: { eyes: 'Le nouveau revêtement d’un côté, l’ancien de l’autre. Les différences entre navires et entre routes disparaissent alors.', donors: 'Donnez une huile différente à chacun des deux groupes. Les différences entre navires disparaissent.', shelves: 'Suspendez chaque peinture dans chaque port. Les différences entre les ports disparaissent alors de la comparaison.', days: 'Faites les trois procédures chaque jour, avec quatre équipages chacune. Le jour ne peut alors plus troubler la comparaison.', pots: 'L’équipage est l’unité. Trente personnes sur un même navire apprennent les unes des autres. Dix équipages avec quelques tests chacun vous en diraient bien plus.', dishes: 'Le moteur est l’unité, donc n = 3. Moins de mesures et plus de moteurs, de préférence sur des navires différents.' }
    },
    '18.e': {
      t: 'Certaines seront perdues',
      q: 'Il vous faut {n} plaques d’essai par groupe à la fin, et vous pensez en perdre {l}% en mer. Avec combien commencez-vous par groupe ?',
      ok: '{n} / {q} = {e}, donc {a} plaques. Arrondissez toujours vers le haut.'
    },
    '19.a': {
      t: 'Comptez les conteneurs',
      q: 'Sur une ligne, {pr}% des conteneurs contiennent des marchandises dangereuses non déclarées. Un scan trouve {se}% de ces conteneurs, et est négatif à juste titre pour {sp}% des autres. Votre conteneur donne un scan positif. Quelle est la probabilité qu’il contienne des marchandises dangereuses, en pour cent ? (Chiffres inventés.)',
      hint: 'Imaginez 1 000 conteneurs. Combien avec des marchandises dangereuses donnent un scan positif, et combien sans ?',
      ok: 'Sur 1 000 conteneurs, {I} contiennent des marchandises dangereuses, et {tp} d’entre eux donnent un scan positif. Sur les {H} autres, {fp} aussi. Donc {tp} sur {all} : {a}%.',
      w: { sens: 'C’est la probabilité d’un scan positif, si le conteneur contient des marchandises dangereuses. Vous voulez l’inverse.', spec: 'C’est la probabilité d’un scan négatif, si tout est en ordre.', prev: 'C’est ce que vous saviez avant le scan. Le scan positif vous a appris quelque chose.', count: 'C’est un nombre de conteneurs. Divisez-le par tous les conteneurs au scan positif.', turned: 'C’est la probabilité que tout soit en ordre.' }
    },
    '19.b': {
      t: 'Anciennes inspections et nouvelles',
      q: 'Votre a priori pour la part d’inspections sans remarque vaut {w} inspections antérieures, dont {u} sans remarque. Vous avez maintenant {n} nouvelles inspections, dont {k} sans remarque. Quelle part est maintenant la plus plausible, en pour cent ?',
      hint: 'Additionnez-les simplement : toutes les inspections sans remarque, et toutes les inspections.',
      ok: '{u} + {k} = {su} sur {w} + {n} = {sn} inspections, donc {a}%. L’a posteriori se trouve entre l’a priori et les données.',
      w: { prior: 'C’est encore votre a priori. Les nouvelles inspections comptent aussi.', mean: 'Vous avez pris le milieu des deux. Mais chacun compte selon son nombre d’inspections.' }
    },
    '19.c': {
      s: { h0: 'Si le revêtement ne faisait rien, une économie aussi grande se produirait dans 1 essai sur 700.', many: 'Si nous répétions l’étude de nombreuses fois, 95% des intervalles construits ainsi contiendraient la vraie économie.', inside: 'Étant donné ces données et notre a priori, la vraie économie se trouve entre 1,1 et 4,3 t par jour avec une probabilité de 95%.', limit: 'Il y a une probabilité de 81% que le revêtement économise plus de 2 t par jour.', least: 'S’il n’y avait pas d’économie, des données au moins aussi extrêmes seraient rares.' },
      ok: { inside: 'Une probabilité pour la vraie économie elle-même, avec mention de l’a priori : c’est un intervalle de crédibilité.' }
    },
    '19.d': {
      q: 'Vous avez fait la même analyse avec trois a priori raisonnables. Le tableau montre la probabilité que l’économie dépasse 1 t par jour. Que rapportez-vous ?',
      prob: 'Probabilité de plus de 1 t par jour'
    }
  },
  plan: {
    lead: 'Choisissez le plan de votre essai et saisissez vos propres nombres. Vous obtenez la taille de l’échantillon, ce qu’un plus petit pourrait encore montrer, et une phrase pour votre rapport.',
    p: { sp: 'Écart-type entre unités (navires)', ss: 'Écart-type au sein d’une unité (voyages)', ev: 'Unités ayant l’événement avant la fin (%)' },
    report: 'Pour votre rapport',
    reporthow: 'Remplacez les parties entre crochets. Qui paie l’essai demandera précisément cela.',
    d: {
      two: { what: 'Deux groupes séparés, une mesure par unité, comparés par un test t.', n: 'Unités par groupe', ans: 'Il vous faut {n} unités par groupe, {tall} en tout.', mind: 'Si la variation entre unités est grande, des paires ou des blocs coûtent bien moins cher que plus d’unités.', say: 'Pour détecter une différence de {d} [unité ; la plus petite différence qui compte, parce que ...] avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, en supposant un écart-type de {sd} [source], il nous faut {n} unités par groupe.' },
      paired: { what: 'Chaque unité reçoit les deux conditions, ou vous travaillez avec des paires qui se ressemblent, comme des navires jumeaux. L’écart-type est celui entre unités. Le calculateur le transforme en celui des différences.', say: 'Pour détecter une différence moyenne de {d} [unité ; la plus petite différence qui compte, parce que ...] au sein de paires avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, en supposant un écart-type de {sd} entre unités et une corrélation de {r} au sein des paires [source], il nous faut {n} paires.' },
      block: { what: 'Chaque bloc (une route, un voyage, une période de cale sèche) contient chaque traitement une fois. Les différences entre les blocs disparaissent alors de la comparaison de deux traitements.', ans: 'Il vous faut {n} blocs, avec une unité par traitement dans chacun : {tall} unités pour deux traitements.', mind: 'Avec plus de deux traitements, chaque bloc reçoit une unité de plus par traitement, et le nombre de blocs reste à peu près le même. Si vous comparez plusieurs fois, utilisez un seuil de signification plus strict.' },
      multi: { n: 'Unités par groupe', ans: 'Il vous faut {n} unités par groupe. Avec {g} groupes, cela fait {tall}.', say: 'Pour détecter une différence de {d} [unité ; la plus petite différence qui compte, parce que ...] dans chacune des {k} comparaisons prévues avec une puissance de {pw}% à un seuil de signification bilatéral global de {a} (Bonferroni), en supposant un écart-type de {sd} [source], il nous faut {n} unités par groupe.' },
      main: { what: 'Deux facteurs à deux niveaux chacun, entièrement croisés. Chaque unité vous renseigne sur les deux facteurs.', n: 'Unités par combinaison', ans: 'Il vous faut {n} unités par combinaison, {tall} en tout, pour les deux effets principaux.', say: 'Pour détecter un effet principal de {d} [unité ; la plus petite différence qui compte, parce que ...] de l’un ou l’autre facteur dans un plan 2 × 2 avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, en supposant un écart-type de {sd} [source], il nous faut {n} unités par combinaison.' },
      inter: { n: 'Unités par combinaison', ans: 'Il vous faut {n} unités par combinaison, {tall} en tout.', mind: 'Une interaction demande environ quatre fois plus d’unités qu’un effet principal de la même taille. Une interaction non significative dans une plus petite expérience ne dit presque rien.', say: 'Pour détecter une interaction de {d} [unité ; la plus petite différence entre les deux effets qui compte, parce que ...] dans un plan 2 × 2 avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, en supposant un écart-type de {sd} [source], il nous faut {n} unités par combinaison.' },
      nested: { name: 'Navires, moteurs ou équipages', what: 'Le traitement est donné à un navire, un moteur ou un équipage, et vous y mesurez plusieurs voyages, valeurs ou personnes. Le navire est l’unité expérimentale.', n: 'Unités (navires) par groupe', say: 'Pour détecter une différence de {d} [unité ; la plus petite différence qui compte, parce que ...] avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, en supposant un écart-type de {sp} entre et de {ss} au sein des [navires] [source], avec {m} mesures par [navire], il nous faut {n} [navires] par groupe.' },
      prop: { what: 'Un oui ou un non par unité : réussi ou échoué, en retard ou à l’heure. Les proportions fixent elles-mêmes la variation : il n’y a donc pas d’écart-type à saisir.', n: 'Unités par groupe', ans: 'Il vous faut {n} unités par groupe, {tall} en tout.', say: 'Pour détecter un changement de la proportion de [navires qui réussissent l’inspection] de {p1} à {p2} [le plus petit changement qui compte, parce que ...] avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, il nous faut {n} unités par groupe.' },
      count: { what: 'Un nombre par unité : alarmes par quart, anomalies par inspection. Les comptages peuvent varier plus que le pur hasard ne le permet, comme dans la distribution binomiale négative.', n: 'Unités par groupe', ans: 'Il vous faut {n} unités par groupe, {tall} en tout.', mind: 'La dispersion θ est décisive. En R, MASS::glm.nb() l’estime à partir de données antérieures. Un θ très grand donne de purs comptages de Poisson, et ils sont rares à bord.', say: 'Pour détecter un changement du nombre moyen de [alarmes] de {m1} à {m2} [le plus petit changement qui compte, parce que ...] avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, en supposant des comptages binomiaux négatifs avec une dispersion θ de {th} [source], il nous faut {n} unités par groupe.' },
      surv: { what: 'Vous suivez deux groupes égaux jusqu’à ce que quelque chose arrive : une panne, une fuite, une réparation. C’est le nombre d’événements qui compte, pas le nombre d’unités.', n: 'Unités, les deux groupes ensemble', ans: 'Il vous faut {tevents} événements, donc {n} unités dans les deux groupes ensemble.', mind: 'Un suivi plus long donne plus d’événements, et coûte souvent moins cher que plus d’unités.', say: 'Pour détecter un rapport de risques de {hr} [le plus petit effet qui compte, parce que ...] avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, il nous faut {tevents} événements. En attendant un événement chez {ev}% des unités avant la fin de l’étude [source], il nous faut {n} unités au total.' },
      cor: { what: 'Deux mesures sur chaque unité : vont-elles de pair ?', n: 'Unités', ans: 'Il vous faut {n} unités.', say: 'Pour détecter une corrélation de {r} [la plus faible qui compte, parce que ...] avec une puissance de {pw}% à un seuil de signification bilatéral de {a}, il nous faut {n} unités.' }
    }
  },
  exp: {
    own: {
      compare: { mind: 'Ces tests traitent chaque ligne comme une autre unité. Y a-t-il plusieurs lignes par navire, moteur ou personne ? Choisissez alors « Mesures répétées ». Et la différence est-elle assez grande pour compter ? Aucun test ne répond à cela pour vous.' },
      counts: { mind: 'Chaque unité ne peut être comptée qu’une fois. Si un effectif attendu est sous 5 environ, fiez-vous au test exact de Fisher et pas au test du khi-deux.' },
      yesno: { mind: 'Un rapport de cotes multiplie la cote, pas la probabilité. Et regardez la taille d’une unité de x : un rapport de cotes par minute est plus proche de 1 qu’un rapport par heure.' },
      survival: { lead: 'Une courbe de Kaplan–Meier de vos propres données, avec les unités à qui rien n’est encore arrivé.', mind: 'Gardez dans le tableau les unités à qui rien n’est arrivé, avec le dernier jour où vous les avez vues. Si elles sont parties parce que cela tournait déjà mal, la courbe est trop optimiste.' },
      repeat: { title: 'Unités ou mesures ?', lead: 'Plusieurs mesures par unité : que se passe-t-il si vous comptez chacune d’elles, et si vous faites cela correctement ?', need: 'Il faut une colonne de nombres, une colonne avec deux groupes, et une colonne qui dit de quelle unité il s’agit', roles: { id: 'Unité' }, reads: { n: 'Mesures / unités', honest: 'Chaque unité compte', sd: 'SD entre / au sein des unités' }, mind: 'Plus de mesures rendent chaque unité plus précise, mais elles ne vous donnent pas plus d’unités.' },
      many: { mind: 'Laissez de côté les colonnes qui ne sont qu’une étiquette, comme un numéro de ligne. Les groupes que vous voyez ici sont une idée, pas une preuve. Colorez aussi par voyage ou par laboratoire, avant de croire à une explication.' }
    }
  }
});
