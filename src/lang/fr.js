/* French texts. The keys are those of en.js; a text that is missing here is shown in English. */
LANG.fr = {
  name: 'Français',
  ui: {
    title: 'Statistiques intuitives pour biologistes',
    home: 'Tous les modules',
    intro: 'Changez un réglage, observez ce qui se passe et cherchez pourquoi. Chaque expérience appartient à un module du cours.',
    start: 'Commencer par le module 1',
    plan: 'Calculateur de puissance',
    part1: 'Partie I : l’essentiel',
    part2: 'Partie II : extensions',
    ready: '{n} expériences',
    soon: 'Pas encore disponible',
    module: 'Module {n}',
    predict: 'Prédisez d’abord',
    tryit: 'À essayer',
    finding: 'Ce que vous devriez avoir trouvé',
    rcode: 'La même chose en R',
    rnote: 'Ce code suit vos réglages actuels. R tire d’autres nombres aléatoires que cette application : attendez-vous au même schéma, pas aux mêmes chiffres.',
    copy: 'Copier le code',
    copied: 'Copié',
    reset: 'Revenir aux valeurs de départ',
    prev: 'Précédent',
    next: 'Suivant',
    right: 'En effet.',
    wrong: 'Pas tout à fait.',
    offline: 'Fonctionne sans connexion internet. Rien de ce que vous faites ici n’est enregistré ni envoyé.',
    simulated: 'Les données de cette application sont simulées, sauf trois jeux de données classiques fournis avec R (PlantGrowth, iris et anscombe).'
  },
  modules: {
    1: 'Penser en statisticien en biologie',
    2: 'Statistique descriptive',
    3: 'Corrélation et causalité',
    4: 'Statistique inférentielle',
    5: 'Choisir le bon test',
    6: 'Analyse de régression',
    7: 'Pièges courants',
    8: 'Des données à la décision',
    9: 'Modèles linéaires généralisés',
    10: 'Plans d’expérience',
    11: 'Analyse en composantes principales',
    12: 'Reproductibilité et données ouvertes',
    13: 'ANOVA à deux facteurs et plans factoriels',
    14: 'Mesures répétées et modèles mixtes',
    15: 'Analyse de survie',
    16: 'Rééchantillonnage : bootstrap et tests de permutation',
    17: 'Analyse de groupes (clustering)',
    18: 'Puissance et taille d’échantillon',
    19: 'Statistique bayésienne'
  },
  intro: {
    1: 'On ne voit jamais toute la population, seulement un échantillon. Que vous apprend-il, et de combien peut-il se tromper ?',
    2: 'Une liste de nombres dit peu de choses. Où est son centre, quelle est sa dispersion, et à quelle mesure se fier quand les données se conduisent mal ?',
    3: 'Deux choses montent et descendent ensemble. L’une cause-t-elle l’autre, ou y a-t-il autre chose ?',
    4: 'Que peut dire un échantillon du monde extérieur ? Et comment dire honnêtement à quel point on est sûr ?',
    5: 'Il existe beaucoup de tests, et la plupart répondent aux mêmes quelques questions. Comment trouver celui qui convient à vos données ?',
    6: 'Une droite à travers un nuage de points peut expliquer et prédire. Comment la tracer, comment la lire, et quand s’en méfier ?',
    7: 'La plupart des erreurs statistiques sont commises par des gens honnêtes et pressés. Ici, vous pouvez les commettre vous-même, sans dégâts.',
    8: 'Des données brutes à une phrase de votre article : tout le parcours, pas à pas, avec une décision à chaque étape.',
    9: 'Mort ou vivant, présent ou absent, un nombre de mutations : de telles données ne suivent pas une droite avec des erreurs normales. Comment les modéliser ?',
    10: 'Aucune méthode statistique ne peut sauver une expérience mal conçue. Que faut-il décider avant de commencer ?',
    11: 'Quatre mesures par fleur, ou 20 000 gènes par échantillon : personne ne peut regarder autant de dimensions. Comment trouver la vue la plus parlante ?',
    12: 'Un collègue, ou vous-même l’an prochain, obtiendrait-il le même résultat avec les mêmes données ? Quelques habitudes font la différence.',
    13: 'Deux facteurs à la fois : génotype et médicament, lumière et engrais. L’effet du premier dépend-il du second ?',
    14: 'Dix mesures sur un poisson ne font pas dix poissons. Comment les utiliser toutes sans se tromper soi-même ?',
    15: 'Combien de temps faut-il pour que quelque chose arrive ? Et que faire des individus à qui ce n’est pas encore arrivé ?',
    16: 'Et s’il n’y a pas de formule, ou si vous ne croyez pas à ses hypothèses ? Laissez l’ordinateur répéter l’expérience, avec les données que vous avez.',
    17: 'Un ordinateur trouve des groupes dans toutes les données, même s’il n’y en a pas. Comment choisir ce que « semblable » veut dire, et quand croire aux groupes ?',
    18: 'Combien vous en faut-il ? Pour deux groupes, vous connaissez la réponse depuis le module 4. La voici pour les plans que vous utilisez vraiment.',
    19: 'Quelle est la probabilité qu’une chose soit vraie, étant donné ce que vous avez vu ? Pour répondre, il faut d’abord dire ce que vous jugiez plausible au départ.'
  },
  exp: {
    '1.1': {
      tab: 'Échantillon',
      title: 'Un lac, beaucoup de pêches',
      lead: 'Vous cherchez le poids moyen des perches d’un lac. Impossible de les peser toutes : vous jetez donc un filet. (Le lac du livre abrite 20 000 perches. Celui-ci en compte 300, pour que vous puissiez toutes les voir.)',
      params: { n: 'Poissons par pêche' },
      acts: { again: 'Rejeter le filet' },
      reads: { pop: 'Moyenne du lac', cur: 'Moyenne de cette pêche', off: 'Écart de cette pêche', range: 'Pêches jusqu’ici, de la plus basse à la plus haute' },
      lab: { x: 'Poids moyen (g)', lake: 'lac', catch: 'cette pêche', earlier: 'pêches précédentes', fish: 'Perche de {v} g' },
      q: 'Vous jetez le filet deux fois, avec 30 poissons à chaque fois. Les deux moyennes seront-elles égales ?',
      o: ['Oui, c’est le même lac', 'Presque jamais', 'Seulement si les pêches sont aléatoires'],
      a: 1,
      why: 'Le lac reste le même, mais chaque pêche contient d’autres poissons. Un échantillonnage aléatoire ne l’empêche pas : c’est lui qui rend les différences prévisibles.',
      tries: [
        'Jetez dix filets de 3 poissons. Passez ensuite à 60 et jetez-en dix autres. Que devient la dispersion des traits ?',
        'Trouvez une pêche de 5 poissons qui se trompe de plus de 80 g. L’auriez-vous su sans voir le lac ?'
      ],
      find: 'La moyenne du lac est un paramètre : un nombre fixe, que l’on ne voit jamais. La moyenne d’une pêche est une statistique : vous la connaissez, mais une autre pêche donne un autre nombre. Cette variation entre échantillons n’est pas une faute de votre part. Elle est là chaque fois que l’on travaille avec un échantillon, et des pêches plus grandes la réduisent.'
    },
    '1.2': {
      tab: 'Erreur standard',
      title: 'Mille parties de pêche',
      lead: 'En réalité, vous pêchez une seule fois. Ici, vous pouvez y aller mille fois, noter la moyenne de chaque sortie et regarder l’ensemble de ces moyennes.',
      params: { shape: 'Forme du lac', sd: 'Dispersion des poissons, σ (g)', n: 'Poissons par sortie, n' },
      opts: { shape: { normal: 'Symétrique', skew: 'Asymétrique', two: 'Deux pics' } },
      acts: { one: '1 sortie', hundred: '100 sorties', thousand: '1000 sorties', clear: 'Recommencer' },
      reads: { trips: 'Sorties jusqu’ici', sdl: 'Dispersion des poissons (écart-type)', sdm: 'Dispersion des moyennes, simulée', se: 'Dispersion des moyennes, σ/√n' },
      lab: {
        x: 'Poids (g)',
        top: 'Les poissons du lac, avec votre dernière pêche',
        bottom: 'La moyenne de chaque sortie',
        theory: 'prédit par σ/√n',
        bar: '{k} sorties avec une moyenne de {a} à {b} g'
      },
      q: 'Vous voulez réduire de moitié la dispersion des moyennes. Combien de poissons de plus par sortie ?',
      o: ['Deux fois plus', 'Quatre fois plus', 'Cela dépend de la forme du lac'],
      a: 1,
      why: 'La taille de l’échantillon est sous une racine carrée. Diviser la dispersion par deux demande quatre fois plus de poissons, quel que soit le lac.',
      tries: [
        'Faites 1000 sorties avec n = 10, puis avec n = 30 et n = 100. Que gagnez-vous en précision avec dix fois plus d’efforts ?',
        'Ramenez la dispersion des poissons de 120 à 60 g. Avant de regarder : le graphique du bas sera-t-il plus large ou plus étroit ?',
        'Quelle taille d’échantillon donne une erreur standard d’environ 12 g ?',
        'Choisissez le lac à deux pics et n = 1. Passez ensuite à 2, 5 et 30. Quand les deux pics disparaissent-ils du graphique du bas ?'
      ],
      find: 'Deux questions différentes, deux nombres différents. L’écart-type dit combien les poissons diffèrent entre eux, et il ne diminue pas quand on en pêche davantage. L’erreur standard dit combien votre moyenne varierait d’une sortie à l’autre, et elle vaut σ/√n. Toutes ces moyennes se répartissent autour de la vraie moyenne : un échantillon honnête est sans biais, même quand il tombe à côté. La simulation et la formule concordent, et c’est pourquoi vous pouvez vous fier à la formule quand vous n’avez les moyens que d’une seule sortie. Les moyennes dessinent aussi une cloche, même quand le lac ne le fait pas.'
    },
    '1.3': {
      tab: 'Biais',
      title: 'Plus de poissons ne réparent pas le filet',
      lead: 'Un filet attrape chaque poisson avec la même probabilité. L’autre a des mailles trop larges, et les petits poissons passent au travers. Tous deux continuent de pêcher.',
      params: { k: 'Préférence du second filet pour les grands poissons', n: 'Poissons pêchés jusqu’ici' },
      acts: { again: 'Pêcher à nouveau' },
      reads: { mu: 'Vraie moyenne', fair: 'Filet honnête', sel: 'Filet sélectif', bias: 'Biais du filet sélectif' },
      lab: { x: 'Poissons pêchés (échelle logarithmique)', y: 'Poids moyen estimé (g)', truth: 'vraie moyenne', fair: 'filet honnête', sel: 'filet sélectif' },
      q: 'Le filet sélectif a pris 50 poissons et sa moyenne est trop élevée. Que se passe-t-il après 5000 poissons ?',
      o: ['L’estimation se rapproche de la vraie moyenne', 'Elle se stabilise à une valeur fausse', 'Elle continue d’errer'],
      a: 1,
      why: 'Plus de poissons rendent l’estimation stable. Ils ne la rendent pas juste, car chaque poisson de plus passe par le même filet.',
      tries: [
        'Mettez la préférence à 0. Les deux filets devraient maintenant raconter la même histoire.',
        'Mettez-la à 0,3 et comparez les filets à 10 poissons, puis à 5000. Jusqu’à quelle taille pouviez-vous encore prendre le biais pour du hasard ?'
      ],
      find: 'Plus de données réduisent le bruit et laissent le biais intact. Le filet sélectif devient même plus dangereux à mesure qu’il pêche : l’estimation paraît de plus en plus sûre, autour d’une valeur fausse. C’est ce qui est arrivé au magazine américain qui envoya une dizaine de millions de bulletins avant l’élection présidentielle de 1936. Plus de deux millions revinrent, mais la liste (annuaires téléphoniques, listes de membres de clubs, immatriculations de voitures) ne représentait pas les électeurs. Le remède est un meilleur filet, pas une plus grosse pêche.'
    },
    '1.4': {
      tab: 'Précision',
      title: 'Deux façons de manquer la cible',
      lead: 'Un instrument mesure sans cesse la même chose. Le centre de la cible est la vraie valeur, et chaque point est une mesure.',
      params: { bias: 'Erreur systématique (biais), vers la droite et le haut', sd: 'Erreur aléatoire (dispersion)', n: 'Nombre de mesures' },
      acts: { again: 'Mesurer à nouveau' },
      reads: { verdict: 'Cet instrument est', off: 'Moyenne, distance à la vraie valeur', spread: 'Dispersion des mesures' },
      verdicts: ['juste et précis', 'précis mais pas juste', 'juste mais pas précis', 'ni juste ni précis'],
      lab: { mean: 'moyenne', shot: 'une mesure' },
      q: 'Un instrument est précis mais pas juste. Quel remède fonctionne ?',
      o: ['Mesurer plus souvent', 'L’étalonner', 'Les deux se valent'],
      a: 1,
      why: 'La répétition élimine l’erreur aléatoire en moyenne. Une erreur systématique est la même à chaque fois : elle survit donc à toutes les répétitions.',
      tries: [
        'Réalisez les quatre combinaisons : précis ou non, juste ou non.',
        'Prenez une grande dispersion sans biais et passez de 5 à 200 mesures. Que fait la moyenne ?',
        'Ajoutez maintenant un biais de 1,8 et recommencez.'
      ],
      find: 'La précision concerne la dispersion des mesures, la justesse la distance entre leur moyenne et la vraie valeur. Les deux sont indépendantes. Plus de répétitions rapprochent de la cible la moyenne d’un instrument peu précis, mais ne corrigent jamais un biais. Une petite erreur standard ne parle donc que de précision. (Ici, un instrument est dit précis quand la dispersion ne dépasse pas un anneau, et juste quand le biais ne l’éloigne pas de plus d’un anneau du centre. Dans votre propre travail, c’est vous qui fixez cette limite.)'
    },
    '2.1': {
      tab: 'Moyenne, médiane',
      title: 'Où la règle trouve-t-elle son équilibre ?',
      lead: 'Chaque point est une feuille, posée sur une règle à sa propre longueur. Déplacez une feuille (ou sélectionnez-la et utilisez les flèches du clavier) et observez la moyenne et la médiane.',
      params: { sp: 'Espèce', n: 'Nombre de feuilles' },
      opts: { sp: { sym: 'A. symmetrica', tail: 'B. caudata' } },
      acts: { twig: 'Ajouter ou retirer la brindille mal étiquetée', again: 'Prendre d’autres feuilles' },
      reads: { mean: 'Moyenne', median: 'Médiane', gap: 'Moyenne moins médiane', sd: 'Écart-type', iqr: 'Écart interquartile' },
      lab: { x: 'Longueur de la feuille (mm)', mean: 'moyenne', median: 'médiane', leaf: 'Feuille de {v} mm' },
      q: 'Une des feuilles est en fait une brindille de 500 mm. Quelle mesure du centre se déplace le plus ?',
      o: ['La moyenne', 'La médiane', 'Les deux autant'],
      a: 0,
      why: 'La moyenne est le point d’équilibre de la règle : un poids loin du centre tire donc fort. La médiane demande seulement quelle feuille se trouve au milieu de la file.',
      tries: [
        'Tirez la feuille la plus longue encore plus à droite. Quand la médiane s’en aperçoit-elle ?',
        'Comparez les deux espèces avec 41 feuilles. Chez laquelle la moyenne et la médiane se séparent-elles ?',
        'Ajoutez la brindille et comparez les quatre nombres avant et après. Lesquels ne bougent presque pas ?'
      ],
      find: 'La moyenne utilise la taille de chaque valeur, la médiane seulement leur ordre. La médiane (comme l’écart interquartile) est donc robuste, et la moyenne (comme l’écart-type) sensible aux valeurs extrêmes. L’écart entre moyenne et médiane est utile en soi : une moyenne bien au-dessus de la médiane annonce une queue à droite, bien au-dessous une queue à gauche. Pour une variable asymétrique, donnez la médiane avec l’écart interquartile.'
    },
    '2.2': {
      tab: 'Variance',
      title: 'Des feuilles au carré',
      lead: 'À quelle distance de leur moyenne se trouvent ces feuilles ? Chaque distance est dessinée comme un vrai carré. Déplacez une feuille et voyez quels carrés grandissent.',
      params: { n: 'Nombre de feuilles' },
      acts: { again: 'Prendre d’autres feuilles' },
      reads: { dev: 'Écarts à la moyenne (mm)', sum: 'Somme des écarts', ss: 'Somme des carrés', var: 'Variance', sd: 'Écart-type' },
      lab: {
        x: 'Longueur de la feuille (mm)',
        mean: 'moyenne {m} mm',
        leaf: 'Feuille de {v} mm',
        sq: 'écart au carré d’une feuille',
        avg: 'carré dont le côté est l’écart-type'
      },
      q: 'Une feuille est deux fois plus loin de la moyenne qu’une autre. Combien de fois plus contribue-t-elle à la variance ?',
      o: ['Autant', 'Deux fois plus', 'Quatre fois plus'],
      a: 2,
      why: 'L’écart est mis au carré. Un carré au côté deux fois plus long a une aire quatre fois plus grande.',
      tries: [
        'Essayez d’obtenir une somme des écarts différente de zéro.',
        'Rapprochez toutes les feuilles, puis éloignez-en une. Quelle part de l’aire totale appartient à cette seule feuille ?',
        'Quelle est l’unité de la variance ? Et pourquoi l’écart-type est-il plus facile à communiquer ?'
      ],
      find: 'Les écarts au-dessus et au-dessous de la moyenne s’annulent, toujours, car la moyenne est le point d’équilibre. Les carrés ne s’annulent pas, et ils donnent beaucoup de poids aux feuilles éloignées. La variance est le carré moyen (avec n − 1 au dénominateur, voir l’expérience suivante), en millimètres carrés. Sa racine carrée vous ramène aux millimètres : l’écart-type, à peu près la distance typique entre une feuille et la moyenne.'
    },
    '2.3': {
      tab: 'Pourquoi n − 1',
      title: 'La feuille manquante',
      lead: 'La vraie variance de ces feuilles est de 144 mm². Prenez beaucoup de petits échantillons, calculez la variance de chacun de deux façons, et voyez où aboutissent les moyennes.',
      params: { n: 'Feuilles par échantillon, n' },
      acts: { one: '1 échantillon', hundred: '100 échantillons', thousand: '1000 échantillons', clear: 'Recommencer' },
      reads: {
        truth: 'Vraie variance',
        n: 'En moyenne, en divisant par n',
        n1: 'En moyenne, en divisant par n − 1',
        short: 'Manque attendu avec n',
        t: 'Échantillons jusqu’ici'
      },
      lab: {
        x: 'Nombre d’échantillons (échelle logarithmique)',
        y: 'Estimation moyenne de la variance (mm²)',
        n: 'divisé par n',
        n1: 'divisé par n − 1',
        truth: 'vraie variance'
      },
      q: 'Vous divisez la somme des carrés par n. Qu’obtenez-vous, en moyenne ?',
      o: ['La vraie variance', 'Trop peu', 'Trop'],
      a: 1,
      why: 'Vous mesurez les distances à partir de la moyenne de l’échantillon lui-même, et aucun autre point n’est plus proche de ces feuilles. Les distances à la vraie moyenne seraient un peu plus grandes.',
      tries: [
        'Prenez 1000 échantillons de 2 feuilles, puis de 30. Où la correction compte-t-elle ?',
        'Comparez le manque pour n = 5 avec la valeur affichée. Devinez-vous la règle ?'
      ],
      find: 'Diviser par n donne une variance trop petite, d’une fraction 1/n en moyenne, parce que la moyenne de l’échantillon est ajustée à l’échantillon. Diviser par n − 1 répare exactement cela. Avec 2 feuilles, la correction double le résultat ; avec 50 feuilles, elle se remarque à peine. R divise toujours par n − 1.'
    },
    '2.4': {
      tab: 'Dispersion robuste',
      title: 'L’étendue qui ne cesse de grandir',
      lead: 'Trois mesures de dispersion pour les mêmes feuilles : l’étendue, l’écart-type et l’écart interquartile. Vous récoltez de plus en plus de feuilles d’une même population qui ne change pas.',
      params: { n: 'Nombre de feuilles', out: 'Brindilles de 500 mm mal étiquetées' },
      acts: { again: 'Prendre d’autres feuilles' },
      reads: { range: 'Étendue', sd: 'Écart-type', iqr: 'Écart interquartile' },
      lab: { x: 'Nombre de feuilles (échelle logarithmique)', y: 'Dispersion (mm)', range: 'étendue', sd: 'écart-type', iqr: 'écart interquartile' },
      q: 'Vous mesurez 1000 feuilles au lieu de 10, des mêmes arbres. Que devient l’étendue ?',
      o: ['Elle reste à peu près la même', 'Elle grandit', 'Elle diminue'],
      a: 1,
      why: 'L’étendue repose sur les deux feuilles les plus extrêmes. Plus vous récoltez de feuilles, plus vous avez de chances d’en trouver une très longue ou une très courte.',
      tries: [
        'Répétez l’échantillonnage quelques fois. Laquelle des trois lignes est la plus calme une fois que vous avez 100 feuilles ?',
        'Ajoutez une brindille à 50 feuilles, puis à 1000. Quelle mesure en souffre le plus, et laquelle l’ignore ?',
        'Avec 10 feuilles, combien de brindilles faut-il pour que l’écart interquartile cède ?'
      ],
      find: 'L’étendue ne dépend que de deux valeurs, et elle augmente avec la taille de l’échantillon alors que la biologie reste la même. L’écart-type se stabilise, mais quelques valeurs extrêmes le gonflent. L’écart interquartile décrit la moitié centrale des données et remarque à peine les extrêmes, tant qu’ils ne forment pas environ un quart de l’échantillon.'
    },
    '2.5': {
      tab: 'Boîtes à moustaches',
      title: 'Ce que la boîte garde pour elle',
      lead: 'Les mêmes 150 valeurs en trois dessins : un histogramme, une boîte à moustaches et un diagramme en violon (la forme de l’histogramme, lissée et mise en miroir).',
      params: { shape: 'Forme des données', bins: 'Nombre de barres de l’histogramme' },
      opts: { shape: { one: 'Un pic', skew: 'Asymétrique', two: 'Deux pics' } },
      acts: { again: 'Tirer d’autres valeurs' },
      reads: { five: 'Minimum · Q1 · médiane · Q3 · maximum', mean: 'Moyenne', near: 'Valeurs à moins de 5 unités de la médiane' },
      lab: { hist: 'Histogramme', box: 'Boîte à moustaches', violin: 'Diagramme en violon', x: 'Valeur' },
      q: 'Vos données ont deux pics séparés. Où pouvez-vous le voir ?',
      o: ['Dans la boîte à moustaches', 'Dans l’histogramme', 'Dans les deux'],
      a: 1,
      why: 'Une boîte à moustaches dessine cinq nombres. Deux pics et une seule large colline peuvent avoir les mêmes.',
      tries: [
        'Choisissez deux pics et ne regardez que la boîte à moustaches. Auriez-vous soupçonné quelque chose ?',
        'Dans les données à deux pics, combien de valeurs sont proches de la médiane ?',
        'Réglez l’histogramme sur 2 barres, puis sur 60. Que perdez-vous dans chaque cas ?'
      ],
      find: 'Une boîte à moustaches est excellente pour comparer des groupes, mais elle montre cinq nombres et aucune forme. Avec deux pics, sa médiane peut même indiquer un endroit sans données. L’histogramme et le violon, eux, montrent les pics. Le nombre de barres compte : trop peu cachent la structure, trop transforment le hasard en structure. Essayez-en donc plusieurs. Deux pics signifient souvent que l’échantillon contient deux populations.'
    },
    '2.6': {
      tab: 'Même résumé',
      title: 'Quatre jeux de données dans un même tableau',
      lead: 'En 1973, le statisticien Francis Anscombe composa quatre petits jeux de données. Regardez d’abord les nombres, pour les quatre. Ensuite seulement, regardez les graphiques.',
      params: { set: 'Jeu de données', see: 'Montrer le graphique' },
      opts: { set: { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' }, see: { no: 'Pas encore', yes: 'Oui' } },
      acts: {  },
      reads: { mx: 'Moyenne de x', my: 'Moyenne de y', sx: 'Écart-type de x', sy: 'Écart-type de y', r: 'Corrélation', line: 'Droite ajustée' },
      lab: {
        hidden: 'Parcourez les quatre jeux de données et comparez les nombres. À quoi vous attendez-vous pour les graphiques ?',
        pt: 'x = {x}, y = {y}',
        pic: 'Nuage de points avec droite ajustée'
      },
      q: 'Deux jeux de données ont les mêmes moyennes, les mêmes écarts-types et la même corrélation. Qu’en déduire sur leurs graphiques ?',
      o: ['Ils se ressemblent', 'Ils ont la même forme et d’autres valeurs', 'Presque rien'],
      a: 2,
      why: 'Beaucoup de nuages très différents partagent les mêmes quelques nombres. Les quatre de cette expérience en sont la preuve la plus connue.',
      tries: [
        'Lequel des quatre accepteriez-vous de décrire par une droite ?',
        'Dans le jeu III, ramenez la valeur aberrante sur la droite. Que devient la corrélation ?',
        'Dans le jeu IV, tirez vers le bas le point tout à droite. Que reste-t-il de la relation ?'
      ],
      find: 'Les nombres concordent à deux décimales près, et les quatre histoires n’ont rien en commun : un nuage autour d’une droite, une courbe, une droite parfaite avec une valeur aberrante, et un seul point qui crée une tendance. Aucun résumé ne vous aurait averti. Dessinez donc d’abord, calculez ensuite. (Ces données ne sont pas simulées. Elles sont fournies avec R sous le nom anscombe.)'
    },
    '2.7': {
      tab: 'Logarithme',
      title: 'Quelques gènes très bruyants',
      lead: 'L’expression de 500 gènes simulés. La plupart sont discrets, quelques-uns extrêmement actifs. Qu’est-ce qu’un gène typique ici ?',
      params: { sd: 'Longueur de la queue de droite', scale: 'Échelle' },
      opts: { scale: { raw: 'Expression brute', log: 'log10' } },
      acts: { again: 'Mesurer d’autres gènes' },
      reads: {
        mean: 'Moyenne, sur cette échelle',
        median: 'Médiane, sur cette échelle',
        below: 'Gènes sous la moyenne',
        top: 'Part de l’expression totale due aux 25 gènes les plus actifs'
      },
      lab: { x: 'Expression', xlog: 'log10 de l’expression', mean: 'moyenne', median: 'médiane' },
      q: 'Sur l’échelle brute, combien de gènes se trouvent sous la moyenne ?',
      o: ['Environ la moitié', 'Nettement plus de la moitié', 'Nettement moins de la moitié'],
      a: 1,
      why: 'Une poignée de gènes très actifs tire la moyenne vers le haut, loin des gènes ordinaires. Par définition, la moitié des gènes se trouve sous la médiane, mais il y en a bien plus sous la moyenne.',
      tries: [
        'Passez à l’échelle logarithmique. Que devient la distance entre moyenne et médiane ?',
        'Raccourcissez la queue à 0,1. Avez-vous encore besoin d’un logarithme ?',
        'Allongez la queue au maximum. Quelle part de toute l’expression vient de 25 gènes ?'
      ],
      find: 'Les données d’expression ont en général une longue queue à droite, et la moyenne brute ne décrit alors presque aucun gène. Le logarithme ramène la queue. La distribution devient à peu près symétrique et la moyenne revient sur le gène typique. C’est pourquoi l’expression figure presque partout sur une échelle logarithmique : on choisit l’échelle qui convient à la forme des données.'
    },
    '3.1': {
      tab: 'Corrélation',
      title: 'Serré ne veut pas dire pentu',
      lead: 'Le coefficient de corrélation r dit à quel point une droite décrit bien un nuage de points. Modifiez le nuage, ou déplacez des points, et suivez le nombre.',
      params: { r: 'Force et direction', b: 'Pente du nuage', n: 'Nombre de points' },
      acts: { again: 'Tirer d’autres points' },
      reads: { r: 'Corrélation r de ces points', slope: 'Pente de la droite', mm: 'r, avec x en unités 1000 fois plus petites' },
      lab: { x: 'x', y: 'y', pt: 'x = {x}, y = {y}' },
      q: 'Vous rendez le nuage deux fois plus pentu, sans plus de dispersion autour de la droite. Que devient r ?',
      o: ['Il double', 'Il reste le même', 'Il diminue'],
      a: 1,
      why: 'Faire varier y deux fois plus étire ensemble la droite et la dispersion. La fidélité des points à la droite ne change pas, et r ne mesure rien d’autre.',
      tries: [
        'Mettez la force à 1 et changez la pente. Que fait r, et que fait la pente ?',
        'Mettez la force à 0,2. Oseriez-vous prédire y à partir de x ?',
        'Prenez 10 points avec une force de 0 et tirez quelques nouveaux nuages. Jusqu’où r peut-il s’éloigner de zéro par hasard ?',
        'Prenez 10 points et tirez-en un vers un coin éloigné. Que peut faire un seul point ?'
      ],
      find: 'Le coefficient va de −1 à +1. Le signe donne la direction, la grandeur dit à quel point les points suivent une droite. Il n’a pas d’unité : peu importe donc que vous mesuriez en millimètres ou en mètres. Il ne dit pas de combien y change quand x change : c’est la pente, le sujet du module 6. Et dans un petit échantillon, un seul point éloigné peut créer ou détruire une corrélation.'
    },
    '3.2': {
      tab: 'Pas une droite',
      title: 'L’enzyme qui met le coefficient en échec',
      lead: 'Une enzyme travaille au mieux vers 40 °C. En dessous, elle est lente ; au-dessus, la protéine se défait. Choisissez la plage de températures où vous mesurez.',
      params: { lo: 'Température la plus basse (°C)', hi: 'Température la plus haute (°C)', fit: 'Forme du modèle' },
      opts: { fit: { line: 'Droite', curve: 'Courbe quadratique' } },
      acts: { again: 'Répéter les mesures' },
      reads: { r: 'Corrélation r (Pearson)', rho: 'Corrélation des rangs ρ (Spearman)', r2: 'R² du modèle', win: 'Plage utilisée' },
      lab: { x: 'Température (°C)', y: 'Activité enzymatique (relative)', pt: '{t} °C : activité {a}' },
      q: 'Vous mesurez de 10 à 70 °C et trouvez une bosse nette. Que vaudra r, à peu près ?',
      o: ['Proche de 1', 'Proche de 0', 'Proche de −1'],
      a: 1,
      why: 'La montée et la descente s’annulent : aucune droite ne fait mieux qu’une droite plate. Le coefficient répond honnêtement à sa propre question : il n’y a pas de tendance linéaire.',
      tries: [
        'Trouvez une plage où r dépasse 0,9, et une autre où il est inférieur à −0,9.',
        'Portez la température la plus haute à 100 °C. Que suit maintenant le signe de r ?',
        'Revenez à 10 à 70 °C et comparez r à ρ. Les rangs aident-ils ?',
        'Passez à la courbe quadratique. Que devient R² ?'
      ],
      find: 'Une corrélation proche de zéro signifie qu’il n’y a pas d’association linéaire. Elle ne signifie pas qu’il n’y a pas d’association. La même enzyme donne un r proche de +1, 0 ou −1, selon la plage étudiée. Les rangs ne réparent qu’une relation qui monte toujours ou descend toujours ; face à une bosse, ils ne servent à rien. Ce qui aide, c’est un modèle de la bonne forme. Et cette forme, on ne la connaît qu’après avoir regardé le graphique.'
    },
    '3.3': {
      tab: 'Quatre histoires',
      title: 'Les cigognes apportent-elles les bébés ?',
      lead: 'Dans vingt régions, le nombre de cigognes va de pair avec le nombre de naissances à domicile. Quatre mondes différents peuvent produire ce graphique. Comment savoir dans lequel vous vivez ?',
      params: { world: 'Ce qui se passe vraiment', how: 'Ce que vous faites' },
      opts: {
        world: { xy: 'Les cigognes apportent les bébés', yx: 'Les bébés attirent les cigognes', z: 'Les régions rurales ont plus des deux', luck: 'Coïncidence' },
        how: { see: 'Seulement regarder', hold: 'Comparer des régions également rurales', give: 'Tirer au sort le nombre de cigognes' }
      },
      acts: { again: 'Étudier vingt autres régions' },
      reads: { r: 'Corrélation r', p: 'valeur p', say: 'Les cigognes causent-elles des naissances ?' },
      lab: {
        nx: 'Cigognes',
        ny: 'Naissances à domicile',
        nz: 'Ruralité',
        x: 'Cigognes',
        xgive: 'Cigognes, tirées au sort',
        y: 'Naissances à domicile',
        cut: 'coupé',
        held: 'maintenu constant',
        coin: 'tiré au sort',
        none: 'aucune flèche',
        size: 'Les points plus gros sont des régions plus rurales.',
        open: 'on ne peut pas encore le dire',
        yes: 'oui, semble-t-il',
        no: 'aucun signe'
      },
      q: 'La ruralité commande les deux nombres. Que reste-t-il de la corrélation si vous comparez des régions également rurales ?',
      o: ['Il reste le même', 'Elle disparaît', 'Elle s’inverse'],
      a: 1,
      why: 'Si la ruralité est le seul lien entre cigognes et naissances, plus rien ne relie les deux dans des régions qui ne diffèrent pas en ruralité.',
      tries: [
        'Contentez-vous de regarder et parcourez les quatre mondes. Voyez-vous une différence entre les graphiques ?',
        'Choisissez la coïncidence et étudiez vingt autres régions. Que devient la relation ?',
        'Tirez maintenant au sort le nombre de cigognes. Dans lequel des quatre mondes la relation survit-elle ?',
        'Dans quel monde la relation survit-elle à la comparaison de régions également rurales, et appelleriez-vous cela une preuve ?'
      ],
      find: 'Quatre mondes, un seul graphique : le coefficient voit deux colonnes de nombres, jamais l’histoire derrière. De nouvelles données démasquent une coïncidence. Maintenir constante la troisième variable démasque un facteur de confusion, mais seulement celui auquel vous avez pensé et que vous avez mesuré. Une expérience fait davantage : en attribuant les cigognes au hasard, vous coupez toutes les flèches qui pointent vers elles, même celles que vous ignorez. La relation qui subsiste vient des cigognes.'
    },
    '3.4': {
      tab: 'Simpson',
      title: 'Chacun y gagne, la moyenne y perd',
      lead: 'Des patients reçoivent différentes doses d’un médicament, et vous notez leur rétablissement. Certains étaient légèrement malades, d’autres gravement. Regardez d’abord tous les patients ensemble.',
      params: {
        gap: 'Retard de rétablissement des patients graves',
        dose: 'Supplément de médicament des patients graves',
        slope: 'Effet réel d’une unité de médicament',
        view: 'Regarder'
      },
      opts: { view: { pool: 'Tous les patients ensemble', split: 'Les deux groupes séparément' } },
      acts: { again: 'Traiter d’autres patients' },
      reads: { all: 'Corrélation, tous les patients', mild: 'Corrélation, cas légers', severe: 'Corrélation, cas graves' },
      lab: { x: 'Dose', y: 'Score de rétablissement', mild: 'léger', severe: 'grave', hid: 'séparez d’abord les groupes' },
      q: 'Dans les deux groupes, une dose plus forte va avec un meilleur rétablissement. La tendance sur tous les patients peut-elle être à la baisse ?',
      o: ['Non, c’est impossible', 'Oui, si les groupes diffèrent assez', 'Seulement par erreur'],
      a: 1,
      why: 'Si les plus malades reçoivent les doses les plus fortes et se rétablissent tout de même moins bien, leur nuage se trouve plus bas et plus à droite. Une droite à travers les deux nuages descend alors.',
      tries: [
        'Regardez tous les patients ensemble. Arrêteriez-vous ce médicament ? Séparez maintenant les groupes.',
        'Ramenez la différence de dose à 0. Que devient le paradoxe ?',
        'Construisez l’image inverse : un médicament qui nuit dans les deux groupes et semble aider dans l’ensemble.'
      ],
      find: 'C’est le paradoxe de Simpson : une tendance valable dans chaque groupe s’inverse quand on réunit les groupes. Ici, la gravité est un facteur de confusion, puisqu’elle détermine à la fois la dose et le rétablissement. Le calcul est correct dans les deux cas. La question est de savoir quelle comparaison est équitable, et seule la connaissance des patients permet d’y répondre. Avant de réunir vos données, demandez-vous donc quels groupes pourraient s’y cacher.'
    },
    '4.1': {
      tab: 'Intervalle de confiance',
      title: 'Cent filets, dont cinq vides',
      lead: 'Cent groupes de recherche pêchent chacun leur échantillon de perches dans le lac du module 1, et chacun calcule un intervalle de confiance. La vraie moyenne est de 450 g. Combien l’ont dans leur filet ?',
      params: { n: 'Poissons par étude', level: 'Niveau de confiance (%)' },
      acts: { again: '100 autres études', many: '1000 études de plus', clear: 'Recommencer' },
      reads: { now: 'Études à l’écran qui capturent la vérité', all: 'Toutes les études jusqu’ici', wide: 'Largeur moyenne d’un intervalle' },
      lab: { x: 'Poids moyen (g)', truth: 'vraie moyenne', hit: 'capture la vérité', miss: 'la manque' },
      q: 'Vous prenez quatre fois plus de poissons par étude. Que devient la part des intervalles à 95% qui manquent la vérité ?',
      o: ['Il diminue', 'Elle reste d’environ 5%', 'Elle augmente'],
      a: 1,
      why: 'De plus grands échantillons rétrécissent chaque intervalle, exactement assez pour que 5% d’entre eux manquent encore la cible. C’est le niveau de confiance qui fixe cette part, pas la taille de l’échantillon.',
      tries: [
        'Passez de 30 à 120 poissons. Qu’est-ce qui change, et qu’est-ce qui ne change pas ?',
        'Réglez le niveau sur 50%, puis sur 99%. Que payez-vous pour plus de confiance ?',
        'Choisissez un intervalle du doigt et cachez la ligne de la vraie moyenne. Pourriez-vous dire s’il fait partie des ratés ?'
      ],
      find: 'Les 95% décrivent la méthode : si vous répétez l’étude encore et encore, environ 95% des intervalles contiennent la vraie valeur. Ce n’est pas une affirmation sur votre intervalle à vous, qui contient la vérité ou ne la contient pas. En réalité, vous n’avez que celui-là, sans la ligne de la vraie moyenne. Les intervalles qui ratent ne sont pas des erreurs. Ils sont le prix d’une méthode qui réussit 95 fois sur 100.'
    },
    '4.2': {
      tab: 'valeur p',
      title: 'À quel point faut-il s’étonner ?',
      lead: 'Vous comparez la hauteur de plantes dans deux groupes. Le graphique du haut montre les différences que le hasard seul donnerait si les groupes ne différaient pas vraiment. Déplacez ensuite la différence que vous avez observée.',
      params: { d: 'Différence observée (cm)', sd: 'Écart-type des plantes (cm)', n: 'Plantes par groupe' },
      acts: {  },
      reads: { se: 'Erreur standard de la différence', t: 't', p: 'Valeur p (surface rouge)', ci: 'Intervalle à 95%', zero: 'Zéro se trouve' },
      lab: {
        x: 'Différence de hauteur moyenne (cm)',
        null: 'S’il ne se passe rien',
        obs: 'observé',
        ci: 'Votre estimation, avec son intervalle à 95%',
        in: 'dans l’intervalle',
        out: 'hors de l’intervalle'
      },
      q: 'Que signifie p = 0,03 ?',
      o: [
        'La probabilité qu’il n’y ait pas d’effet est de 3%',
        'Sans effet, des données au moins aussi extrêmes apparaissent dans 3% des études',
        'L’effet est réel avec 97% de certitude'
      ],
      a: 1,
      why: 'La valeur p est calculée comme s’il n’y avait pas d’effet. Elle ne peut donc pas dire si cette hypothèse est probable.',
      tries: [
        'Déplacez la différence jusqu’à ce que p passe juste sous 0,05. Qu’arrive-t-il à l’intervalle au même moment ?',
        'Gardez une différence de 2 cm et changez le nombre de plantes. Quand la même différence devient-elle surprenante ?',
        'Trouvez une grande différence avec une grande valeur p. Comment l’expliquez-vous ?'
      ],
      find: 'La surface rouge est la valeur p : la fréquence à laquelle le hasard seul, sans différence réelle, donne un résultat au moins aussi extrême que le vôtre. L’intervalle raconte la même histoire de l’autre côté : il exclut zéro exactement quand p est inférieur à 0,05. Mais il en dit plus, car il montre aussi quelle taille la différence peut avoir. Mieux vaut donc donner d’abord l’intervalle.'
    },
    '4.3': {
      tab: 'Réel ou pertinent',
      title: 'Un millimètre, hautement significatif',
      lead: 'Deux groupes de plantes diffèrent en moyenne d’un millimètre, sur une hauteur de douze centimètres. Personne ne le remarquerait. Mesurez maintenant de plus en plus de plantes.',
      params: { d: 'Vraie différence (cm)', n: 'Plantes par groupe' },
      acts: { again: 'Mesurer d’autres plantes' },
      reads: {
        p: 'valeur p',
        diff: 'Différence estimée',
        ci: 'Intervalle à 95%',
        rel: 'Différence, en part de la hauteur',
        over: 'Probabilité qu’une plante du groupe B prise au hasard soit la plus grande'
      },
      lab: {
        x: 'Hauteur d’une plante (cm)',
        plants: 'Les deux groupes de plantes',
        a: 'groupe A',
        b: 'groupe B',
        dx: 'Différence de hauteur moyenne (cm)',
        zoom: 'La différence, vue de près'
      },
      q: 'La vraie différence est d’un millimètre. Peut-elle devenir hautement significative ?',
      o: ['Non, elle est trop petite', 'Oui, avec assez de plantes', 'Seulement par accident'],
      a: 1,
      why: 'Plus de plantes réduisent l’erreur standard, sans fin. Tôt ou tard, toute différence qui n’est pas exactement nulle sort du bruit.',
      tries: [
        'Gardez une différence de 0,1 cm et passez de 10 à 100 000 plantes. Suivez p et les deux courbes du haut. Qu’est-ce qui change ?',
        'Réglez la différence sur 0,02 cm avec 100 000 plantes. Est-ce significatif ?',
        'Et maintenant l’inverse : 2 cm avec 10 plantes par groupe. Répétez quelques fois. Une différence importante est-elle toujours significative ?'
      ],
      find: 'La valeur p dit si l’on peut voir une différence à travers le bruit. Elle ne dit pas si cette différence compte. Avec un très grand échantillon, presque tout devient significatif. Avec un très petit, un effet important peut rester caché. Donnez donc la taille de l’effet, avec son unité et son intervalle, et laissez la biologie juger.'
    },
    '4.4': {
      tab: 'Puissance',
      title: 'Deux façons de perdre le pari',
      lead: 'La courbe de gauche montre les différences attendues s’il n’y a pas d’effet, celle de droite les différences attendues si l’effet est réel. La ligne pointillée est votre seuil : au-delà, vous affirmez qu’il y a un effet.',
      params: { d: 'Effet réel (cm)', sd: 'Écart-type des plantes (cm)', n: 'Plantes par groupe', a: 'Seuil de signification α' },
      acts: {  },
      reads: {
        alpha: 'Fausse alerte (type I), s’il n’y a pas d’effet',
        beta: 'Effet manqué (type II), s’il y en a un',
        power: 'Puissance',
        need: 'Plantes par groupe pour une puissance de 80%'
      },
      lab: { x: 'Différence observée (cm)', h0: 'pas d’effet', h1: 'effet réel', alpha: 'fausse alerte', beta: 'effet manqué', power: 'effet trouvé' },
      q: 'Vous voulez trouver un effet deux fois plus petit. Combien de plantes vous faut-il ?',
      o: ['Deux fois plus', 'Environ quatre fois plus', 'Le même nombre'],
      a: 1,
      why: 'C’est encore la racine carrée. L’erreur standard doit diminuer de moitié, et cela demande quatre fois plus de plantes.',
      tries: [
        'Abaissez α de 0,05 à 0,001, par prudence. Que deviennent les effets manqués ?',
        'Combien de plantes par groupe faut-il pour un effet de 2 cm, avec un écart-type de 3 cm ? Et pour un effet de 1 cm ?',
        'Mettez le nombre de plantes à 5. Si c’était votre étude, la commenceriez-vous ?'
      ],
      find: 'On peut perdre de deux façons : affirmer un effet qui n’existe pas, ou en manquer un qui existe. Avec les mêmes plantes, réduire un risque augmente l’autre. Seules plus de données (ou moins de bruit) réduisent les deux. La puissance est la probabilité de trouver un effet d’une taille donnée, et on la calcule avant de commencer. Pour 2 cm avec un écart-type de 3 cm, il faut 37 plantes par groupe pour atteindre 80%.'
    },
    '4.5': {
      tab: 'La danse',
      title: 'La danse de la valeur p',
      lead: 'L’effet est réel, et il est chaque fois le même. Trente groupes mènent la même étude, chacun avec ses propres plantes. Voici leurs trente valeurs p.',
      params: { d: 'Effet réel (cm)', n: 'Plantes par groupe' },
      acts: { again: 'Mener trente autres études', many: 'Mener 1000 études' },
      reads: { sig: 'Études avec p inférieur à 0,05', span: 'p le plus bas et le plus haut', pw: 'Part attendue (la puissance)', many: 'Significatives sur 1000 études' },
      lab: { x: 'Étude', y: 'valeur p (échelle logarithmique)', pt: 'Étude {i} : p = {p}', press: 'appuyez sur le bouton' },
      q: 'Trente groupes mènent la même étude sur un effet réel de 2 cm, avec 15 plantes par groupe. Leurs valeurs p se ressemblent-elles ?',
      o: ['Presque identiques', 'Toutes sous 0,05, mais différentes', 'De tout, de très petit à très grand'],
      a: 2,
      why: 'La valeur p est calculée à partir d’un échantillon : elle varie donc d’un échantillon à l’autre, comme toute statistique. Dans une petite étude, elle varie énormément.',
      tries: [
        'Prenez 60 plantes par groupe. La danse se calme-t-elle ?',
        'Supprimez l’effet. Combien des 30 études annoncent encore quelque chose ?',
        'Imaginez que seules les études bleues soient publiées. Que croirait un lecteur ?'
      ],
      find: 'Une valeur p n’est pas une propriété fixe d’un effet. C’est un tirage de plus dans une distribution. Avec 15 plantes par groupe, moins de la moitié des études trouvent cet effet réel, et les autres annoncent « rien ». Cela ne veut pas dire que les études se contredisent. Une étude assez puissante calme la danse, et répéter une étude vous apprend plus que de fixer une seule valeur p de 0,049.'
    },
    '5.1': {
      tab: 'Arbre de décision',
      title: 'Quel test était-ce, déjà ?',
      lead: 'Deux questions décident de presque tout : que voulez-vous savoir, et quel type de données avez-vous mesuré ? Répondez-y une à une, pour votre étude ou pour l’une des nôtres.',
      params: {  },
      acts: { study: 'Donnez-moi une étude', clear: 'Recommencer' },
      reads: { steps: 'Questions répondues', test: 'Test' },
      lab: {
        first: 'Répondez d’abord aux questions. Le code du test auquel vous arrivez apparaîtra ici.',
        ask: {
          q: 'Que voulez-vous savoir ?',
          groups: 'Combien de groupes comparez-vous ?',
          pair: 'D’où viennent les deux séries de mesures ?',
          shape2: 'À quoi ressemblent les mesures ?',
          shape3: 'À quoi ressemblent les mesures ?',
          shapeP: 'À quoi ressemblent les différences au sein des paires ?',
          aim: 'Que voulez-vous dire des deux variables mesurées ?',
          line: 'À quoi ressemble la relation ?',
          cells: 'Quels sont les plus petits effectifs attendus de votre tableau ?'
        },
        say: {
          q: {
            compare: 'Des groupes diffèrent-ils dans ce que j’ai mesuré ?',
            relate: 'Deux variables mesurées vont-elles de pair ?',
            assoc: 'Deux catégories sont-elles liées (j’ai compté) ?'
          },
          groups: { two: 'Deux', more: 'Trois ou plus' },
          pair: { sep: 'Des individus différents', same: 'Les mêmes individus, deux fois' },
          shape2: { normal: 'À peu près normales', skew: 'Asymétriques, ou avec des valeurs aberrantes' },
          shape3: { normal: 'À peu près normales', skew: 'Asymétriques, ou avec des valeurs aberrantes' },
          shapeP: { normal: 'À peu près normales', skew: 'Asymétriques, ou avec des valeurs aberrantes' },
          aim: { strength: 'Avec quelle force elles vont de pair', predict: 'De combien y change avec x' },
          line: { straight: 'À peu près une droite', bent: 'Elle monte ou descend toujours, mais pas en ligne droite' },
          cells: { big: 'Tous d’environ 5 ou plus', small: 'Au moins un sous 5 environ' }
        },
        test: {
          T: 'Test t pour deux échantillons',
          PT: 'Test t apparié',
          PW: 'Test des rangs signés de Wilcoxon',
          MW: 'Test U de Mann-Whitney',
          ANOVA: 'ANOVA, suivie de Tukey',
          KW: 'Test de Kruskal-Wallis, suivi de tests par paires corrigés',
          PEARSON: 'Corrélation de Pearson',
          SPEARMAN: 'Corrélation des rangs de Spearman',
          REG: 'Régression',
          CHI: 'Test du khi-deux',
          FISHER: 'Test exact de Fisher'
        },
        note: {
          T: 'Donnez la différence entre les moyennes, avec son intervalle. En R, t.test() utilise la version de Welch, qui n’exige pas de variances égales.',
          PT: 'Chaque individu est son propre témoin : la variation entre individus disparaît. Le test porte sur les différences.',
          PW: 'Le pendant du test t apparié, sur les rangs des différences.',
          MW: 'Il compare des rangs : une seule valeur extrême ne peut donc pas prendre le dessus.',
          ANOVA: 'L’ANOVA vous dit qu’il y a une différence quelque part. Tukey vous dit où. Voir l’expérience 5.2.',
          KW: 'Le premier test dit que les groupes ne sont pas tous égaux, le second quelles paires diffèrent. Voir l’expérience 5.3.',
          PEARSON: 'Force et direction d’une relation linéaire. Voir le module 3.',
          SPEARMAN: 'La corrélation des rangs. Elle demande si y monte (ou descend) toujours avec x, quelle que soit la forme.',
          REG: 'Une équation, avec un effet en unités réelles : tant de y en plus par unité de x. Voir le module 6.',
          CHI: 'Il compare vos effectifs à ceux que vous attendriez sans lien. Voir l’expérience 5.4.',
          FISHER: 'Il répond à la même question que le test du khi-deux, et fonctionne aussi pour de petits effectifs.'
        },
        case: {
          fert: 'Vous donnez de l’engrais à 15 plantes et pas à 15 autres. Après un mois, vous mesurez leur hauteur, qui paraît à peu près normale.',
          hearts: 'Vous mesurez la fréquence cardiaque au repos de 12 volontaires, puis à nouveau après six semaines d’entraînement. Les changements paraissent à peu près normaux.',
          sites: 'Vous comptez les insectes dans des pièges sur trois sites, 12 pièges par site. La plupart contiennent quelques insectes, certains un très grand nombre.',
          light: 'Vous cultivez des plantules sous une lumière faible, moyenne et forte, 20 plantes à chaque fois, et mesurez leur croissance. Les valeurs paraissent à peu près normales.',
          mass: 'Vous connaissez la masse corporelle et le métabolisme de 40 mammifères, et vous voulez savoir de combien le métabolisme augmente par kilogramme.',
          flowers: 'Vous notez pour 80 plantes si elles poussent au soleil ou à l’ombre, et si leurs fleurs sont violettes ou blanches. Chaque case du tableau contient au moins 10 plantes.',
          rare: 'Vous notez pour 16 orchidées si elles poussent sur calcaire ou sur sable, et si un champignon est présent. Dans une des cases, vous n’attendez que 4 plantes.',
          parasites: 'Vous comptez les parasites sur 15 poissons d’un lac et 15 poissons d’un autre. Quelques poissons en portent un nombre extrême.',
          depth: 'Vous mesurez la lumière à de nombreuses profondeurs dans un lac. Elle faiblit d’abord vite, puis de plus en plus lentement. Avec quelle force profondeur et lumière vont-elles de pair ?'
        },
        hit: 'C’est aussi le test que nous choisirions.',
        miss: 'Nous arriverions ailleurs. Relisez l’étude : quelle réponse ne convient pas ?'
      },
      q: 'Vous comparez le nombre de parasites sur les poissons de deux lacs, et quelques poissons en portent un nombre extrême. Quel test ?',
      o: ['Test t pour deux échantillons', 'Test U de Mann-Whitney', 'Test du khi-deux'],
      a: 1,
      why: 'Vous comparez deux groupes, mais les valeurs sont asymétriques. Le test de Mann-Whitney travaille sur les rangs, et les valeurs extrêmes ne le perturbent pas.',
      tries: [
        'Demandez quelques études et trouvez le test de chacune.',
        'Suivez l’arbre pour une expérience à vous. Y a-t-il une question à laquelle vous ne pouvez pas encore répondre ?',
        'Quelle question manque dans cet arbre ? (L’expérience 5.5 porte sur elle.)'
      ],
      find: 'Presque personne ne connaît tous les tests par cœur, et ce n’est pas nécessaire. Votre question est-elle une comparaison, une relation ou un lien entre catégories ? La réponse est-elle un nombre ou une catégorie, et paraît-elle normale ? Quelques réponses vous mènent au test. L’arbre suppose une chose sans la demander : que chaque mesure vient d’un individu indépendant. Si ce n’est pas le cas, aucune branche n’est bonne. Les comptages, les données oui ou non et les durées censurées ont leurs propres modèles (modules 9 et 15).'
    },
    '5.2': {
      tab: 'ANOVA, Tukey',
      title: 'Quelque part, mais où ?',
      lead: 'Des plantes poussent sous une lumière faible, moyenne et forte. À gauche, vous voyez chaque plante ; à droite, les trois différences entre les groupes, avec des intervalles corrigés.',
      params: {
        a: 'Vraie moyenne, lumière faible (cm)',
        b: 'Vraie moyenne, lumière moyenne (cm)',
        c: 'Vraie moyenne, lumière forte (cm)',
        sd: 'Écart-type dans un groupe (cm)',
        n: 'Plantes par groupe'
      },
      acts: { again: 'Cultiver d’autres plantes' },
      reads: { f: 'F', p: 'Valeur p de l’ANOVA', ba: 'Moyenne − faible', ca: 'Forte − faible', cb: 'Forte − moyenne' },
      lab: {
        y: 'Croissance (cm)',
        low: 'faible',
        medium: 'moyenne',
        high: 'forte',
        dx: 'Différence de croissance moyenne (cm)',
        sig: 'l’intervalle exclut zéro',
        ns: 'l’intervalle contient zéro'
      },
      q: 'L’ANOVA donne p < 0,001. Que savez-vous maintenant ?',
      o: ['Les trois groupes diffèrent tous', 'Au moins un groupe diffère d’un autre', 'La lumière forte est la meilleure'],
      a: 1,
      why: 'L’ANOVA pose une seule question : tous ces groupes pourraient-ils avoir la même moyenne ? Si la réponse est non, il reste à trouver lesquels diffèrent.',
      tries: [
        'Les trois différences sont réelles. Cultivez quelques fois d’autres plantes : laquelle apparaît et disparaît sans cesse ?',
        'Portez le nombre de plantes à 80. Cette différence apparaît-elle maintenant à chaque fois ?',
        'Rendez les trois vraies moyennes égales et tirez sans cesse de nouvelles plantes. À quelle fréquence l’ANOVA donne-t-elle une fausse alerte ?',
        'Portez la dispersion dans les groupes de 2 à 6 cm. Que devient F ?'
      ],
      find: 'F compare la variation entre les groupes à la variation à l’intérieur des groupes. Un grand F signifie qu’au moins une moyenne se distingue. Tukey examine ensuite toutes les paires et élargit un peu les intervalles, pour payer les comparaisons multiples. Et ces intervalles disent quelle est la taille de chaque différence. Une paire dont l’intervalle contient zéro n’est pas pour autant prouvée égale : avec 20 plantes par groupe, une différence réelle de 1 cm reste souvent cachée.'
    },
    '5.3': {
      tab: 'Rangs',
      title: 'Qui est arrivé premier, peu importe l’avance',
      lead: 'Deux fois les mêmes données : à gauche telles que vous les avez mesurées, à droite en rangs (la plus petite valeur reçoit 1, la suivante 2). Un test utilise les valeurs, l’autre seulement les rangs.',
      params: { k: 'Groupes', shape: 'Forme des données', n: 'Observations par groupe', out: 'Une valeur extrême dans le groupe A' },
      opts: { k: { two: 'Deux', three: 'Trois' }, shape: { skew: 'Asymétrique', normal: 'Normale' }, out: { no: 'Non', yes: 'Oui' } },
      acts: { again: 'Tirer d’autres données', many: 'Mener 500 études' },
      reads: {
        t: 'p, test t (valeurs)',
        w: 'p, Mann-Whitney (rangs)',
        f: 'p, ANOVA (valeurs)',
        kw: 'p, Kruskal-Wallis (rangs)',
        pw: 'p corrigé par paire',
        many: 'Sur 500 études, p < 0,05 (valeurs / rangs)'
      },
      lab: {
        y: 'Valeur mesurée',
        rank: 'Rang',
        a: 'site A',
        b: 'site B',
        c: 'site C',
        line: 'Les lignes horizontales montrent la moyenne de chaque groupe.',
        press: 'appuyez sur le bouton'
      },
      q: 'Une valeur du groupe A se révèle dix fois trop grande. Que devient le test sur les rangs ?',
      o: ['Il change autant que le test t', 'Il change à peine', 'Il n’est plus utilisable'],
      a: 1,
      why: 'La plus grande valeur a le rang le plus élevé, qu’elle gagne d’un millimètre ou d’un kilomètre.',
      tries: [
        'Ajoutez la valeur extrême et comparez les deux valeurs p. Regardez ensuite les lignes dans les deux graphiques.',
        'Avec des données normales et sans valeur extrême, menez 500 études. Que vous coûte le test sur les rangs ?',
        'Avec des données asymétriques et une valeur extrême, menez à nouveau 500 études. Qui gagne maintenant ?',
        'Prenez trois groupes. Quelles paires diffèrent, après correction ?'
      ],
      find: 'Les rangs oublient la distance entre les valeurs et gardent leur ordre. C’est pourquoi les valeurs aberrantes et l’asymétrie les gênent à peine. Le prix est faible : avec des données normales, le test sur les rangs trouve un peu moins d’effets. Avec des valeurs extrêmes, c’est le test t qui échoue, car une seule valeur gonfle à la fois la moyenne et la dispersion. Avec trois groupes ou plus, Kruskal-Wallis dit seulement que quelque chose diffère, et il faut encore des tests corrigés par paire.'
    },
    '5.4': {
      tab: 'Khi-deux',
      title: 'Violettes au soleil, blanches à l’ombre',
      lead: 'Vous notez la couleur et l’habitat de 80 fleurs. Les deux sont-ils liés ? Les cercles pleins sont vos effectifs. Les anneaux montrent ce que vous attendriez si l’habitat ne jouait aucun rôle.',
      params: { a: 'Soleil, violettes', b: 'Soleil, blanches', c: 'Ombre, violettes', d: 'Ombre, blanches' },
      acts: {  },
      reads: { share: 'Violettes au soleil / à l’ombre', x: 'Khi-deux', p: 'p, test du khi-deux', fish: 'p, test exact de Fisher', low: 'Plus petit effectif attendu' },
      lab: {
        r0: 'soleil',
        r1: 'ombre',
        c0: 'violettes',
        c1: 'blanches',
        pic: 'Effectifs observés et attendus par case',
        key: 'Sous chaque cercle : l’effectif observé, avec l’effectif attendu entre parenthèses.',
        part: 'Contribution de chaque case au khi-deux',
        shaky: '(sous 5)',
        empty: 'Une ligne ou une colonne est vide. Il n’y a alors rien à comparer.'
      },
      q: 'Au soleil, 75% des fleurs sont violettes. Quand attendez-vous un khi-deux nul ?',
      o: [
        'Quand les quatre effectifs sont égaux, et seulement alors',
        'Quand 75% des fleurs à l’ombre sont violettes aussi',
        'Quand il n’y a pas de fleurs blanches au soleil'
      ],
      a: 1,
      why: 'Le test compare des proportions. Si la part de fleurs violettes est la même dans les deux habitats, l’habitat ne dit rien de la couleur.',
      tries: [
        'Modifiez la ligne de l’ombre jusqu’à ce que cercles et anneaux coïncident. À quoi ressemblent alors les deux proportions ?',
        'Divisez tous les effectifs par cinq (6, 2, 3, 5). Les proportions restent les mêmes. Que devient p ?',
        'Regardez encore ces petits effectifs. Quel écart y a-t-il entre le test du khi-deux et le test exact de Fisher ?'
      ],
      find: 'Les effectifs attendus découlent des seuls totaux des lignes et des colonnes, comme si couleur et habitat n’avaient rien à voir l’un avec l’autre. Chaque case ajoute son propre écart entre observé et attendu, et le khi-deux en est la somme. La taille de l’échantillon compte autant que le motif : les mêmes proportions avec moins de plantes prouvent moins. Si un effectif attendu passe sous 5 environ, le khi-deux devient fragile et le test exact de Fisher est plus sûr. (R applique une petite correction à un tableau deux sur deux, et nous aussi.)'
    },
    '5.5': {
      tab: 'Pseudoréplication',
      title: 'Deux poissons et 240 battements de cœur',
      lead: 'Un poisson-zèbre reçoit un médicament, un autre non. Vous mesurez 120 fois la fréquence cardiaque de chaque poisson. Dans cette expérience, le médicament ne fait rien du tout.',
      params: { fish: 'Poissons par groupe', read: 'Mesures par poisson', sf: 'Écart-type entre poissons (battements par minute)' },
      acts: { again: 'Prendre d’autres poissons', many: 'Mener 500 études' },
      reads: {
        naive: 'p, en comptant chaque mesure',
        fair: 'p, une moyenne par poisson',
        n: 'Mesures / poissons par groupe',
        m1: 'Fausses alertes sur 500 études, chaque mesure',
        m2: 'Fausses alertes sur 500 études, par poisson'
      },
      lab: {
        y: 'Fréquence cardiaque (battements par minute)',
        c: 'témoin',
        t: 'médicament',
        key: 'Chaque nuage est un poisson. La ligne est la moyenne de ce poisson.',
        none: 'impossible avec un seul poisson',
        press: 'appuyez sur le bouton'
      },
      q: 'Vous prenez 120 mesures sur un poisson traité et 120 sur un poisson témoin. Quelle est la taille de votre échantillon par groupe ?',
      o: ['120', '1', '240'],
      a: 1,
      why: 'Le médicament a été donné à un seul poisson. Les 120 mesures vous en disent long sur ce poisson, et presque rien sur les poissons en général.',
      tries: [
        'Regardez la première valeur p, et rappelez-vous que le médicament ne fait rien. Prenez ensuite quelques fois d’autres poissons.',
        'Menez 500 études. À quelle fréquence le test naïf donne-t-il une fausse alerte ?',
        'Comparez 3 poissons avec 120 mesures et 20 poissons avec 5 mesures. À quelle étude vous fiez-vous ?',
        'Mettez la variation entre poissons à 0. Le test naïf se trompe-t-il encore ?'
      ],
      find: 'Les mesures d’un même poisson se ressemblent. Un test qui compte chaque mesure comme un poisson distinct croit en savoir bien plus qu’il n’en sait, et avec un poisson par groupe il donne une fausse alerte dans la plupart des études. Le remède est simple : demandez-vous à quelle unité vous avez appliqué le traitement (le poisson, l’aquarium, la parcelle), et analysez une valeur par unité. Plus de mesures rendent chaque poisson plus précis. Seuls plus de poissons vous disent quelque chose des poissons. (Le module 14 montre comment utiliser honnêtement toutes les mesures.)'
    },
    '6.1': {
      tab: 'Moindres carrés',
      title: 'Tracez votre propre droite',
      lead: 'Les grands poissons portent plus d’œufs. Saisissez les deux poignées bleues et posez la droite au mieux à travers les points. Demandez ensuite à l’ordinateur.',
      params: { n: 'Nombre de poissons', sq: 'Montrer les carrés' },
      opts: { sq: { yes: 'Oui', no: 'Non' } },
      acts: { best: 'Montrer la meilleure droite', far: 'Ajouter ou retirer un poisson étrange', again: 'Pêcher d’autres poissons' },
      reads: { line: 'Votre droite : œufs =', mine: 'Somme des carrés des résidus', over: 'Par rapport à la meilleure droite' },
      lab: {
        x: 'Longueur du corps (cm)',
        y: 'Taille de la ponte (œufs)',
        len: 'longueur',
        pt: '{x} cm, {y} œufs',
        left: 'Poignée gauche, à {v} œufs',
        right: 'Poignée droite, à {v} œufs',
        min: 'c’est le minimum',
        more: '{p}% de plus'
      },
      q: 'Voici un poisson de 39,5 cm avec seulement 40 œufs. Que fait la meilleure droite ?',
      o: ['Elle ignore ce poisson', 'Elle penche vers ce poisson', 'Elle se déplace vers le haut'],
      a: 1,
      why: 'Le résidu de ce poisson est grand, et il compte au carré. La droite peut réduire fortement le total en lui cédant.',
      tries: [
        'À l’œil, jusqu’où pouvez-vous approcher du minimum ?',
        'Montrez la meilleure droite, puis déplacez un peu une poignée. Trouvez-vous une droite avec un total plus petit ?',
        'Ajoutez le poisson étrange et montrez à nouveau la meilleure droite. Que devient la pente ? Et avec 20 poissons au lieu de 8 ?'
      ],
      find: 'Un résidu est la distance verticale entre un point et la droite. Les moindres carrés choisissent la droite pour laquelle la somme de tous les carrés des résidus est la plus petite possible, et il n’en existe qu’une. À cause des carrés, les points éloignés pèsent lourd, surtout tout à gauche ou tout à droite, où ils agissent comme une main au bout d’un levier. Regardez donc toujours les points avant de vous fier à la droite.'
    },
    '6.2': {
      tab: 'summary(lm)',
      title: 'Lire les petits caractères',
      lead: 'Voici ce que R affiche après une régression. Appuyez sur un nombre du tableau, et le graphique montre ce qu’il représente.',
      params: { b1: 'Vraie pente (œufs par cm)', sd: 'Bruit autour de la droite (œufs)', n: 'Nombre de poissons' },
      acts: { again: 'Pêcher d’autres poissons' },
      reads: { slope: 'Pente, avec intervalle à 95%', s: 'Erreur standard résiduelle', r2: 'R²' },
      lab: {
        x: 'Longueur du corps (cm)',
        y: 'Taille de la ponte (œufs)',
        pt: '{x} cm, {y} œufs',
        cap: 'Coefficients',
        say: {
          slope: 'La pente : un poisson plus long de 1 cm porte en moyenne {b} œufs de plus. C’est l’effet, avec son unité.',
          int: 'L’ordonnée à l’origine : la droite prédit {a} œufs pour un poisson de 0 cm. Un tel poisson n’existe pas, n’y cherchez donc aucun sens.',
          se: 'L’erreur standard de la pente est {se}. Avec d’autres poissons, la pente serait un peu différente, quelque part entre {lo} et {hi} (intervalle à 95%).',
          t: 't est l’estimation divisée par son erreur standard : cette pente se trouve à {t} erreurs standard de zéro. La valeur p en découle.',
          s: 'La distance typique entre un poisson et la droite : {s} œufs. La bande montre une erreur standard résiduelle de chaque côté.',
          r2: 'R² vaut {r} : la part de la variation de la taille de ponte qui disparaît quand on remplace la moyenne (tirets) par la droite.'
        }
      },
      q: 'Vous doublez le bruit autour de la droite. Que devient la pente ?',
      o: ['Elle diminue de moitié', 'Elle reste à peu près la même, mais vous la connaissez moins précisément', 'Il double'],
      a: 1,
      why: 'La pente appartient aux poissons, le bruit à la dispersion autour de la droite. Plus de bruit augmente l’erreur standard, pas la pente elle-même.',
      tries: [
        'Appuyez une fois sur chaque nombre du tableau. Lequel mettriez-vous dans le résumé de votre article ?',
        'Portez le bruit de 40 à 150. Quels nombres changent, et lesquels restent à peu près les mêmes ?',
        'Mettez la vraie pente à 0 et pêchez quelques fois d’autres poissons. Quelle taille la pente atteint-elle par hasard ?',
        'Passez de 20 à 250 poissons. Que devient l’erreur standard, et que devient R² ?'
      ],
      find: 'De tous ces nombres, la pente avec son intervalle compte le plus : elle dit de combien y change avec x, en unités réelles. L’erreur standard dit avec quelle précision vous la connaissez, et t et p disent si vous pouvez la distinguer de zéro. R² dit à quel point les points suivent la droite ; il dépend donc du bruit et presque pas du nombre de poissons. L’ordonnée à l’origine n’a de sens que si x = 0 est possible, comme dans l’expérience suivante.'
    },
    '6.3': {
      tab: 'Courbe d’étalonnage',
      title: 'Au-dessus du dernier étalon, le silence',
      lead: 'Vous avez mesuré l’absorbance de sept concentrations connues de protéines, en double, et vous lisez un échantillon inconnu sur la droite. La partie colorée est le domaine de vos étalons.',
      params: { c: 'Vraie concentration de l’inconnu (mg/ml)', world: 'Ce que fait le dosage au-dessus de 1,2 mg/ml', sd: 'Erreur de mesure (absorbance)' },
      opts: { world: { line: 'Reste linéaire', flat: 'Plafonne' } },
      acts: { again: 'Mesurer à nouveau', show: 'Montrer ou cacher la vérité' },
      reads: { eq: 'Droite ajustée', a: 'Absorbance de l’inconnu', est: 'Lue sur la droite', true: 'Vraie concentration', in: 'Par rapport aux étalons' },
      lab: {
        x: 'Protéines (mg/ml)',
        y: 'Absorbance',
        std: 'Étalon de {c} mg/ml : absorbance {a}',
        kstd: 'étalons',
        kest: 'votre inconnu',
        ktrue: 'l’inconnu, en réalité',
        kcurve: 'ce que fait vraiment le dosage',
        hid: 'caché',
        in: 'à l’intérieur',
        ok: 'dans leur domaine',
        out: 'au-dessus du plus élevé'
      },
      q: 'L’absorbance de l’inconnu dépasse votre étalon le plus élevé. Que faites-vous ?',
      o: ['Prolonger la droite et lire la concentration', 'Diluer l’échantillon et mesurer à nouveau', 'Donner l’étalon le plus élevé'],
      a: 1,
      why: 'Vos étalons ne disent rien de cette zone. La dilution ramène l’échantillon là où vous connaissez la droite.',
      tries: [
        'Lisez quelques inconnus sous 1,2 mg/ml. À quelle distance de la vérité tombez-vous ?',
        'Prenez maintenant un inconnu de 2,5 mg/ml, pour les deux types de dosage. Les données vous disent-elles dans lequel des deux vous êtes ?',
        'Que vaut ici l’ordonnée à l’origine ? Ce nombre est-il dénué de sens, comme pour les poissons ?'
      ],
      find: 'Dans le domaine des étalons, la droite convertit sans peine une absorbance en concentration. Au-dessus, deux mondes différents donnent les mêmes étalons et des réponses tout à fait différentes, et rien dans vos données ne dit dans lequel vous vivez. Diluez donc, et mesurez à nouveau. L’ordonnée à l’origine a bien un sens ici : c’est l’absorbance du blanc, sans aucune protéine.'
    },
    '6.4': {
      tab: 'LINE',
      title: 'Ce que murmurent les résidus',
      lead: 'Linéaire, indépendant, normal, variance égale (equal variance) : LINE. Abîmez exprès les données et apprenez à reconnaître la trace que chaque problème laisse dans les résidus.',
      params: { curve: 'Courbure', fan: 'Dispersion qui augmente avec x', skew: 'Erreurs asymétriques', n: 'Nombre de points' },
      acts: { again: 'Tirer d’autres données' },
      reads: { b: 'Pente, avec intervalle à 95% (vraie valeur 2)', sw: 'p, Shapiro-Wilk (erreurs normales ?)', bp: 'p, Breusch-Pagan (dispersion égale ?)' },
      lab: {
        x: 'x',
        y: 'y',
        fit: 'Valeur ajustée',
        res: 'Résidu',
        q: 'Attendu sous une distribution normale',
        key: 'Des résidus sains forment un nuage sans forme autour de zéro, partout aussi large (graphiques du haut), et suivent la droite dans le graphique Q-Q en dessous. La ligne foncée relie les moyennes de six groupes de résidus.'
      },
      q: 'Les résidus forment un cône qui s’élargit vers la droite. Quelle hypothèse est en danger ?',
      o: ['Linéaire', 'Normale', 'Variance égale'],
      a: 2,
      why: 'La dispersion autour de la droite augmente avec la valeur ajustée, alors que les erreurs standard la supposent partout la même.',
      tries: [
        'Activez un problème à la fois. Dans quel graphique remarquez-vous d’abord chacun d’eux ?',
        'Prenez un peu d’asymétrie (0,3) avec 20 points, puis avec 1000. Que dit le test de Shapiro-Wilk, et que disent vos yeux ?',
        'Portez la courbure à 0,6. L’un des deux tests vous avertit-il ?',
        'Quelle lettre de LINE n’a pas de curseur ici, et pourquoi ?'
      ],
      find: 'La courbure se voit comme un arc dans les résidus, la dispersion inégale comme un cône, et les erreurs asymétriques comme un coude dans le graphique Q-Q. Les tests aident, mais ils manquent des problèmes graves dans les petits échantillons et se plaignent de problèmes anodins dans les grands : regardez donc d’abord. Et notez ce qu’ils ne testent pas : aucun des deux n’est fait pour détecter une courbe. L’indépendance n’a pas de graphique du tout. On ne la connaît que si l’on sait comment les données ont été récoltées.'
    },
    '6.5': {
      tab: 'Kleiber',
      title: 'De la musaraigne au rat, sur une seule droite',
      lead: 'Le métabolisme de 60 mammifères simulés, de 0,1 g à 1 kg. À l’échelle brute, ils se serrent presque tous dans un coin.',
      params: { scale: 'Axes', k: 'Vrai exposant', sd: 'Bruit' },
      opts: { scale: { raw: 'Bruts', log: 'Log-log' } },
      acts: { again: 'Mesurer d’autres animaux' },
      reads: { b: 'Pente, avec intervalle à 95%', r2: 'R²', dbl: 'Masse double : métabolisme', neg: 'Métabolisme prédit pour un animal de 0 g' },
      lab: {
        x: 'Masse corporelle (g)',
        xl: 'Masse corporelle (g, échelle logarithmique)',
        y: 'Métabolisme',
        yl: 'Métabolisme (échelle logarithmique)',
        res: 'Résidu',
        pt: '{m} g : métabolisme {r}',
        neg: 'sous zéro pour certains animaux'
      },
      q: 'Un animal devient deux fois plus lourd. Avec un exposant de 0,75, que devient son métabolisme ?',
      o: ['Il double', 'Il augmente d’environ 68%', 'Il augmente de 75%'],
      a: 1,
      why: 'Deux puissance 0,75 vaut environ 1,68. Les grands animaux brûlent plus, mais moins par gramme.',
      tries: [
        'Regardez les résidus à l’échelle brute. Quels deux problèmes de l’expérience précédente reconnaissez-vous ?',
        'Passez aux axes log-log. Que devient la courbe, et que devient le cône ?',
        'Mettez le vrai exposant à 1. Qu’est-ce que cela signifierait pour le métabolisme par gramme ?'
      ],
      find: 'À l’échelle brute, une droite est le mauvais modèle : la relation se courbe et la dispersion augmente avec la masse. Avec des logarithmes sur les deux axes, les deux problèmes disparaissent d’un coup. La pente de la nouvelle droite est l’exposant, proche de 0,75, comme Max Kleiber l’a décrit en 1932. Un exposant sous 1 signifie qu’un gramme de souris brûle plus qu’un gramme de rat.'
    },
    '6.6': {
      tab: 'Deux variables explicatives',
      title: 'Tenir l’éléphant immobile',
      lead: 'Un traitement influence la réponse, et la taille du corps aussi. Malheureusement, les grands animaux ont aussi reçu plus de traitement. Quel est l’effet du traitement lui-même ?',
      params: {
        r: 'Corrélation entre traitement et taille du corps',
        b: 'Vrai effet du traitement',
        z: 'Vrai effet de la taille du corps',
        inc: 'Taille du corps dans le modèle',
        n: 'Nombre d’animaux'
      },
      opts: { inc: { no: 'Non', yes: 'Oui' } },
      acts: { again: 'Mesurer d’autres animaux' },
      reads: {
        true: 'Vrai effet du traitement',
        one: 'Estimation sans la taille du corps',
        two: 'Estimation avec la taille du corps',
        size: 'Effet estimé de la taille du corps'
      },
      lab: {
        x: 'Traitement',
        y: 'Réponse',
        yadj: 'Réponse, à taille du corps fixée à 50',
        bx: 'Effet estimé du traitement',
        truth: 'vérité',
        without: 'sans la taille du corps',
        with: 'avec la taille du corps',
        small: 'petits animaux',
        mid: 'moyenne',
        large: 'grands animaux'
      },
      q: 'Les grands animaux ont reçu plus de traitement et réagissent aussi plus fort. Vous omettez la taille du corps dans le modèle. Que devient l’effet du traitement ?',
      o: ['Vous le surestimez', 'Vous le sous-estimez', 'Il reste correct, mais moins précis'],
      a: 0,
      why: 'Une partie de ce que fait la taille du corps est attribuée au traitement, parce que les deux vont de pair.',
      tries: [
        'Regardez les couleurs dans le graphique de gauche, puis mettez la taille du corps dans le modèle. Que voyez-vous ?',
        'Mettez le vrai effet du traitement à 0. Qu’auriez-vous publié sans la taille du corps ?',
        'Mettez la corrélation à 0. Le modèle simple est-il faux maintenant ? Comparez les deux intervalles.',
        'Portez la corrélation à 0,9. Quel prix paie l’intervalle du meilleur modèle ?'
      ],
      find: 'Dans un modèle à plusieurs variables explicatives, un coefficient est l’effet de l’une d’elles quand les autres restent les mêmes. On corrige ainsi pour un facteur de confusion (module 3), à condition de l’avoir mesuré et mis dans le modèle. Même sans aucune corrélation, il est utile d’inclure la taille du corps : elle explique une partie du bruit, et l’intervalle devient plus étroit. Quand les variables explicatives sont fortement corrélées, les données peuvent à peine les distinguer et les intervalles s’élargissent. Seule une expérience, où le sort attribue le traitement, vous protège des facteurs de confusion auxquels vous n’avez pas pensé.'
    },
    '6.7': {
      tab: 'Extrapolation',
      title: 'De la souris à l’éléphant en une ligne de code',
      lead: 'Vous ajustez un modèle à des mammifères de 100 g au plus. Puis vous demandez à R le métabolisme d’un éléphant de 4 000 kg. R n’hésite pas un instant. (Les deux axes sont logarithmiques : une droite à l’échelle brute apparaît donc comme une courbe.)',
      params: { top: 'Animal le plus lourd de vos données (g)', at: 'Masse pour laquelle vous prédisez (g)', model: 'Votre modèle', world: 'La vraie loi, au-dessus de 100 g' },
      opts: { model: { line: 'Droite', power: 'Droite à l’échelle log' }, world: { holds: 'Reste la même', bends: 'S’infléchit' } },
      acts: { again: 'Mesurer d’autres animaux' },
      reads: { r2: 'R² dans vos données', pred: 'Prédiction', true: 'Vérité', off: 'Prédiction par rapport à la vérité', in: 'Cette masse est' },
      lab: {
        x: 'Masse corporelle (échelle logarithmique)',
        y: 'Métabolisme (échelle logarithmique)',
        data: 'vos données',
        fit: 'votre modèle',
        truth: 'la vérité',
        high: '{k} fois trop élevée',
        low: '{k} fois trop basse',
        close: 'à peu près juste',
        inside: 'dans vos données',
        outside: '{k} fois votre animal le plus lourd'
      },
      q: 'Votre modèle a un R² de 0,95. Qu’est-ce que cela dit de sa prédiction pour un éléphant ?',
      o: ['La prédiction est fiable à 95%', 'Presque rien', 'L’erreur est d’au plus 5%'],
      a: 1,
      why: 'R² décrit l’ajustement dans vos données. Aucun animal de vos données n’approche, même de loin, un éléphant.',
      tries: [
        'Prédisez pour 50 g, puis pour 1 kg, et ainsi de suite. Où la droite déraille-t-elle ?',
        'Prenez le meilleur modèle, la droite à l’échelle log. Et si la vraie loi s’infléchit au-dessus de 100 g ? Vos données auraient-elles pu vous avertir ?',
        'Ajustez votre modèle à des animaux de 5 g au plus. Que vaut-il à 100 g ?'
      ],
      find: 'Dans le domaine des données, les deux modèles se débrouillent bien, et leur R² paraît excellent. Loin au-delà, la mauvaise forme mène à des réponses absurdes. La meilleure forme n’aide que tant que la loi elle-même se poursuit, et rien dans vos données ne peut vous dire si c’est le cas. Prédisez donc dans le domaine de vos données. S’il faut aller plus loin, dites-le, et traitez la réponse comme une supposition.'
    },
    '7.1': {
      tab: 'Axe tronqué',
      title: 'Comment donner à trois pour cent un air de triomphe',
      lead: 'Les plantes traitées donnent 103, les plantes témoins 100. Les deux nombres sont corrects, et ils le restent. Choisissez maintenant où l’axe commence.',
      params: { a: 'Témoin', b: 'Traitées', from: 'L’axe commence à' },
      acts: {  },
      reads: { real: 'Différence réelle', look: 'Barre des plantes traitées, par rapport à celle du témoin', lie: 'Différence sur le papier, par rapport à la vraie' },
      lab: { c: 'témoin', t: 'traitées', yours: 'Votre graphique : l’axe commence à {v}', zero: 'L’axe commence à 0', times: '{k} fois plus haute' },
      q: 'Vous faites commencer l’axe à 99. De combien la barre de 103 paraît-elle plus haute que celle de 100 ?',
      o: ['3% plus haute', 'Deux fois plus haute', 'Quatre fois plus haute'],
      a: 2,
      why: 'Au-dessus de 99, une barre a une hauteur de 1 et l’autre une hauteur de 4. L’œil compare ces hauteurs, et il ne lit pas d’abord l’axe.',
      tries: [
        'Déplacez le début de l’axe de 0 à 99. À partir de quel point diriez-vous que le graphique est trompeur ?',
        'Laissez gagner le témoin : 103 contre 100. L’astuce marche-t-elle dans les deux sens ?',
        'Ouvrez le code R. Pourquoi un graphique avec des points peut-il commencer à 95 ?'
      ],
      find: 'On lit une barre à sa longueur : une barre doit donc commencer à zéro. Si l’on coupe l’axe, chaque nombre reste correct et l’impression est fausse. Les points et les lignes se lisent à leur position, et là un axe plus court convient, pourvu qu’on le dise. Et demandez-vous si une différence de 3% mérite d’être montrée. Si oui, montrez-la avec son intervalle au lieu de la faire paraître grande.'
    },
    '7.2': {
      tab: 'Beaucoup de tests',
      title: 'La machine à tests multiples',
      lead: 'Chaque case est un test sur quelque chose qui n’existe pas : deux groupes de la même population. Les cases rouges ressortent pourtant comme significatives.',
      params: { m: 'Nombre de tests', a: 'Seuil de signification α' },
      acts: { again: 'Refaire les tests', many: 'Répéter 500 fois', clear: 'Recommencer' },
      reads: { now: 'Fausses alertes dans cette série', th: 'Probabilité d’au moins une', obs: 'Séries jusqu’ici avec au moins une', exp: 'Fausses alertes à attendre' },
      lab: { x: 'Nombre de tests', y: 'Probabilité d’au moins une fausse alerte', pic: 'Les valeurs p de tous les tests' },
      q: 'Vous faites 20 tests, et il ne se passe rien dans aucun d’eux. Quelle est la probabilité d’au moins un résultat significatif ?',
      o: ['5%', '36%', '64%'],
      a: 2,
      why: 'Chaque test a 95% de chances de rester muet. Que les vingt se taisent arrive avec une probabilité de 0,95 puissance 20, soit dans 36% des séries.',
      tries: [
        'Faites dix fois la série de 20 tests. Dans combien d’entre elles trouvez-vous quelque chose à publier ?',
        'Combien de tests faut-il pour être presque certain d’une fausse alerte ?',
        'Abaissez α à 0,001. Combien de tests pouvez-vous vous permettre maintenant ?'
      ],
      find: 'Un seuil de signification de 5% vaut pour un seul test. Dans une série, la probabilité d’au moins une fausse alerte augmente vite : 1 − 0,95 puissance le nombre de tests, soit 64% pour 20 tests. Personne n’a donc commis d’erreur si l’un de vos 20 caractères est significatif. C’est ce qu’il faut attendre s’il ne se passe rien du tout. L’expérience suivante montre deux façons de corriger cela.'
    },
    '7.3': {
      tab: 'Corrections',
      title: 'Dix mille gènes et une liste honnête',
      lead: 'Vous comparez 10 000 gènes entre échantillons témoins et tumoraux. Seuls quelques-uns changent vraiment (orange). Chaque point est un gène : plus il est sur le côté, plus le changement est grand, et plus il est haut, plus sa valeur p est petite.',
      params: { real: 'Gènes qui changent vraiment', d: 'Ampleur de leur changement', n: 'Échantillons par groupe', how: 'Méthode' },
      opts: { how: { raw: 'p < 0.05', bonf: 'Bonferroni', bh: 'Benjamini-Hochberg' } },
      acts: { again: 'Répéter l’étude' },
      reads: { found: 'Gènes sur votre liste', true: 'Dont vrais', false: 'Dont fausses alertes' },
      lab: {
        x: 'Différence (en écarts-types)',
        y: '−log10 de la valeur p',
        kreal: 'gène qui change vraiment',
        kfalse: 'fausse alerte sur votre liste',
        kcut: 'votre seuil',
        raw: 'p < 0.05',
        bonf: 'Bonferroni',
        bh: 'Benjamini-Hochberg',
        tp: 'Trouvés',
        fn: 'Manqués',
        fp: 'Fausses alertes',
        fdr: 'Part fausse de la liste',
        cap: 'Les trois méthodes sur les mêmes données'
      },
      q: 'Sans aucune correction, combien environ des 9 800 gènes qui ne changent pas finiront sur votre liste ?',
      o: ['Environ 5', 'Environ 50', 'Environ 490'],
      a: 2,
      why: 'Cinq pour cent de 9 800 font 490. C’est plus que les vrais, qui sont 200 au plus.',
      tries: [
        'Comparez les trois lignes du tableau. Quelle liste donneriez-vous à un collègue qui doit tester chaque gène au laboratoire ?',
        'Mettez le nombre de vrais gènes à 0. Quelles méthodes vous donnent encore une liste ?',
        'Prenez 4 échantillons par groupe. Quelle méthode souffre le plus ?',
        'Et avec 20 échantillons par groupe ?'
      ],
      find: 'Sans correction, la plus grande partie de la liste est fausse. Bonferroni divise le seuil par le nombre de tests : presque aucune fausse alerte ne passe, mais beaucoup de vrais gènes sont perdus aussi. Benjamini-Hochberg fait une autre promesse : en moyenne, au plus 5% environ de la liste est faux. La méthode trouve donc bien plus de vrais gènes, en échange de quelques faux. Pour une liste que vous allez tester plus avant, c’est en général le meilleur marché.'
    },
    '7.4': {
      tab: 'La pêche aux résultats',
      title: 'Cherchez, et vous trouverez quelque chose',
      lead: 'Un traitement ne fait rien du tout. Mais le premier test vous déçoit, et vous regardez un peu plus loin : un autre caractère, une espèce, une parcelle… Chaque pas paraît raisonnable.',
      params: { steps: 'Jusqu’où vous allez', n: 'Plantes par groupe' },
      acts: { again: 'Cultiver d’autres plantes', many: 'Répéter 500 fois' },
      reads: { tests: 'Tests effectués', low: 'p le plus bas jusqu’ici', sig: 'Résultats sous 0,05', many: 'Études où vous trouvez quelque chose' },
      lab: {
        x: 'Test',
        y: 'valeur p',
        y0: 'hauteur',
        y1: 'nombre de feuilles',
        y2: 'poids des graines',
        press: 'appuyez sur le bouton',
        name: {
          all: 'hauteur, toutes les plantes',
          var: '{a}, toutes les plantes',
          sp: '{b}, espèce {a} seulement',
          plot: '{b}, parcelle {a} seulement',
          mon: '{b}, mois {a} seulement',
          out: '{a}, sans les valeurs aberrantes'
        },
        paper: 'Votre article : « Le traitement a un effet significatif ({t}, {p}). » Personne ne saura rien des autres tests, à moins que vous ne le disiez.',
        nopaper: 'Encore rien sous 0,05. Votre meilleur résultat est {t}, avec {p}. On regarde un peu plus loin ?'
      },
      q: 'Le traitement ne fait rien. Vous essayez trois caractères, deux espèces, trois parcelles et trois mois. À quelle fréquence trouvez-vous quelque chose avec p < 0,05 ?',
      o: ['Dans 5% des études', 'Dans environ 20% des études', 'Dans bien plus de la moitié des études'],
      a: 2,
      why: 'Vous avez fait plus de vingt tests. Chacun a sa propre probabilité de fausse alerte, et vous ne vous arrêtez que quand l’un d’eux sonne.',
      tries: [
        'Franchissez les étapes une à une. À quelle étape trouvez-vous votre premier résultat significatif ?',
        'Répétez 500 fois à l’étape 0, puis à l’étape 5.',
        'Plus de plantes, cela doit aider. Vraiment ? Essayez 60 par groupe.'
      ],
      find: 'Les étapes sont : (1) deux caractères de plus, (2) chaque espèce, (3) chaque parcelle, (4) chaque mois, (5) sans les valeurs aberrantes. Aucune n’est une fraude, et chaque nombre est réel. Mais qui cherche jusqu’à ce que quelque chose apparaisse trouve presque toujours, et plus de plantes n’y changent rien. Ne rapporter que le gagnant s’appelle cherry-picking. Faire comme si on l’avait prédit s’appelle HARKing : formuler des hypothèses une fois les résultats connus (hypothesizing after the results are known). Explorer est permis, pourvu que vous disiez combien de tests vous avez faits et que vous testiez à nouveau la trouvaille sur de nouvelles données.'
    },
    '7.5': {
      tab: 'Pas d’effet ?',
      title: 'L’absence de preuve',
      lead: 'Un médicament abaisse la tension artérielle, et vous savez de combien, puisque vous le fixez vous-même. Une petite étude avec 4 patients par groupe ne trouve « pas d’effet significatif ». Que pouvez-vous en conclure ?',
      params: { d: 'Vrai effet (mm Hg)', n: 'Patients par groupe', need: 'Plus petit effet qui compte (mm Hg)' },
      acts: { again: 'Prendre d’autres patients', many: 'À quelle fréquence cette étude le trouverait-elle ?' },
      reads: { p: 'valeur p', diff: 'Effet estimé, avec intervalle à 95%', say: 'Ce que vous pouvez dire', pw: 'Études qui atteindraient p < 0,05' },
      lab: {
        y: 'Tension artérielle (mm Hg)',
        c: 'témoin',
        t: 'traitées',
        x: 'Baisse de la tension artérielle (mm Hg)',
        zero: 'pas d’effet',
        need: 'effets qui comptent',
        ki: 'estimation avec intervalle à 95%',
        kt: 'la vérité',
        press: 'appuyez sur le bouton',
        v1: 'un effet qui compte',
        v2: 'un effet, de taille incertaine',
        v3: 'un effet, mais trop petit pour compter',
        v4: 'on ne peut pas le dire',
        v5: 'pas d’effet qui compte'
      },
      q: 'Huit patients, p = 0,30. Que concluez-vous ?',
      o: ['Le médicament n’agit pas', 'Cette étude ne peut pas dire si le médicament agit', 'Le médicament agit, mais seulement un peu'],
      a: 1,
      why: 'Avec si peu de patients, même un effet considérable se noie en général dans le bruit. Regardez l’intervalle : il contient zéro, mais aussi des effets qui comptent.',
      tries: [
        'Prenez quelques fois d’autres patients. À quelle fréquence trouvez-vous l’effet ?',
        'Combien de patients par groupe faut-il pour le trouver presque toujours ?',
        'Mettez le vrai effet à 0. Combien de patients faut-il avant de pouvoir dire qu’il n’y a pas d’effet qui compte ?'
      ],
      find: 'Non significatif veut dire que vous n’avez pas détecté de différence. Cela parle de votre étude, pas du médicament. Regardez plutôt l’intervalle. S’il est large et atteint les effets qui comptent, la conclusion honnête est que vous ne savez pas. Seul un intervalle étroit, qui reste sous tout ce qui compte, permet de dire qu’il n’y a pas d’effet pertinent, et cela demande en général une grande étude.'
    },
    '8.1': {
      tab: 'Sept étapes',
      title: 'De la question à la phrase en sept étapes',
      lead: 'Trente vraies plantes : dix témoins, dix avec le traitement 1 et dix avec le traitement 2. On les a ensuite séchées et pesées. Vous décidez à chaque étape. (Les données sont fournies avec R, sous le nom PlantGrowth.)',
      params: {  },
      acts: { restart: 'Recommencer' },
      reads: { step: 'Étape', first: 'Juste du premier coup' },
      lab: {
        y: 'Poids sec (g)',
        n: 'Plantes par groupe',
        pw: 'Probabilité de trouver la différence (puissance)',
        d5: 'une différence de 0,5 g',
        d10: 'une différence de 1 g',
        mean: 'moyenne',
        median: 'médiane',
        res: 'Résidu (g)',
        q: 'Attendu sous une distribution normale',
        dx: 'Différence de poids sec (g), intervalle corrigé à 95%',
        good: 'Bien.',
        bad: 'Réfléchissez encore.',
        next: 'Étape suivante : {t}',
        name: { 1: 'Formuler', 2: 'Planifier', 3: 'Explorer', 4: 'Vérifier', 5: 'Test', 6: 'Interpréter', 7: 'Communiquer' },
        ask: {
          1: 'Vous partez d’une idée : « les traitements font quelque chose ». Quelle version pouvez-vous tester ?',
          2: 'Dix plantes par groupe, avec un écart-type d’environ 0,6 g. Que peut montrer ce plan ?',
          3: 'Les données sont là. Que faites-vous d’abord, et que voyez-vous ?',
          4: 'Avant de lire la moindre valeur p : les résidus permettent-ils une ANOVA ?',
          5: 'Trois groupes, une réponse mesurée, des résidus à peu près normaux. Quel test ?',
          6: 'L’ANOVA donne p = 0,016. Vous comparez maintenant les paires. Qu’avez-vous trouvé ?',
          7: 'Quelle phrase entre dans votre article ?'
        },
        say: {
          1: { 0: 'Les traitements sont bons pour les plantes', 1: 'Le poids sec moyen diffère entre les trois groupes', 2: 'Le traitement 2 va gagner' },
          2: { 0: 'Seulement de grandes différences, d’environ 1 g', 1: 'Toute différence qui existe', 2: 'Rien, 30 plantes sont toujours trop peu' },
          3: {
            0: 'Faire tous les tests, puis regarder ceux qui sont significatifs',
            1: 'Retirer les plantes qui ont l’air étranges',
            2: 'Les représenter : le traitement 2 semble le plus haut, le traitement 1 le plus bas, et les dispersions se ressemblent'
          },
          4: {
            0: 'Non, les points ne sont pas exactement sur la droite',
            1: 'Oui : pas de fortes différences de dispersion, et les points suivent assez bien la droite',
            2: 'Cela n’a pas d’importance avec dix plantes par groupe'
          },
          5: { 0: 'ANOVA, suivie de Tukey', 1: 'Trois tests t, un par paire', 2: 'Un test du khi-deux' },
          6: { 0: 'Tous les groupes diffèrent entre eux', 1: 'Les deux traitements agissent', 2: 'Les traitements 1 et 2 diffèrent, et aucun ne se distingue du témoin' },
          7: {
            0: 'Le traitement a eu un effet significatif sur la croissance des plantes (p < 0,05).',
            1: 'Les plantes du traitement 2 pesaient 0,87 g de plus que celles du traitement 1 (intervalle à 95% de 0,17 à 1,56 g). Aucun des deux traitements ne se distinguait du témoin.',
            2: 'Le traitement 1 n’a pas d’effet sur la croissance des plantes (p = 0,39).'
          }
        },
        back: {
          1: {
            0: 'Qu’est-ce que « bon » ? Cela ne se mesure pas : aucun résultat ne pourrait donc jamais vous donner tort.',
            1: 'Cela se mesure et peut se révéler faux. L’hypothèse nulle est que les trois moyennes sont égales.',
            2: 'Peut-être, mais pourquoi ? Sauf si vous aviez une raison avant l’expérience, c’est un pari sur le résultat.'
          },
          2: {
            0: 'Avec dix plantes par groupe, la plupart des études trouvent une différence de 1 g, et moins de la moitié une différence de 0,5 g. Mieux vaut le savoir avant de commencer. Et notez que chaque plante est ici un individu distinct.',
            1: 'Regardez la courbe orange. Avec dix plantes par groupe, une différence de 0,5 g reste cachée plus souvent qu’elle n’est trouvée.',
            2: 'Cela dépend de la taille de l’effet. Regardez la courbe bleue.'
          },
          3: {
            0: 'C’est la pêche aux résultats (expérience 7.4). Et vous ne remarqueriez pas que les données ne conviennent pas au test.',
            1: 'Seulement si vous pouvez montrer que quelque chose s’est mal passé. Avoir l’air étrange n’est pas une raison.',
            2: 'Regardez d’abord, et décrivez chaque groupe : centre, dispersion et forme. Ce que vous voyez est un soupçon, que le test doit confirmer.'
          },
          4: {
            0: 'Ils ne le sont jamais. La question est de savoir si l’écart est grave.',
            1: 'Le traitement 1 varie un peu plus que le traitement 2, mais sans excès. Si cela avait mal tourné, Kruskal-Wallis attendait.',
            2: 'C’est dans les petits échantillons que cela compte le plus, car le test s’y appuie le plus sur ses hypothèses.'
          },
          5: {
            0: 'L’ANOVA demande s’il y a une différence quelque part : F = 4,85, p = 0,016. Tukey vous dira où, avec une correction pour les trois comparaisons.',
            1: 'Trois tests sans correction augmentent la probabilité d’une fausse alerte (expérience 7.2).',
            2: 'C’est un test pour des effectifs dans des catégories. Ici, vous avez pesé des plantes.'
          },
          6: {
            0: 'Deux des trois intervalles contiennent zéro.',
            1: 'Regardez les deux comparaisons avec le témoin : les deux intervalles contiennent zéro.',
            2: 'Seul l’intervalle du traitement 2 moins le traitement 1 reste loin de zéro. Les deux comparaisons avec le témoin restent indécises, et ce n’est pas la même chose que « pas de différence ».'
          },
          7: {
            0: 'Quel traitement, dans quel sens, et de combien ? Cette phrase cache tout ce dont le lecteur a besoin.',
            1: 'La taille de la différence, son unité, son incertitude, et aussi ce que vous n’avez pas trouvé. À vous, biologiste, de dire si 0,87 g compte.',
            2: 'Vous ne l’avez pas montré. L’intervalle va de −1,06 à +0,32 g : un effet considérable reste donc possible (expérience 7.5).'
          }
        }
      },
      q: 'L’ANOVA de ces plantes donne p = 0,016. Le travail est-il fini ?',
      o: ['Oui, les traitements agissent', 'Non, vous ne savez pas encore quels groupes diffèrent, ni de combien', 'Non, p devrait être inférieur à 0,01'],
      a: 1,
      why: 'La valeur p d’une ANOVA ne fait qu’ouvrir la porte. Ce que vous voulez rapporter, c’est la taille des différences entre paires, avec leurs intervalles.',
      tries: [
        'Parcourez les sept étapes. Choisissez de temps en temps exprès une mauvaise réponse, et lisez le commentaire.',
        'Quelle étape sautez-vous d’habitude dans votre propre travail ?',
        'Écrivez votre propre version de la dernière phrase, pour une expérience que vous avez menée.'
      ],
      find: 'Le chemin est toujours le même : poser une question à laquelle on peut répondre non, planifier une étude capable d’y répondre, regarder les données, vérifier les hypothèses, tester, interpréter la taille de l’effet avec son incertitude, et tout rapporter honnêtement. Aucune de ces étapes n’est difficile. Les erreurs se glissent là où l’on en saute une.'
    },
    '8.2': {
      tab: 'Pertinent ?',
      title: 'Réel, mais en vaut-il la dépense ?',
      lead: 'Un nouvel engrais augmente le rendement du blé, mais il coûte plus cher. Avant l’essai, vous avez décidé quel rendement supplémentaire le rentabiliserait. Les résultats sont là. Que conseillez-vous ?',
      params: { d: 'Vrai rendement supplémentaire (t/ha)', n: 'Parcelles par engrais', need: 'Rendement supplémentaire nécessaire pour le rentabiliser (t/ha)' },
      acts: { again: 'Répéter l’essai' },
      reads: { p: 'valeur p', diff: 'Rendement supplémentaire estimé, avec intervalle à 95%', real: 'Y a-t-il une différence ?', big: 'Est-elle assez grande ?' },
      lab: {
        x: 'Rendement supplémentaire (t/ha)',
        zero: 'pas de différence',
        need: 'rentable',
        yes: 'oui',
        nope: 'non',
        cannot: 'on ne sait pas',
        small: 'Certainement trop petite',
        large: 'Peut-être assez grande',
        sig: 'Significatif',
        ns: 'Non significatif',
        cap: 'Deux questions, cinq réponses',
        v: { yes: 'Achetez-le', maybe: 'Il agit, peut-être assez', small: 'Il agit, mais ne l’achetez pas', no: 'Ne l’achetez pas', dark: 'Vous n’en savez pas assez' },
        w: {
          yes: 'Tout l’intervalle se trouve au-dessus du rendement qui rentabilise l’engrais.',
          maybe: 'Il y a une vraie différence, mais l’intervalle contient des valeurs intéressantes et des valeurs décevantes. Un essai plus grand trancherait.',
          small: 'La différence est significative, et même la borne supérieure de l’intervalle ne rentabilise pas l’engrais.',
          no: 'Vous ne voyez pas de différence nette, et l’intervalle exclut tout ce qui rentabiliserait l’engrais.',
          dark: 'L’intervalle contient zéro, mais aussi des valeurs rentables. Cet essai était trop petit pour trancher.'
        }
      },
      q: 'L’essai donne p < 0,001. L’agriculteur doit-il acheter l’engrais ?',
      o: ['Oui', 'Seulement si le rendement supplémentaire suffit à le rentabiliser', 'Non'],
      a: 1,
      why: 'La valeur p dit qu’il y a une différence. Savoir si elle vaut la dépense est une question de rendement et de prix, pas de statistique.',
      tries: [
        'Gardez le vrai rendement supplémentaire à 0,4 et passez de 4 à 2 000 parcelles. Quels conseils donnez-vous en chemin ?',
        'Essayez d’obtenir chacune des cinq réponses.',
        'Abaissez à 0,2 le rendement supplémentaire nécessaire. La biologie a-t-elle changé ? Et le conseil ?'
      ],
      find: 'Il y a deux questions : la différence est-elle réelle, et est-elle assez grande pour compter ? La valeur p ne répond qu’à la première. L’intervalle répond aux deux, si vous le placez à côté d’une limite choisie d’avance pour des raisons biologiques ou économiques. Cette limite ne sort pas de R. Elle doit venir de vous.'
    },
    '9.1': {
      tab: 'Dose-réponse',
      title: 'Ajuster la courbe à la main',
      lead: 'Vous exposez des cellules à des doses croissantes d’un médicament, de 0 à 10 unités, et comptez les survivantes. Déplacez les deux curseurs jusqu’à ce que la courbe passe par les données. Laissez ensuite l’ordinateur essayer.',
      params: { b0: 'Ordonnée à l’origine, β₀', b1: 'Pente, β₁', n: 'Cellules par dose' },
      acts: { fit: 'Montrer ou cacher le meilleur ajustement', again: 'Répéter l’expérience' },
      reads: {
        ld: 'DL50 de votre courbe',
        dev: 'Écart de votre courbe (déviance)',
        best: 'Plus petit écart possible',
        coef: 'Meilleur ajustement, β₀ et β₁',
        or: 'Rapport de cotes par unité de dose',
        ldb: 'DL50 du meilleur ajustement'
      },
      lab: {
        x: 'Dose (unités arbitraires)',
        y: 'Proportion en vie',
        you: 'votre courbe',
        fit: 'meilleur ajustement',
        pt: 'Dose {d} : {a} cellules sur {n} en vie',
        none: 'aucune, la courbe est plate',
        out: '{v}, hors des doses testées',
        hidden: 'encore caché',
        sep: 'pas d’ajustement stable avec ces données'
      },
      q: 'Quelle grandeur indique la dose qui tue la moitié des cellules ?',
      o: ['L’ordonnée à l’origine β₀', 'La pente β₁', 'Le rapport −β₀/β₁'],
      a: 2,
      why: 'À la DL50, la probabilité est d’un demi : la cote vaut donc 1 et la log-cote 0. Résoudre β₀ + β₁ × dose = 0 donne −β₀/β₁.',
      tries: [
        'Cherchez la courbe dont l’écart est le plus petit, et ne montrez qu’ensuite le meilleur ajustement.',
        'Mettez β₀ à 3 et β₁ à −0,6, les valeurs avec lesquelles ces données ont été simulées. Abaissez ensuite β₀ à 1. Dans quel sens la DL50 se déplace-t-elle ?',
        'Doublez β₀ et β₁. Que devient la DL50, et que devient la forme ?',
        'Prenez 5 cellules par dose et répétez l’expérience quelques fois. Comparez les mouvements du meilleur ajustement avec ceux obtenus pour 200 cellules par dose.'
      ],
      find: 'La régression logistique cherche la courbe en S dont l’écart est le plus petit, exactement comme vous l’avez fait à la main. La courbe ne peut jamais sortir de l’intervalle de 0 à 1, contrairement à une droite. La pente dit à quel point la survie chute brusquement : son exponentielle est le rapport de cotes, le facteur qui multiplie la cote de survie pour chaque unité de dose en plus. La DL50 découle des deux coefficients ensemble : −β₀/β₁.'
    },
    '9.2': {
      tab: 'Cotes',
      title: 'Trois échelles pour une seule chance',
      lead: 'Une probabilité, la cote et la log-cote disent la même chose sur trois échelles. Choisissez une probabilité, puis faites un pas sur l’échelle de la log-cote.',
      params: { p: 'Probabilité de départ', b: 'Pas en log-cote, β' },
      acts: {  },
      reads: { odds: 'Cote, avant et après', lo: 'Log-cote, avant et après', p: 'Probabilité, avant et après', or: 'Rapport de cotes, exp(β)', dp: 'Changement de probabilité' },
      lab: { p: 'probabilité', odds: 'cote', lo: 'log-cote', before: 'avant', after: 'après', off: 'hors échelle' },
      q: 'La log-cote augmente de 1. De combien la probabilité augmente-t-elle ?',
      o: ['Toujours d’autant', 'Cela dépend de votre point de départ', 'D’un facteur 2,7'],
      a: 1,
      why: 'Près d’un demi, le même pas fait une grande différence, et près de 0 ou de 1 presque aucune. Ce qui reste le même, c’est le rapport de cotes, exp(1) ou environ 2,7.',
      tries: [
        'Mettez la probabilité à 0,75. Pourquoi la cote vaut-elle exactement 3 ?',
        'Gardez le pas à 1 et partez de 0,5, puis de 0,95. Comparez le changement de probabilité, puis le rapport de cotes.',
        'Essayez de pousser la probabilité au-dessus de 1 avec le curseur.'
      ],
      find: 'Une probabilité est enfermée entre 0 et 1. Une cote part de 0 sans limite supérieure, et une log-cote va librement dans les deux sens, comme une droite. C’est pourquoi la régression logistique trace sa droite sur l’échelle de la log-cote. Le prix se paie à l’interprétation : un coefficient β multiplie la cote par exp(β), et le changement de probabilité dépend du point de départ. Un rapport de cotes de 2 ne veut pas dire « deux fois plus probable ».'
    },
    '9.3': {
      tab: 'Trois parties',
      title: 'Un modèle, trois costumes',
      lead: 'Tout modèle linéaire généralisé fait les trois mêmes choses : il calcule une droite, la courbe avec une fonction de lien, et ajoute le type de hasard qui convient aux données.',
      params: { fam: 'Que mesurez-vous ?', b0: 'Ordonnée à l’origine, β₀', b1: 'Pente, β₁', x: 'Valeur de la variable explicative, x' },
      acts: {  },
      opts: { fam: { normal: 'Une longueur', binomial: 'Oui ou non', poisson: 'Un comptage' } },
      reads: { model: 'Cela s’appelle', eta: '1. Prédicteur linéaire, β₀ + β₁x', mu: '2. Valeur attendue, après le lien', mean: '3. En mots' },
      models: { normal: 'régression linéaire', binomial: 'régression logistique', poisson: 'régression de Poisson' },
      words: {
        normal: 'les mesures se dispersent également autour de {m}',
        binomial: '{m}% des individus disent oui',
        poisson: 'les comptages varient autour de {m}, jamais sous zéro'
      },
      lab: {
        s1: '1. La droite',
        s2: '2. Le lien',
        s3: '3. Les données à attendre',
        x: 'x',
        eta: 'prédicteur linéaire',
        mu: 'valeur attendue',
        out: { normal: 'valeur mesurée', binomial: 'résultat', poisson: 'comptage' },
        no: 'non',
        yes: 'oui',
        identity: 'pas nécessaire',
        logit: 'lien logit',
        log: 'lien log'
      },
      q: 'Vous passez d’une longueur à un comptage. Laquelle des trois parties reste la même ?',
      o: ['La droite', 'Le lien', 'La distribution des données'],
      a: 0,
      why: 'Le prédicteur linéaire β₀ + β₁x est le même dans les trois modèles. Le lien et la distribution changent avec le type de données.',
      tries: [
        'Choisissez un comptage et amenez le prédicteur linéaire à 1,6. Quel comptage attendez-vous ? Choisissez ensuite oui ou non et amenez-le à 0,4. Quelle probabilité lui correspond ?',
        'Donnez au prédicteur linéaire une valeur négative, puis passez d’un type à l’autre. Lesquels admettent un résultat négatif ?',
        'Choisissez un comptage et augmentez x. Que devient la largeur du troisième graphique ?'
      ],
      find: 'Les régressions linéaire, logistique et de Poisson sont un seul modèle en trois costumes. La première partie est la droite que vous connaissez du module 6. Le lien garde la valeur attendue dans son domaine possible : entre 0 et 1 pour une probabilité, au-dessus de 0 pour un comptage. La dernière partie dit comment les données se dispersent autour de cette valeur attendue.'
    },
    '9.4': {
      tab: 'Comptages',
      title: 'Tant de fois plus',
      lead: 'Vous comptez les mutations par génome dans des cellules témoins et dans des cellules exposées à un mutagène. Les barres montrent les génomes, la ligne ce que le modèle ajusté attend.',
      params: { l0: 'Vraie moyenne, témoin', l1: 'Vraie moyenne, mutagène', n: 'Génomes par groupe', model: 'Modèle ajusté' },
      opts: { model: { poisson: 'Poisson', normal: 'Erreurs normales' } },
      acts: { again: 'Répéter l’expérience' },
      reads: {
        truth: 'Vrai rapport de taux',
        rr: 'Rapport de taux, estimé (intervalle à 95%)',
        diff: 'Différence, estimée (intervalle à 95%)',
        lo: 'Témoin, moyenne et variance',
        hi: 'Mutagène, moyenne et variance'
      },
      lab: {
        x: 'Mutations par génome',
        c: 'témoin',
        m: 'mutagène',
        fpois: 'attendu par le modèle de Poisson',
        fnor: 'attendu par un modèle linéaire à erreurs normales',
        pt: '{y} mutations : {k} génomes'
      },
      q: 'Les cellules témoins ont 3 mutations en moyenne, et le rapport de taux est de 2. Combien en attendez-vous après exposition au mutagène ?',
      o: ['5', '6', '9'],
      a: 1,
      why: 'Un rapport de taux multiplie : 2 × 3 = 6. Il dit « tant de fois plus », et non « tant de plus ».',
      tries: [
        'Passez aux erreurs normales. Quels nombres de mutations impossibles ce modèle attend-il dans le groupe témoin ?',
        'Comparez la moyenne et la variance dans les deux groupes. Quelle hypothèse de la régression linéaire est en danger ?',
        'Répétez l’expérience quelques fois avec 30 génomes par groupe, puis avec 10. De combien le rapport de taux estimé s’écarte-t-il du vrai ?',
        'Rendez les deux vraies moyennes égales. À quelle fréquence l’intervalle du rapport de taux contient-il 1 ?'
      ],
      find: 'Dans la régression de Poisson, les effets se multiplient. L’exponentielle du coefficient est un rapport de taux : le facteur par lequel change le comptage attendu. La dispersion augmente avec la moyenne, car la variance d’un comptage de Poisson est égale à sa moyenne. Un modèle linéaire suppose une même dispersion pour les deux groupes : il est donc trop large pour les petits comptages, trop étroit pour les grands, et il réserve de la place à des nombres négatifs de mutations.'
    },
    '9.5': {
      tab: 'Surdispersion',
      title: 'Quand les comptages varient trop',
      lead: 'Vous comptez des colonies dans un groupe témoin et un groupe traité. Les vrais comptages varient souvent plus que ne le permet un modèle de Poisson. Qu’est-ce que cela fait à votre conclusion ?',
      params: { th: 'θ (petit : beaucoup de variation en plus)', rr: 'Vrai rapport de taux', n: 'Boîtes par groupe' },
      acts: { again: 'Répéter l’étude', many: 'Mener 500 études' },
      reads: {
        pP: 'p, Poisson',
        pN: 'p, binomiale négative',
        disp: 'Déviance / ddl du modèle de Poisson',
        se: 'Erreurs standard, Poisson et binomiale négative',
        th: 'θ, estimé à partir des données',
        many: 'Sur 500 études, significatives à 0,05'
      },
      lab: {
        c: 'témoin',
        t: 'traitées',
        y: 'Colonies par boîte',
        x: 'Rapport de taux estimé, avec intervalle à 95%',
        p: 'Poisson',
        nb: 'binomiale négative',
        nodiff: 'pas de différence',
        pt: '{y} colonies',
        big: 'très grand : pas de variation en plus visible',
        notyet: 'appuyez sur le bouton pour le savoir',
        share: 'Poisson {a}%, binomiale négative {b}%'
      },
      q: 'Le traitement ne fait rien, mais les comptages varient bien plus que ne le permet Poisson. Que fait le modèle de Poisson ?',
      o: ['Il ne trouve rien', 'Il annonce souvent un effet significatif', 'Il refuse de s’ajuster'],
      a: 1,
      why: 'Le modèle de Poisson prend la variation en plus pour un signal. Ses intervalles sont trop étroits : il donne donc l’alerte bien plus souvent que les 5% promis.',
      tries: [
        'Comparez les deux erreurs standard pour θ = 2, puis pour θ = 20. Que devient la déviance divisée par ses degrés de liberté ?',
        'Mettez le rapport de taux à 1 et menez 500 études avec θ = 1, puis avec θ = 100. Quand pouvez-vous vous fier au modèle de Poisson ?',
        'Revenez à θ = 2 et à un rapport de taux de 1,5. Combien de boîtes faut-il au modèle binomial négatif pour trouver l’effet dans la plupart des études ?'
      ],
      find: 'Le modèle de Poisson suppose que la variance est égale à la moyenne. Cela se vérifie à peu de frais : la déviance résiduelle divisée par ses degrés de liberté devrait être proche de 1, et une valeur bien plus grande est un avertissement. Le modèle binomial négatif ajoute un paramètre, θ, et la variance devient λ + λ²/θ (λ étant la moyenne). Quand θ est petit, le modèle de Poisson donne des erreurs standard bien trop petites et trouve des effets qui n’existent pas. Quand θ est grand, le terme en plus s’efface et les deux modèles s’accordent. Avec peu de boîtes, le modèle binomial négatif dépasse lui aussi un peu les 5%, puisque θ doit lui-même être estimé à partir des données.'
    },
    '10.1': {
      tab: 'Lots',
      title: 'La signature qui était un calendrier',
      lead: 'Vingt-quatre échantillons, dont douze traités, passent au séquenceur en deux séries. La seconde série lit autrement que la première, comme le font les machines. Décidez quels échantillons vont dans quelle série, ou touchez un tube pour le déplacer.',
      params: { lay: 'Répartition', eff: 'Vrai effet du traitement', bat: 'Différence entre les séries' },
      opts: { lay: { week: 'Dans l’ordre d’arrivée', random: 'Au sort', block: 'La moitié de chaque groupe par série' } },
      acts: { again: 'Prendre d’autres échantillons' },
      reads: { true: 'Vrai effet', one: 'Estimation, série ignorée', two: 'Estimation, série dans le modèle', say: 'Cette répartition' },
      lab: {
        run: 'Série {n}',
        at: 'Échantillon traité {n}, déplacer vers l’autre série',
        ac: 'Échantillon témoin {n}, déplacer vers l’autre série',
        hint: 'Touchez un tube pour le déplacer vers l’autre série.',
        y: 'Expression',
        c: 'témoin',
        t: 'traitées',
        stuck: 'impossible à calculer',
        v: { stuck: 'ne peut pas être sauvée', single: 'n’utilise qu’une série', even: 'est équilibrée', uneven: 'est inégale, mais peut être corrigée' }
      },
      q: 'Tous les échantillons traités étaient dans la série 1 et tous les témoins dans la série 2. Comment corriger après coup l’effet de la série ?',
      o: ['Mettre la série dans le modèle', 'C’est impossible', 'Soustraire la moyenne de chaque série'],
      a: 1,
      why: 'Traités et « série 1 » désignent les mêmes échantillons. Toute différence peut venir de l’un ou de l’autre, et rien dans les données ne permet de les distinguer.',
      tries: [
        'Commencez par l’ordre d’arrivée et comparez l’estimation avec la vérité. Inversez ensuite la différence entre les séries.',
        'Déplacez un seul tube traité vers l’autre série. Qu’est-ce qui devient possible ?',
        'Choisissez la moitié de chaque groupe par série. L’ampleur de la différence entre les séries compte-t-elle encore ?',
        'Laissez le sort décider quelques fois. La répartition est-elle toujours équilibrée ?'
      ],
      find: 'Si la série et le traitement coïncident, aucune analyse ne peut les séparer, et l’étude est perdue, quel que soit le nombre de gènes mesurés. Si les deux groupes figurent dans les deux séries, la différence entre les séries devient une simple gêne, que l’on peut mettre dans le modèle. Le tirage au sort y veille en général, et les blocs (la moitié de chaque groupe dans chaque série) le garantissent. Les deux ne coûtent qu’un peu de réflexion avant de commencer.'
    },
    '10.2': {
      tab: 'Le vrai n',
      title: 'Vingt-quatre puits, combien de souris ?',
      lead: 'Vous avez de quoi payer 24 puits. Prenez-vous 24 souris avec un puits chacune, ou 3 souris avec 8 puits chacune ? Chaque nuage du graphique de gauche est une souris.',
      params: { wells: 'Puits par souris', sa: 'Écart-type entre souris', sw: 'Écart-type entre puits d’une souris' },
      acts: { again: 'Répéter la mesure' },
      reads: { a: 'Nombre de souris', real: 'Vraie erreur standard de la moyenne', claim: 'Erreur standard si l’on compte les puits', k: 'En réalité, vous êtes' },
      lab: {
        x: 'Souris',
        y: 'Valeur mesurée',
        wx: 'Puits par souris',
        se: 'Erreur standard de la moyenne',
        kreal: 'la vérité',
        kclaim: 'ce que vous croyez si chaque puits compte',
        times: '{k} fois plus incertain'
      },
      q: 'Vous mesurez toujours 24 puits. Quel plan donne la moyenne la plus précise ?',
      o: ['1 souris, 24 puits', '3 souris, 8 puits chacune', '24 souris, 1 puits chacune'],
      a: 2,
      why: 'Les souris diffèrent entre elles, et seules plus de souris peuvent compenser cela. Plus de puits par souris n’atténuent que le bruit de la mesure.',
      tries: [
        'Passez de 1 à 24 puits par souris et suivez les deux lignes du graphique de droite.',
        'Mettez la variation entre souris à 0. Les deux types de réplicats diffèrent-ils encore ?',
        'Rendez les puits très bruités (4) et les souris presque égales (0,5). Quand les réplicats techniques sont-ils rentables ?'
      ],
      find: 'Les puits sont des réplicats techniques : ils vous en apprennent plus sur la même souris. Les souris sont des réplicats biologiques, et votre conclusion porte sur les souris. Si vous comptez les puits, vous obtenez une petite erreur standard que vous n’avez pas méritée. Les réplicats techniques sont utiles quand la mesure elle-même est bruitée, mais faites-en la moyenne par souris avant toute autre chose. (En pratique, une souris coûte plus qu’un puits : le meilleur plan est donc souvent un compromis.)'
    },
    '10.3': {
      tab: 'Blocs',
      title: 'Vendredi n’est pas lundi',
      lead: 'Vous pouvez traiter huit boîtes par jour : vos 24 boîtes prennent donc trois jours. Et il n’y a pas deux jours pareils. Comment tenir les jours hors de votre résultat ?',
      params: { lay: 'Répartition', inc: 'Jour dans le modèle', day: 'Différence entre les jours', eff: 'Vrai effet du traitement' },
      opts: { lay: { block: 'Quatre de chaque par jour', random: 'Au sort sur tous les jours' }, inc: { no: 'Non', yes: 'Oui' } },
      acts: { again: 'Répéter l’expérience' },
      reads: { one: 'Effet, jour ignoré', two: 'Effet, jour dans le modèle', s: 'Écart-type résiduel, sans / avec jour', n: 'Boîtes traitées par jour' },
      lab: {
        y: 'Valeur mesurée',
        yadj: 'Valeur mesurée, corrigée pour le jour',
        d: 'jour {n}',
        c: 'témoin',
        t: 'traitées',
        bx: 'Effet du traitement, avec intervalle à 95%',
        without: 'jour ignoré',
        with: 'jour dans le modèle'
      },
      q: 'Chaque jour, vous traitez quatre boîtes et gardez quatre témoins. Vous oubliez de mettre le jour dans le modèle. Que se passe-t-il ?',
      o: ['L’estimation est très fausse', 'L’estimation est bonne, mais l’intervalle est bien trop large', 'Rien'],
      a: 1,
      why: 'Les deux groupes partagent les bons et les mauvais jours : leur différence reste donc juste. Mais la variation entre les jours compte encore comme du bruit.',
      tries: [
        'Avec quatre de chaque par jour, activez et désactivez le jour dans le modèle. Que devient l’estimation, et que devient l’intervalle ?',
        'Répartissez maintenant toutes les boîtes au sort. Comment les boîtes traitées se répartissent-elles sur les jours ?',
        'Mettez la différence entre les jours à 0. Est-ce nuisible d’avoir le jour dans le modèle ?'
      ],
      find: 'Un bloc est un groupe d’unités qui se ressemblent : un jour, une boîte, un plateau. Si chaque traitement figure dans chaque bloc, on compare ce qui est comparable, et le modèle peut retirer du bruit la différence entre les blocs. On trouve alors des effets qui se noieraient autrement. La règle : mettez en blocs ce que vous connaissez, et laissez le reste au sort.'
    },
    '10.4': {
      tab: 'Interaction',
      title: 'Ça dépend',
      lead: 'Un médicament abaisse l’expression d’un gène dans les cellules normales. Fait-il de même dans les cellules mutées ? Vous testez les quatre combinaisons de génotype et de médicament.',
      params: {
        ge: 'Effet de la mutation',
        dr: 'Effet du médicament dans les cellules normales',
        ix: 'Interaction : effet en plus du médicament chez les mutantes',
        sd: 'Écart-type',
        n: 'Cultures par combinaison'
      },
      acts: { again: 'Répéter l’expérience' },
      reads: { e0: 'Effet du médicament, cellules normales', e1: 'Effet du médicament, cellules mutantes', avg: 'Effet moyen du médicament', ix: 'Interaction' },
      lab: { y: 'Expression', b0: 'sans médicament', b1: 'avec médicament', a0: 'cellules normales', a1: 'cellules mutantes' },
      q: 'Les deux lignes du graphique sont parallèles. Qu’est-ce que cela signifie ?',
      o: ['Le médicament n’a pas d’effet', 'Le médicament a le même effet dans les deux génotypes', 'Les génotypes ne diffèrent pas'],
      a: 1,
      why: 'Des lignes parallèles montent ou descendent d’autant. L’effet du médicament ne dépend pas du génotype : il n’y a donc pas d’interaction.',
      tries: [
        'Mettez l’interaction à 0. Que font les lignes, et que fait sa valeur p ?',
        'Mettez l’effet du médicament à −3 et l’interaction à 5. Que devient l’effet moyen du médicament, et à qui ce nombre servirait-il ?',
        'Réduisez le nombre de cultures à 3. Pouvez-vous encore vous fier à l’image ?'
      ],
      find: 'Des lignes non parallèles montrent une interaction : l’effet d’un facteur dépend de l’autre. L’effet moyen est alors un mauvais résumé, comme dans la situation de départ, où le médicament abaisse l’expression dans les cellules normales et ne fait rien chez la mutante. Rapportez donc d’abord l’interaction. Vous ne la voyez que parce que vous avez testé toutes les combinaisons. En ne testant que des cellules normales, vous auriez manqué l’histoire. Le module 13 va plus loin.'
    },
    '11.1': {
      tab: 'Meilleure vue',
      title: 'Tourner jusqu’à ce qu’il soit le plus long',
      lead: 'Deux mesures par échantillon donnent un nuage. Tournez l’axe bleu : chaque point y projette son ombre. Dans quelle direction les ombres se dispersent-elles le plus ?',
      params: { deg: 'Direction de l’axe (degrés)', r: 'Corrélation entre les deux mesures' },
      acts: { pc: 'Montrer ou cacher les composantes principales', again: 'Prendre d’autres échantillons' },
      reads: { now: 'Variance le long de votre axe', share: 'Part du total', rest: 'Ce qui reste, à angle droit', best: 'Première composante principale' },
      lab: {
        pic: 'Un nuage de points avec un axe qui tourne',
        deg: 'Direction (degrés)',
        var: 'Variance le long de l’axe',
        kd: 'échantillon',
        kp: 'son ombre sur l’axe',
        hid: 'caché'
      },
      q: 'Les deux mesures sont fortement corrélées. Quelle part de la variation un seul axe peut-il montrer ?',
      o: ['Exactement la moitié', 'La plus grande partie', 'Rien'],
      a: 1,
      why: 'Si les deux vont de pair, le nuage est long et étroit. Un axe dans sa longueur capte presque tout.',
      tries: [
        'Tournez l’axe jusqu’à ce que la variance soit la plus grande possible, puis montrez les composantes principales.',
        'Lisez la variance le long de la meilleure direction et à angle droit. Quelle est leur somme, et change-t-elle jamais ?',
        'Mettez la corrélation à 0. Une direction est-elle encore bien meilleure que les autres ?'
      ],
      find: 'La première composante principale est la direction dans laquelle les données se dispersent le plus. La deuxième lui est perpendiculaire et prend ce qui reste. Tourner les axes ne fait rien perdre, puisque la variance totale reste la même. On ne perd quelque chose qu’en laissant tomber les composantes qui apportent peu, et c’est une bonne affaire quand les mesures sont corrélées. Cela marche de même avec 4 ou 20 000 dimensions, sauf qu’on ne peut plus le dessiner.'
    },
    '11.2': {
      tab: 'Scores',
      title: 'Personne ne lui a parlé des espèces',
      lead: 'Quatre mesures sur chacun des 150 iris, ou 500 gènes dans 40 échantillons. L’ACP les comprime en une seule image plate, sans savoir quelle fleur ou quel patient est lequel.',
      params: { data: 'Données', lab: 'Montrer les groupes', sh: 'Gènes : décalage dans les tumeurs', k: 'Gènes : combien diffèrent' },
      opts: { data: { iris: 'Iris', genes: 'Gènes (simulés)' }, lab: { no: 'Non', yes: 'Oui' } },
      acts: { again: 'Simuler d’autres gènes' },
      reads: {
        p1: 'Variation dans PC1',
        p2: 'Variation dans PC1 et PC2 ensemble',
        n95: 'Composantes nécessaires pour 95%',
        top: 'Dix premiers gènes de PC1 : ceux qui diffèrent vraiment'
      },
      lab: {
        pic: 'Scores des échantillons',
        scree: 'Part de la variation',
        load: 'Poids des variables',
        gene: 'Gène',
        gload: 'Poids dans PC1 (valeur absolue)',
        h: 'sain',
        t: 'tumeur',
        kg: 'gène qui diffère vraiment'
      },
      q: 'Pour les gènes, PC1 et PC2 ne montrent qu’environ 15% de la variation. L’image est-elle inutile ?',
      o: ['Oui, il manque 85%', 'Non, les groupes peuvent quand même ressortir nettement', 'Seulement si PC1 est sous 10%'],
      a: 1,
      why: 'La plus grande part de la variation est un bruit propre à chaque gène. Ce que beaucoup de gènes partagent se retrouve dans la première composante.',
      tries: [
        'Regardez les iris sans les groupes. Combien de groupes verriez-vous ? Montrez-les ensuite.',
        'Prenez les gènes et réduisez le décalage pas à pas. Quand les groupes se confondent-ils ?',
        'Quels gènes pèsent le plus dans PC1 ? Et si 5 gènes seulement diffèrent ?',
        'Comparez les diagrammes en barres des deux jeux de données. Où est le coude ?'
      ],
      find: 'Les scores sont les positions de vos échantillons dans la nouvelle image : des échantillons proches se ressemblent. Les poids (loadings) disent quelles mesures forment une composante. Le diagramme en barres (l’éboulis des valeurs propres) montre ce qu’apporte chaque composante. L’ACP a trouvé les groupes sans qu’on les lui indique, et c’est donc une bonne façon d’explorer vos données. Mais ce n’est pas un test, et un écart que vous voyez est une hypothèse pour la prochaine expérience.'
    },
    '11.3': {
      tab: 'Mise à l’échelle',
      title: 'Celui qui crie le plus fort',
      lead: 'Les mêmes iris, mais vous choisissez l’unité d’une mesure : la longueur du pétale. Les fleurs ne changent pas d’un cheveu.',
      params: { unit: 'Unité de la longueur du pétale (les autres restent en cm)', sc: 'Mettre d’abord chaque variable à l’échelle' },
      opts: { unit: { m: 'm', cm: 'cm', mm: 'mm', um: 'µm' }, sc: { no: 'Non', yes: 'Oui' } },
      acts: {  },
      reads: { sd: 'Écarts-types des quatre variables', p1: 'Variation dans PC1', w: 'Part de PC1 due à la longueur du pétale' },
      lab: { pic: 'Scores des fleurs', load: 'Poids dans PC1 (valeur absolue)' },
      q: 'Vous exprimez la longueur du pétale en micromètres au lieu de centimètres, sans mise à l’échelle. Que devient PC1 ?',
      o: ['La même qu’avant', 'Presque uniquement la longueur du pétale', 'Presque uniquement les trois autres'],
      a: 1,
      why: 'Les nombres deviennent 10 000 fois plus grands, et leur écart-type aussi. L’ACP cherche la variance, et c’est là qu’elle la trouve.',
      tries: [
        'Parcourez les quatre unités sans mise à l’échelle. Dans quelle unité la longueur du pétale disparaît-elle ?',
        'En micromètres, PC1 montre 100% de la variation. Est-ce une bonne nouvelle ?',
        'Activez maintenant la mise à l’échelle et parcourez à nouveau les unités.'
      ],
      find: 'L’ACP suit la variance, et la variance dépend de l’unité. Sans mise à l’échelle, la variable aux plus grands nombres l’emporte, intéressante ou non. La mise à l’échelle divise chaque variable par son propre écart-type : toutes partent ainsi à égalité et l’unité ne compte plus. Ne l’omettez que si toutes les variables ont la même unité et que vous voulez que celles qui varient plus comptent plus.'
    },
    '11.4': {
      tab: 'Lot ou biologie',
      title: 'Qui crie ?',
      lead: 'Quarante échantillons, sains et tumoraux, sont passés dans deux séries de séquençage. L’image montre deux groupes bien nets. Mais des groupes de quoi ?',
      params: { bat: 'Décalage entre les séries (61 gènes)', bio: 'Décalage entre sain et tumeur (50 gènes)', col: 'Colorer selon', lay: 'Répartition' },
      opts: { col: { group: 'Tissu', batch: 'Série' }, lay: { cross: 'Les deux tissus dans les deux séries', same: 'Chaque tissu dans sa propre série' } },
      acts: { again: 'Prendre d’autres échantillons' },
      reads: { g1: 'PC1 / PC2 expliquées par le tissu (R²)', b1: 'PC1 / PC2 expliquées par la série (R²)', say: 'PC1 suit' },
      lab: {
        pic: 'Scores des échantillons',
        h: 'sain',
        t: 'tumeur',
        r1: 'série 1',
        r2: 'série 2',
        batch: 'la série',
        bio: 'le tissu',
        none: 'aucun des deux clairement',
        same: 'les deux, sans qu’on puisse dire lequel'
      },
      q: 'Les échantillons forment deux groupes nets le long de PC1. Que faites-vous d’abord ?',
      o: ['Écrire l’article', 'Colorer les points selon la série, le jour et la plaque', 'Tester tous les gènes'],
      a: 1,
      why: 'PC1 montre la plus grande source de variation, quelle qu’elle soit. Avant de parler de biologie, écartez le calendrier.',
      tries: [
        'Regardez l’image colorée selon le tissu. Colorez-la ensuite selon la série.',
        'Où le tissu apparaît-il dans l’image ?',
        'Supprimez le décalage entre les séries. Que suit PC1 maintenant ?',
        'Donnez à chaque tissu sa propre série. Une couleur peut-elle encore vous aider ?'
      ],
      find: 'L’ACP trouve le signal le plus fort et ne sait pas d’où il vient. Ici c’est la série, et la biologie ne vient qu’en second. Colorer l’image selon tout ce que vous savez des échantillons est un contrôle peu coûteux, et l’un des meilleurs usages de l’ACP. Si les deux tissus sont passés dans les deux séries, on peut encore corriger l’effet de la série. Si chaque tissu avait sa propre série, les deux ne font qu’un, et aucune image ni aucun modèle ne peut les séparer (expérience 10.1).'
    },
    '12.1': {
      tab: 'Graines',
      title: 'Le hasard, mais chaque fois le même',
      lead: 'Vous simulez le poids de 24 souris et testez la différence. Puis un collègue exécute votre script. Obtiendra-t-il la même valeur p ? Appuyez deux fois sur le bouton.',
      params: { set: 'set.seed() en tête', seed: 'Graine', extra: 'Une étape aléatoire de plus avant la simulation' },
      opts: { set: { no: 'Non', yes: 'Oui' }, extra: { no: 'Non', yes: 'Oui' } },
      acts: { go: 'Exécuter le script', clear: 'Vider le tableau' },
      reads: { n: 'Exécutions dans le tableau', same: 'Deux dernières identiques' },
      lab: {
        start: 'Rien n’a encore été exécuté.',
        run: 'Série',
        seed: 'Graine',
        first: 'Trois premiers poids',
        diff: 'Différence',
        now: 'dernière',
        ago: '{n} avant',
        none: 'aucune',
        cap: 'Vos exécutions, la dernière en haut',
        key: 'En gras : les exécutions au résultat exactement identique. Un astérisque signale l’étape aléatoire en plus.',
        yes: 'oui',
        no: 'non'
      },
      q: 'Deux personnes exécutent le même script avec la même graine. Qu’obtiennent-elles ?',
      o: ['Des nombres semblables', 'Exactement les mêmes nombres', 'Des nombres différents, puisque c’est aléatoire'],
      a: 1,
      why: 'L’ordinateur calcule ses nombres aléatoires à partir de la graine. Le même départ donne la même suite, jusqu’à la dernière décimale.',
      tries: [
        'Exécutez le script trois fois sans graine, puis trois fois avec.',
        'Prenez une autre graine. Votre résultat est-il juste pour une graine et faux pour une autre ?',
        'Gardez la graine et ajoutez l’étape aléatoire. Pourquoi une graine seule ne suffit-elle pas ?'
      ],
      find: 'Une graine fixe la suite des nombres aléatoires, si bien que quiconque exécute le script obtient vos nombres. Cela vaut tant que le script et les versions des logiciels restent les mêmes : une étape aléatoire de plus décale tout ce qui suit. Gardez donc tout le script sous gestion de versions et notez les versions (sessionInfo() dans R, ou le paquet renv). Et un avertissement : n’essayez pas des graines jusqu’à ce que la valeur p vous plaise. Ce serait à nouveau de la pêche aux résultats.'
    },
    '12.2': {
      tab: 'Noms de gènes',
      title: 'Le gène devenu une date',
      lead: 'Vous tapez des noms de gènes dans un tableur, et le programme veut se rendre utile. Regardez ce qui reste dans les cellules.',
      params: { how: 'Format de la colonne', new: 'Noms de gènes' },
      opts: { how: { general: 'Standard (comme d’habitude)', late: 'Texte, choisi après', text: 'Texte, choisi avant' }, new: { old: 'Anciens noms', new: 'Nouveaux noms' } },
      acts: { clear: 'Retirer mes propres noms' },
      reads: { bad: 'Noms abîmés' },
      lab: {
        typed: 'Vous avez tapé',
        cell: 'La cellule contient',
        what: 'Ce qui s’est passé',
        ok: 'rien',
        date: 'lu comme une date',
        num: 'lu comme un nombre',
        cap: 'Une colonne d’un tableur',
        own: 'Essayez un nom à vous, et appuyez sur Entrée :'
      },
      q: 'SEPT2 est devenu 2-Sep. Vous passez maintenant la colonne au format texte. Que voyez-vous ?',
      o: ['SEPT2', '2-Sep', 'Un nombre comme 46267'],
      a: 2,
      why: 'La cellule ne contient plus le texte que vous avez tapé. Elle contient une date, et un tableur enregistre une date comme un nombre de jours.',
      tries: [
        'Passez au format texte après coup. Pouvez-vous encore retrouver de quel gène il s’agissait ?',
        'Tapez quelques codes de votre propre travail : échantillons, souches, parcelles.',
        'Passez aux nouveaux noms de gènes. Qui a dû changer de comportement, le programme ou les biologistes ?'
      ],
      find: 'Avec ses réglages habituels, un tableur remplace ce que vous avez tapé par ce qu’il croit que vous vouliez dire, et il ne vous le dit pas. Personne ne peut rétablir l’original après coup. On a trouvé de telles erreurs dans une part considérable des listes de gènes publiées avec des articles, et en 2020 plusieurs gènes ont même changé de nom à cause d’elles. (Les versions récentes de certains programmes permettent de désactiver cela.) Choisissez le format avant toute saisie, ou mieux : laissez un script lire le fichier original, pour que chaque changement soit écrit et vérifiable.'
    },
    '12.3': {
      tab: 'Données bien rangées',
      title: 'Rangez d’abord votre tableau',
      lead: 'Quatre plantes sur deux types de sol, mesurées trois jours. Celui qui a tapé ce tableau le comprend parfaitement. R, non. Effectuez les quatre réparations, dans l’ordre que vous voulez.',
      params: {  },
      acts: { reset: 'Remettre le désordre' },
      reads: { rows: 'Lignes × colonnes', obs: 'Mesures par ligne', plot: 'Peut-on en faire un graphique ?' },
      lab: {
        cap: 'Le tableau dans son état actuel',
        dead: 'morte ?',
        day: 'Jour',
        height: 'Hauteur (cm)',
        chalk: 'calcaire',
        sand: 'sable',
        one: 'une',
        three: 'trois',
        can: 'oui, en une ligne de code',
        cannot: 'pas encore',
        todo: 'Encore à réparer : {n}. Le graphique apparaît quand le tableau est bien rangé.',
        fix: {
          fill: 'Remplir les cellules vides : chaque ligne dit quel sol',
          miss: 'Noter ce qui manque comme NA, pas comme une remarque',
          unit: 'Une seule unité, inscrite dans le nom de la colonne',
          long: 'Une ligne par mesure, avec le jour comme variable'
        }
      },
      q: 'Les hauteurs se trouvent dans trois colonnes : jour 7, jour 14 et jour 21. Où est le problème ?',
      o: ['Nulle part, cela gagne de la place', 'Le jour est une variable, mais il est caché dans les noms des colonnes', 'Il devrait y avoir plus de jours'],
      a: 1,
      why: 'Vous voulez mettre le jour sur l’axe d’un graphique ou dans un modèle, et pour cela il lui faut sa propre colonne.',
      tries: [
        'Effectuez les réparations une à une. Laquelle change la forme du tableau ?',
        'Une plante a été mesurée en millimètres. L’auriez-vous remarqué dans un tableau de 4 000 lignes ?',
        'Quelle information perdez-vous quand « morte ? » devient NA, et où la noteriez-vous ?'
      ],
      find: 'Dans un tableau bien rangé, chaque variable a une colonne, chaque observation une ligne et chaque cellule une valeur. Un tel tableau entre directement dans un graphique ou un modèle. Tout ce qu’un être humain comprend d’un coup d’œil (une cellule vide qui veut dire « comme ci-dessus », une unité parmi les nombres, une remarque) est une énigme pour un ordinateur. Récoltez vos données sous cette forme dès le début, et ajoutez une petite liste qui explique chaque colonne : son nom, son sens et son unité.'
    },
    '13.1': {
      tab: 'L’interaction d’abord',
      title: 'Lisez d’abord la dernière ligne',
      lead: 'Des plantes poussent avec peu ou beaucoup d’eau, sur un sol pauvre ou riche. Déplacez les quatre moyennes et observez le tableau. Quelle ligne lisez-vous d’abord ?',
      params: { sd: 'Écart-type dans un groupe', n: 'Plantes par combinaison' },
      acts: { flip: 'Aide ici, nuit là', one: 'Seulement les deux ensemble', par: 'Pas d’interaction' },
      reads: { e0: 'Effet du sol riche, peu d’eau', e1: 'Effet du sol riche, beaucoup d’eau', avg: 'Effet moyen du sol riche', ix: 'Différence entre les deux effets' },
      lab: {
        y: 'Biomasse (g)',
        n0: 'sol pauvre',
        n1: 'sol riche',
        w0: 'peu d’eau',
        w1: 'beaucoup d’eau',
        src: 'Source',
        ix: 'Eau × sol',
        w: 'Eau',
        n: 'Sol',
        cap: 'ANOVA à deux facteurs des plantes du graphique (en gras : p sous 0,05)'
      },
      q: 'Le sol riche augmente la biomasse de 4 g avec peu d’eau, et la réduit de 4 g avec beaucoup d’eau. Que dit l’effet principal du sol ?',
      o: ['Un effet fort', 'Pas d’effet', 'On ne peut pas le calculer'],
      a: 1,
      why: 'L’effet principal est la moyenne de +4 et de −4, donc 0. Le tableau est juste, et pourtant la conclusion « le sol ne compte pas » est absurde.',
      tries: [
        'Appuyez sur « Aide ici, nuit là ». Quelles lignes du tableau sont significatives ?',
        'Déplacez les points jusqu’à ce que les deux lignes soient parallèles. Que devient l’interaction ?',
        'Cherchez une situation où une seule des quatre combinaisons se distingue. Quels effets principaux apparaissent, et sont-ils vrais ?'
      ],
      find: 'Une ANOVA à deux facteurs teste trois choses : deux effets principaux et l’interaction. Un effet principal est une moyenne sur les niveaux de l’autre facteur, et une telle moyenne n’a de sens que si les effets se ressemblent. Lisez donc d’abord l’interaction. Si elle est là, décrivez l’effet d’un facteur pour chaque niveau de l’autre, et présentez les effets principaux pour ce qu’ils sont : des moyennes sur des conditions qui se comportent différemment.'
    },
    '13.2': {
      tab: 'Types I, II, III',
      title: 'Trois réponses à une question',
      lead: 'Quelques plantes sont mortes avant la récolte : les quatre groupes n’ont donc plus la même taille. Et soudain, la valeur p dépend du facteur que vous tapez en premier.',
      params: { sizes: 'Plantes par combinaison', ew: 'Vrai effet de l’eau', en: 'Vrai effet du sol riche', ix: 'Vraie interaction' },
      opts: { sizes: { equal: '6, 6, 6, 6', book: '4, 4, 6, 8', skew: '2, 9, 9, 2' } },
      acts: { again: 'Répéter l’expérience' },
      reads: { n: 'Plantes par combinaison', w: 'p pour l’eau, tous types confondus', nu: 'p pour le sol, tous types confondus', ix: 'p pour l’interaction' },
      lab: {
        y: 'Biomasse (g)',
        n0: 'pauvre',
        n1: 'riche',
        w0: 'sec',
        w1: 'humide',
        type: 'Sommes des carrés',
        w: 'p pour l’eau',
        n: 'p pour le sol',
        t1: 'Type I, eau d’abord',
        t1r: 'Type I, sol d’abord',
        t2: 'Type II',
        t3: 'Type III (somme nulle)',
        cap: 'Les mêmes données, quatre tableaux (en gras : p sous 0,05)'
      },
      q: 'Quand tous les types de sommes des carrés donnent-ils la même réponse ?',
      o: ['Quand les groupes ont la même taille', 'Quand il y a beaucoup de plantes', 'Jamais'],
      a: 0,
      why: 'Avec des groupes égaux, les deux facteurs sont indépendants l’un de l’autre : peu importe donc lequel on prend en compte d’abord.',
      tries: [
        'Commencez avec 6 plantes partout et comparez les quatre lignes du tableau.',
        'Prenez 2, 9, 9, 2. La plupart des plantes humides sont maintenant sur sol pauvre. De combien les valeurs p s’écartent-elles ?',
        'Mettez l’effet de l’eau à 0, gardez un effet de 5 pour le sol et prenez les groupes les plus inégaux. Quel type accuse l’eau sans raison ?',
        'Ajoutez une interaction. Quels types changent le plus ?'
      ],
      find: 'Dans un plan non équilibré, les facteurs se chevauchent : si la plupart des plantes humides sont sur sol pauvre, une partie de la variation appartient aux deux. Le type I attribue cette partie au facteur tapé en premier. Le type II teste chaque effet principal après l’autre, quel que soit l’ordre, et c’est un bon choix sans forte interaction. Le type III corrige pour tout, interaction comprise, et demande un codage particulier (expérience 13.4). Aucun n’est faux, mais ils répondent à des questions différentes. La fonction aov() de R utilise le type I : vérifiez donc d’abord la taille de vos groupes.'
    },
    '13.3': {
      tab: 'Effets simples',
      title: 'Et où exactement ?',
      lead: 'L’interaction est là. Vous voulez maintenant savoir dans quelles conditions les nutriments aident. Trois doses, deux niveaux d’arrosage et beaucoup de comparaisons possibles.',
      params: { within: 'Comparer', adj: 'Correction', e: 'Effet de la dose complète, sec', ix: 'Effet en plus de la dose complète, humide', n: 'Plantes par combinaison' },
      opts: { within: { water: 'Doses, dans chaque arrosage', nutrient: 'Arrosages, dans chaque dose' }, adj: { none: 'Aucune', tukey: 'Tukey' } },
      acts: { again: 'Répéter l’expérience' },
      reads: { ix: 'p pour l’interaction', k: 'Comparaisons', sig: 'Significatif', df: 'Degrés de liberté' },
      lab: { y: 'Biomasse (g)', nx: 'Nutriment', n0: 'aucune', n1: 'demie', n2: 'complète', w0: 'sec', w1: 'humide', dx: 'Différence de biomasse (g), avec intervalle à 95%' },
      q: 'Pourquoi ne pas simplement faire un test t séparé pour chaque paire ?',
      o: ['Un test t demande plus de plantes', 'Chaque test en plus est une chance en plus de fausse alerte', 'Un test t ne sait pas traiter l’eau'],
      a: 1,
      why: 'Trois doses donnent trois paires par arrosage, donc six tests. Ce sont les tests multiples du module 7, par la porte de derrière.',
      tries: [
        'Comparez les doses dans chaque arrosage, avec et sans correction. Que deviennent les intervalles ?',
        'Comparez maintenant les arrosages dans chaque dose. La correction change-t-elle encore quelque chose ? Pourquoi (pas) ?',
        'Mettez les deux effets à 0 et répétez l’expérience de nombreuses fois sans correction. À quelle fréquence quelque chose devient-il significatif ?'
      ],
      find: 'Un effet simple est l’effet d’un facteur dans un seul niveau de l’autre. Les moyennes marginales estimées (emmeans en R) les tirent du modèle entier : chaque comparaison utilise ainsi la variation de toutes les plantes, et on peut corriger pour le nombre de comparaisons. La correction agit par niveau : avec deux arrosages seulement, il y a une comparaison par dose, et Tukey n’a alors rien à corriger. Choisissez la direction qui convient à votre question avant de regarder les résultats.'
    },
    '13.4': {
      tab: 'Le piège du codage',
      title: 'Le test de rien',
      lead: 'Un jeu de données, un modèle, une ligne du tableau : l’effet de l’eau, type III. Changez maintenant le codage des facteurs et regardez la valeur p. Aucune plante n’a été maltraitée.',
      params: { code: 'Codage des facteurs', base: 'Niveau de référence du sol', ix: 'Vraie interaction', n: 'Plantes par combinaison' },
      opts: { code: { treat: 'Traitement (par défaut en R)', sum: 'Somme nulle' }, base: { poor: 'Pauvre', rich: 'Riche' } },
      acts: { again: 'Répéter l’expérience' },
      reads: { ask: 'Ce qui est vraiment testé', d: 'Différence', p: 'p pour « l’effet de l’eau »', ix: 'p pour l’interaction' },
      lab: {
        y: 'Biomasse (g)',
        n0: 'sol pauvre',
        n1: 'sol riche',
        w0: 'sec',
        w1: 'humide',
        gap: 'la différence testée',
        cod: 'Codage',
        c1: 'Traitement, référence pauvre',
        c2: 'Traitement, référence riche',
        c3: 'Somme nulle',
        cap: 'Test de type III de l’eau, mêmes données (en gras : p sous 0,05)',
        avg: 'eau, en moyenne sur les deux sols',
        at0: 'eau, sur sol pauvre seulement',
        at1: 'eau, sur sol riche seulement'
      },
      q: 'Vous changez le niveau de référence du sol de pauvre à riche. Que devient le test de type III de l’eau ?',
      o: ['Rien, ce sont les mêmes données', 'Il peut changer complètement', 'R donne une erreur'],
      a: 1,
      why: 'Avec le codage par traitement, « l’effet de l’eau » signifie : l’effet au niveau de référence du sol. Une autre référence est une autre question.',
      tries: [
        'Comparez les trois lignes du tableau. Laquelle rapporteriez-vous comme effet de l’eau ?',
        'Mettez l’interaction à 0. Quelle est maintenant la différence entre les trois codages ?',
        'Regardez la ligne noire épaisse du graphique pendant que vous changez le codage.'
      ],
      find: 'Avec le codage par défaut de R (contrastes de traitement) et une interaction dans le modèle, un test de type III de l’eau ne regarde qu’un seul type de sol. La sortie n’en dit rien. Avec le codage à somme nulle, on teste l’effet de l’eau en moyenne sur les sols, et c’est ce que la plupart des gens croient lire. C’est aussi la principale raison pour laquelle R et d’autres logiciels statistiques se contredisent parfois sur les mêmes données. Fixez donc les contrastes avant de demander le type III, et dites dans votre article ce que vous avez utilisé.'
    },
    '14.1': {
      tab: 'Mise en commun partielle',
      title: 'Emprunter aux voisins',
      lead: 'Huit poissons-zèbres, dont certains ont été mesurés 20 fois et d’autres une seule. Quelle est votre meilleure estimation de la fréquence cardiaque de chacun ?',
      params: { sa: 'Écart-type entre poissons', sw: 'Écart-type entre mesures d’un poisson' },
      acts: { again: 'Prendre d’autres poissons' },
      reads: {
        one: 'Tiré vers la moyenne, poissons avec 1 mesure',
        many: 'Tiré vers la moyenne, poissons avec 20 mesures',
        r1: 'Erreur typique de la moyenne propre (200 répétitions)',
        r2: 'Erreur typique du modèle mixte (200 répétitions)'
      },
      lab: {
        x: 'Nombre de mesures de chaque poisson',
        y: 'Fréquence cardiaque (battements par minute)',
        own: 'moyenne propre',
        mix: 'estimation du modèle mixte',
        true: 'vraie fréquence cardiaque',
        all: 'moyenne générale'
      },
      q: 'Le poisson mesuré une seule fois a une valeur très élevée. Qu’en fait le modèle mixte ?',
      o: ['Il prend la valeur telle quelle', 'Il estime une valeur plus proche de la moyenne générale', 'Il écarte le poisson'],
      a: 1,
      why: 'Une seule mesure peut facilement être élevée par hasard. Les autres poissons disent au modèle à quoi ressemble une fréquence normale, et il se sert de ce savoir.',
      tries: [
        'Comparez le premier poisson au dernier. Quel point orange s’est le plus éloigné de son point bleu ?',
        'Faites beaucoup différer les poissons (12) et très peu les mesures (1). Combien emprunte-t-on maintenant ?',
        'Mettez les différences entre poissons à 0. Où finissent les points orange, et est-ce raisonnable ?'
      ],
      find: 'Un modèle mixte choisit la voie du milieu entre deux extrêmes : traiter chaque poisson à part, et faire comme si tous étaient pareils. Un poisson avec beaucoup de mesures parle pour lui-même, un poisson avec peu de mesures s’appuie sur les autres. Les estimations se resserrent vers la moyenne générale, et se rapprochent en moyenne de la vérité. La force de ce resserrement dépend des deux sources de variation, que le modèle estime à partir des données.'
    },
    '14.2': {
      tab: 'Des erreurs honnêtes',
      title: 'Les poissons-zèbres, comme il faut',
      lead: 'Douze poissons, dont six reçoivent un médicament, avec plusieurs mesures par poisson. Un modèle linéaire ordinaire compte toutes les mesures comme indépendantes. Un modèle mixte sait quelles mesures appartiennent à quel poisson.',
      params: { sa: 'Écart-type entre poissons', k: 'Mesures par poisson', eff: 'Vrai effet du médicament' },
      acts: { again: 'Répéter l’expérience' },
      reads: {
        lm: 'Modèle ordinaire, effet ± erreur standard',
        mm: 'Modèle mixte, effet ± erreur standard',
        sd: 'Écart-type estimé, entre / dans les poissons',
        fa: 'Fausses alertes sans aucun effet, ordinaire / mixte'
      },
      lab: {
        x: 'Poisson',
        y: 'Fréquence cardiaque (battements par minute)',
        c: 'témoin',
        d: 'médicament',
        dx: 'Effet du médicament, avec intervalle à 95%',
        lm: 'modèle ordinaire, lm()',
        mm: 'modèle mixte, lmer()'
      },
      q: 'Vous passez de 10 à 50 mesures par poisson, toujours avec 12 poissons. Que devient l’erreur standard du modèle mixte ?',
      o: ['Elle devient beaucoup plus petite', 'Il change à peine', 'Elle augmente'],
      a: 1,
      why: 'Plus de mesures disent seulement avec plus de précision comment vont ces 12 poissons. La différence entre poissons demeure, et ils ne sont toujours que 12.',
      tries: [
        'Comparez les deux intervalles. Combien de fois l’intervalle honnête est-il plus grand ?',
        'Passez de 2 à 50 mesures et observez les fausses alertes du modèle ordinaire.',
        'Mettez l’écart-type entre poissons à 0. Les deux modèles sont-ils encore en désaccord ?'
      ],
      find: 'Les deux modèles donnent la même estimation, mais l’ordinaire croit avoir vu 120 observations indépendantes. Son erreur standard est bien trop petite, et même sans aucun effet il crie au loup dans une grande partie des expériences. Le modèle mixte sépare la variation en deux parts, entre poissons et dans les poissons, et juge le médicament par rapport à la variation entre poissons. Vous gardez toutes les mesures, et la réponse est honnête. (Les fausses alertes sont comptées sur 200 expériences simulées sans effet : elles oscillent donc un peu autour de 5%.)'
    },
    '14.3': {
      tab: 'Pentes aléatoires',
      title: 'Tout le monde ne réagit pas pareil',
      lead: 'Chaque poisson est maintenant mesuré deux fois : sans et avec le médicament. Chaque ligne est un poisson. Les niveaux diffèrent, mais les réactions diffèrent-elles aussi ?',
      params: { sa: 'Écart-type des niveaux', ss: 'Écart-type des réactions', eff: 'Vrai effet moyen', k: 'Mesures par poisson et par condition' },
      acts: { again: 'Prendre d’autres poissons' },
      reads: {
        one: 'Seuls les niveaux diffèrent, effet ± erreur standard',
        two: 'Les réactions diffèrent aussi, effet ± erreur standard',
        sr: 'Écart-type estimé des réactions',
        range: 'Plus petite et plus grande réaction',
        fa: 'Fausses alertes sans effet moyen'
      },
      lab: {
        y: 'Fréquence cardiaque (battements par minute)',
        c: 'témoin',
        d: 'médicament',
        dx: 'Effet moyen, avec intervalle à 95%',
        one: 'ordonnée à l’origine aléatoire seulement',
        two: 'ordonnée à l’origine et pente aléatoires',
        down: 'la fréquence baisse',
        up: 'la fréquence monte'
      },
      q: 'Les lignes du graphique partent toutes d’une autre hauteur, mais elles sont parfaitement parallèles. Que vous faut-il ?',
      o: ['Une ordonnée à l’origine aléatoire', 'Une pente aléatoire', 'Les deux'],
      a: 0,
      why: 'Les poissons diffèrent par leur niveau, pas par leur réaction. Une ordonnée à l’origine aléatoire par poisson suffit.',
      tries: [
        'Mettez l’écart-type des réactions à 0, puis à 12. Que font les lignes ?',
        'Lequel des deux modèles devient moins sûr quand les réactions diffèrent ?',
        'Prenez beaucoup de mesures et des réactions très différentes. À quelle fréquence le modèle sans pente aléatoire donne-t-il une fausse alerte ?'
      ],
      find: 'Une ordonnée à l’origine aléatoire donne à chaque poisson son propre niveau, une pente aléatoire sa propre réaction. Si les réactions diffèrent et que vous l’ignorez, le modèle est trop sûr de l’effet moyen : il n’a vu que dix réactions, quel que soit le nombre de mesures. La dispersion des réactions est un résultat en soi, car un médicament qui agit en moyenne peut nuire à certains individus. Une condition : on ne peut estimer une réaction par poisson que si chaque poisson a été mesuré dans les deux conditions.'
    },
    '14.4': {
      tab: 'Oui et non, répétés',
      title: 'Dix sujets, cinquante réponses',
      lead: 'Chacun des dix sujets fait cinq fois le même test, qui réussit ou non. Cinq d’entre eux ont été traités. Est-ce 50 observations, ou 10 ?',
      params: { su: 'Variation entre sujets (log-cote)', eff: 'Vrai effet du traitement (log-cote)' },
      acts: { again: 'Prendre d’autres sujets', many: 'Simuler 100 expériences' },
      reads: {
        glm: 'glm(), rapport de cotes',
        glmm: 'glmer(), rapport de cotes',
        su: 'Variation estimée entre sujets',
        disp: 'Surdispersion du glm()',
        many: 'Significatif, glm() / glmer()'
      },
      lab: {
        pic: 'Cinq résultats pour chacun des dix sujets',
        c: 'témoin',
        t: 'traitées',
        yes: 'réussi',
        no: 'raté',
        or: 'Rapport de cotes, avec intervalle à 95%',
        glm: 'glm(), 50 résultats',
        glmm: 'glmer(), 10 sujets',
        fail: 'Un groupe n’a (presque) que des réussites ou que des échecs. On ne peut alors pas estimer le rapport de cotes. Prenez d’autres sujets.'
      },
      q: 'Les sujets diffèrent fortement, et le traitement ne fait rien. Que fera glm(), qui compte 50 résultats indépendants ?',
      o: ['Trouver un effet dans 5% des expériences', 'Trouver un effet bien plus souvent que dans 5%', 'Ne jamais trouver d’effet'],
      a: 1,
      why: 'Un sujet à qui tout réussit donne cinq réussites d’un coup. De telles grappes ressemblent à un effet si on les prend pour cinq témoins distincts.',
      tries: [
        'Mettez l’effet à 0 et la variation entre sujets à 3, et simulez quelques centaines d’expériences. Combien de fausses alertes chaque modèle donne-t-il ?',
        'Mettez maintenant la variation entre sujets à 0. Le glmer() diffère-t-il encore du glm() ?',
        'Observez la surdispersion pendant que vous changez la variation entre sujets. La reconnaissez-vous du module 9 ?'
      ],
      find: 'Un modèle mixte généralisé combine le module 9 avec un effet aléatoire : des données oui ou non, en grappes. Les résultats d’un même sujet se ressemblent, et la dispersion est donc plus grande que ne le permet une distribution binomiale. C’est de la surdispersion, et ici vous savez d’où elle vient. L’effet aléatoire l’absorbe et donne des intervalles honnêtes. (Avec dix sujets seulement, même ce modèle est trop optimiste : environ une fausse alerte sur dix au lieu d’une sur vingt. Ne fixez donc pas une valeur p de 0,04.) Son rapport de cotes est en général plus éloigné de 1, car il porte sur un sujet et non sur une moyenne de tous.'
    },
    '14.5': {
      tab: 'Poissons ou mesures',
      title: 'Pas de machine à fabriquer des poissons',
      lead: 'Vous avez 100 euros par groupe. Une mesure coûte 1 euro, et un poisson a son prix aussi. Suivez-vous un poisson longtemps, ou beaucoup de poissons brièvement ?',
      params: { n: 'Poissons par groupe', c: 'Prix d’un poisson (euros)', sa: 'Écart-type entre poissons' },
      acts: { again: 'Prendre d’autres poissons' },
      reads: {
        k: 'Mesures par poisson',
        tot: 'Mesures par groupe',
        df: 'Degrés de liberté',
        hw: 'Demi-largeur de l’intervalle à 95%',
        pw: 'Puissance pour un effet de 8 battements'
      },
      lab: {
        x: 'Poisson',
        y: 'Fréquence cardiaque (battements par minute)',
        c: 'témoin',
        d: 'médicament',
        nx: 'Poissons par groupe',
        hw: 'Demi-largeur de l’intervalle',
        eff: 'le vrai effet : 8',
        over: 'Autant de poissons coûtent plus de 100 euros par groupe, avant même la première mesure.',
        none: 'aucune, budget dépassé',
        nocalc: 'impossible à calculer'
      },
      q: 'Un poisson témoin et un poisson traité, avec 50 mesures chacun. Un modèle mixte peut-il vous dire si le médicament agit ?',
      o: ['Oui, il est fait pour cela', 'Non, aucun modèle ne le peut'],
      a: 1,
      why: 'Les deux poissons diffèrent de toute façon, avec ou sans médicament. Avec un poisson par groupe, on ne peut pas séparer le poisson du traitement.',
      tries: [
        'Commencez avec un poisson par groupe et ajoutez-en un à la fois. Quel pas aide le plus ?',
        'Rendez les poissons chers (20 euros). Où est maintenant le meilleur plan ?',
        'Mettez l’écart-type entre poissons à 0. Quand est-il utile de faire beaucoup de mesures sur peu de poissons ?'
      ],
      find: 'Un modèle mixte ne crée pas de réplicats. Avec un poisson par groupe, il y a 0 degré de liberté : il ne peut même pas estimer sa propre incertitude (R affiche parfois quand même un nombre, avec un avertissement), et mille mesures n’y changent rien. Au début, l’intervalle devient beaucoup plus étroit avec chaque poisson ajouté, et à peine plus étroit avec des mesures en plus (nous en permettons au plus 50 par poisson). Consacrez donc d’abord votre budget aux poissons, et aux mesures seulement dans la mesure où elles sont bruitées. Le module 10 disait la même chose, et cela reste l’erreur la plus coûteuse du livre.'
    },
    '15.1': {
      tab: 'Censure',
      title: 'Et les graines qui n’ont rien fait ?',
      lead: 'Vous semez 60 graines et regardez chaque jour. Après deux semaines, l’essai s’arrête, et certaines graines n’ont pas germé. Qu’en faites-vous ?',
      params: { how: 'Que faites-vous des graines qui n’ont pas germé ?', mean: 'Vrai temps moyen de germination (jours)', end: 'Fin de l’essai (jour)' },
      opts: { how: { drop: 'Les écarter', event: 'Noter le dernier jour', keep: 'Les garder comme censurées' } },
      acts: { again: 'Semer à nouveau' },
      reads: { d: 'Germées pendant l’essai', c: 'Pas encore germées à la fin' },
      lab: {
        x: 'Jour',
        y: 'Pas encore germées',
        lanes: 'Une ligne par graine',
        ger: 'germée',
        cen: 'attend encore à la fin',
        true: 'vraie courbe',
        m: 'Méthode',
        med: 'Médiane (jours)',
        avg: 'Moyenne (jours)',
        left: 'Restantes après l’essai',
        truth: 'Vérité',
        cap: 'Trois façons de traiter les mêmes graines',
        h: { drop: 'Écartées', event: 'Dernier jour', keep: 'Censurées' }
      },
      q: 'Vous écartez toutes les graines qui n’ont pas germé et calculez le temps moyen des autres. Qu’obtenez-vous ?',
      o: ['Une bonne estimation', 'Un temps trop court', 'Un temps trop long'],
      a: 1,
      why: 'Vous avez retiré précisément les graines les plus lentes. Il reste les rapides.',
      tries: [
        'Comparez les trois courbes avec la vraie. Laquelle la suit ?',
        'Arrêtez l’essai après 6 jours, puis après 40 jours. Quand votre choix compte-t-il le plus ?',
        'Noter le dernier jour donne une médiane correcte. Regardez la moyenne et la fin de la courbe. Qu’est-ce qui cloche là ?'
      ],
      find: 'Une graine qui n’a pas germé au jour 14 n’est pas une valeur manquante. Vous savez quelque chose d’elle : il lui faut plus de 14 jours. C’est une observation censurée. Si vous l’écartez, vous jetez les graines les plus lentes, et si vous notez 14 comme temps, vous inventez une germination que personne n’a vue. Gardez-la, marquez-la comme censurée, et la méthode utilise exactement ce que vous savez. (La moyenne de la version censurée suppose que la probabilité de germer reste la même chaque jour. La médiane et la courbe n’en ont pas besoin.)'
    },
    '15.2': {
      tab: 'Kaplan-Meier',
      title: 'Un escalier, marche par marche',
      lead: 'Dix graines, quatorze jours. Déplacez la fin d’une ligne vers un autre jour, ou déclarez une graine censurée, et voyez comment la courbe se construit.',
      params: { band: 'Montrer l’intervalle à 95%' },
      opts: { band: { no: 'Non', yes: 'Oui' } },
      acts: { again: 'Prendre d’autres graines', all: 'Faire germer toutes les graines' },
      reads: { ev: 'Germées', cen: 'Censurées', med: 'Médiane (jours)', end: 'Pas encore germées à la dernière observation' },
      lab: {
        lanes: 'Graine',
        seed: 'Graine {n}',
        day: 'jour {d}',
        x: 'Jour',
        y: 'Pas encore germées',
        tog: 'Touchez un numéro pour censurer cette graine, ou pour l’annuler :',
        ger: 'germée',
        cen: 'censurée (vue pour la dernière fois ce jour-là)',
        day0: 'Jour',
        risk: 'À risque',
        ev: 'Germées',
        step: 'Étape',
        s: 'Reste',
        cap: 'Le calcul : seuls comptent les jours avec une germination',
        not: 'pas atteinte'
      },
      q: 'Une graine est perdue au jour 6 (quelqu’un a fait tomber le pot). Que fait la courbe au jour 6 ?',
      o: ['Elle descend d’une marche', 'Rien encore, mais les marches suivantes s’agrandissent', 'Elle recommence'],
      a: 1,
      why: 'Rien n’a germé, donc pas de marche. Mais dès lors, moins de graines sont à risque, et chaque germination suivante pèse plus.',
      tries: [
        'Suivez le tableau de haut en bas et multipliez vous-même les fractions.',
        'Censurez une graine précoce et comparez les marches suivantes avant et après.',
        'Faites germer ou non la dernière graine. Où finit la courbe dans chaque cas ?',
        'Montrez l’intervalle. Pourquoi s’élargit-il vers la droite ?'
      ],
      find: 'Chaque jour où quelque chose se passe, on demande : combien étaient encore à risque, et quelle fraction d’entre elles a passé le cap ? La courbe est le produit de toutes ces fractions. Une graine censurée compte parmi celles à risque jusqu’au jour où vous l’avez vue pour la dernière fois, puis elle quitte le calcul en silence (le petit trait sur la courbe). La méthode utilise ainsi chacune aussi longtemps qu’elle a été suivie. À droite, il ne reste que quelques graines, et la courbe y est la moins sûre.'
    },
    '15.3': {
      tab: 'Deux courbes',
      title: 'Qui arrive en premier ?',
      lead: 'Les graines trempées germent plus vite que les graines non traitées, du moins d’après le marchand. Deux courbes, un test et un nombre pour la différence.',
      params: { a: 'Temps moyen, non traitées (jours)', b: 'Temps moyen, trempées (jours)', n: 'Graines par groupe', end: 'Fin de l’essai (jour)' },
      acts: { again: 'Semer à nouveau', many: 'Répéter l’essai 100 fois' },
      reads: {
        ma: 'Médiane, non traitées (jours)',
        mb: 'Médiane, trempées (jours)',
        lr: 'p, test du log-rank',
        hr: 'Rapport de risques, non traitées contre trempées',
        pw: 'Essais avec p sous 0,05'
      },
      lab: { x: 'Jour', y: 'Pas encore germées', a: 'non traitées', b: 'trempées', hr: 'Rapport de risques, avec intervalle à 95%', est: 'non traitées contre trempées' },
      q: 'Le rapport de risques des graines non traitées par rapport aux trempées est de 0,5. Qu’est-ce que cela signifie ?',
      o: [
        'Les graines non traitées mettent deux fois moins de temps',
        'À tout moment, une graine non traitée qui attend encore a deux fois moins de chances de germer',
        'La moitié des graines non traitées germe'
      ],
      a: 1,
      why: 'Le risque instantané est la probabilité que cela arrive maintenant, pour celles à qui ce n’est pas encore arrivé. Le rapport la compare entre les groupes.',
      tries: [
        'Donnez aux deux groupes le même temps moyen et répétez l’essai 100 fois. À quelle fréquence la différence est-elle significative, et à quelle fréquence devrait-elle l’être ?',
        'Prenez 7 jours pour les graines trempées. Combien de graines faut-il pour le montrer ?',
        'Arrêtez l’essai au jour 4. Que perdez-vous, et est-ce autant que vous le pensiez ?'
      ],
      find: 'Le test du log-rank compare deux courbes entières : chaque jour, il vérifie si les germinations se répartissent entre les groupes comme on l’attend d’après les nombres à risque. Il donne une valeur p, mais pas de taille. Le modèle de Cox en donne une, le rapport de risques, et il peut aussi tenir compte d’autres variables. Lisez-le comme au module 9 : 1 signifie aucune différence, et sous 1 signifie plus lent (ici une germination plus lente, dans une étude de mortalité une vie plus longue). Le modèle suppose que le rapport reste le même pendant tout l’essai, et c’est le cas ici, puisque nous l’avons simulé ainsi.'
    },
    '15.4': {
      tab: 'Censure coupable',
      title: 'Qui part, et pourquoi ?',
      lead: 'Dans une étude de toxicité, des animaux disparaissent avant la fin. Parfois, cela n’a rien à voir avec leur santé (un autre projet avait besoin de la cage). Parfois, on les retire parce qu’ils sont très malades. L’ordinateur traite les deux de la même façon.',
      params: { why: 'Pourquoi des animaux quittent-ils l’étude ?', q: 'Part qui s’en va (%)', n: 'Animaux' },
      opts: { why: { random: 'Pour une autre raison', sick: 'Parce qu’ils sont mourants' } },
      acts: { again: 'Prendre d’autres animaux' },
      reads: {
        out: 'Retirés avant la fin',
        mt: 'Vraie survie médiane (jours)',
        me: 'Survie médiane estimée (jours)',
        st: 'Réellement en vie au jour 14',
        se: 'En vie au jour 14, selon l’estimation'
      },
      lab: { x: 'Jour', y: 'Encore en vie', full: 'ce qui serait arrivé sans retrait', est: 'estimation de Kaplan-Meier' },
      q: 'Des animaux sur le point de mourir sont retirés et notés comme censurés. À quoi ressemble la courbe ?',
      o: ['Trop optimiste', 'Trop pessimiste', 'Correcte, car la méthode sait traiter la censure'],
      a: 0,
      why: 'Leur mort n’apparaît jamais dans les données. La méthode suppose qu’ils auraient aussi bien résisté que les autres.',
      tries: [
        'Comparez les deux raisons pour une même part de retraits. Que devient la courbe noire ?',
        'Laissez partir 80% pour une autre raison. La courbe est-elle fausse, ou seulement incertaine ?',
        'Prenez 500 animaux qui partent parce qu’ils sont mourants. Une plus grande étude aide-t-elle ?'
      ],
      find: 'Kaplan-Meier suppose qu’un animal censuré avait les mêmes perspectives que ceux qui sont restés. Si la raison du départ est liée au résultat, c’est faux, et la courbe se trompe systématiquement, quelle que soit la taille de l’étude. Rien dans la sortie ne vous avertit, et aucune commande ne le répare. Notez donc pourquoi chaque individu est parti, comptez un point limite éthique comme un événement s’il tient lieu de mort, et dites combien sont partis et pour quelle raison.'
    },
    '16.1': {
      tab: 'Bootstrap',
      title: 'Se hisser par ses propres données',
      lead: 'Vous avez un seul échantillon et voulez un intervalle pour sa médiane. Il n’existe pas de formule simple. Tirez alors un nouvel échantillon de votre échantillon, avec remise, et encore, et encore...',
      params: { stat: 'Statistique', n: 'Taille de votre échantillon' },
      opts: { stat: { median: 'Médiane', mean: 'Moyenne', sd: 'Écart-type', iqr: 'Écart interquartile' } },
      acts: { one: 'Rééchantillonner une fois', many: 'Rééchantillonner 1 000 fois', again: 'Prendre un autre échantillon' },
      reads: { obs: 'Dans votre échantillon', b: 'Rééchantillons', se: 'Erreur standard', ci: 'Intervalle à 95%', true: 'Dans la population (que vous ne connaissez jamais)' },
      lab: {
        mine: 'Votre seul échantillon',
        res: 'Le dernier rééchantillon (empilé : tiré plus d’une fois)',
        start: 'Rééchantillonnez une fois et voyez quelles valeurs sont tirées plus d’une fois et lesquelles pas du tout.',
        count: 'Rééchantillons',
        s: { median: 'Médiane du rééchantillon', mean: 'Moyenne du rééchantillon', sd: 'Écart-type du rééchantillon', iqr: 'Écart interquartile du rééchantillon' },
        kb: 'rééchantillons',
        ko: 'votre échantillon',
        kc: '95% du milieu'
      },
      q: 'Pourquoi faut-il tirer avec remise ?',
      o: ['Sinon, on retrouve chaque fois son propre échantillon', 'Sinon, c’est trop long', 'Cela ne change rien'],
      a: 0,
      why: 'Si l’on tire 25 valeurs parmi 25 sans remise, on a de nouveau les mêmes 25, et la même médiane.',
      tries: [
        'Rééchantillonnez quelques fois, une à une. Combien de vos valeurs manquent chaque fois ?',
        'Rééchantillonnez 1 000 fois et comparez l’intervalle avec la vraie valeur.',
        'Comparez la forme de l’histogramme pour la médiane et pour la moyenne. Pourquoi celui de la médiane ressemble-t-il à un peigne cassé ?',
        'Prenez un échantillon de 100. Que devient l’intervalle ?'
      ],
      find: 'Au module 1, vous pouviez tirer dans toute la population aussi souvent que vous le vouliez. Dans la vraie vie, c’est impossible : votre échantillon remplace donc la population. La dispersion des rééchantillons montre combien votre statistique oscillerait d’un échantillon à l’autre, et les 95% du milieu forment un intervalle. Cela marche de même pour une médiane, un rapport ou un indice de votre invention. L’histogramme entoure la valeur de votre échantillon, pas la vérité : un échantillon étrange donne un intervalle étrange.'
    },
    '16.2': {
      tab: 'Permutation',
      title: 'Mélangez les étiquettes',
      lead: 'Deux groupes diffèrent. Si le traitement ne fait rien, les étiquettes « témoin » et « traité » ne veulent rien dire non plus, et vous pouvez les mélanger. À quelle fréquence le seul mélange donne-t-il une différence aussi grande que la vôtre ?',
      params: { b: 'Vraie moyenne du groupe traité (témoin : 5)', shape: 'Forme des données', n: 'Observations par groupe' },
      opts: { shape: { skew: 'Asymétrique', normal: 'Normale' } },
      acts: { one: 'Mélanger une fois', many: 'Mélanger 1 000 fois', again: 'Prendre d’autres données' },
      reads: { d: 'Différence observée', k: 'Mélanges', pp: 'p, test de permutation', pt: 'p, test t', pw: 'p, test de Mann-Whitney' },
      lab: {
        real: 'Vos données',
        shuf: 'Après le dernier mélange',
        a: 'témoin',
        b: 'traitées',
        start: 'Mélangez une fois : chaque valeur reste, seules les étiquettes bougent.',
        dx: 'Différence après mélange',
        count: 'Mélanges',
        ko: 'votre différence',
        kf: 'au moins aussi loin de 0'
      },
      q: 'Sur 1 000 mélanges, 30 donnent une différence au moins aussi grande que la vôtre, dans un sens ou dans l’autre. Quelle est la valeur p ?',
      o: ['0.30', '0.03', '0.97'],
      a: 1,
      why: 'La valeur p est la part des mélanges qui font au moins aussi bien que vos données : 30 sur 1 000.',
      tries: [
        'Mélangez une fois à la fois et suivez les couleurs : elles montrent d’où vient chaque valeur.',
        'Mélangez 1 000 fois et comparez les trois valeurs p.',
        'Mettez la vraie moyenne du groupe traité à 5 et prenez quelques fois d’autres données. Obtient-on encore de petites valeurs p ?',
        'Prenez 4 observations par groupe. Jusqu’où la valeur p peut-elle descendre, au mieux ?'
      ],
      find: 'L’histogramme est l’hypothèse nulle rendue visible : tout ce qui peut arriver si les étiquettes ne comptent pas. La valeur p en est la part située au moins aussi loin de 0 que votre propre différence. Il ne faut ni distribution normale ni formule. Il faut en revanche que les observations aient pu être échangées sous l’hypothèse nulle, et qu’elles soient indépendantes. Pour deux groupes de 4, il n’y a que 70 façons de répartir les étiquettes : la valeur p ne peut donc pas descendre sous 0,03 environ.'
    },
    '16.3': {
      tab: 'Cinq points',
      title: 'Précis, et très souvent faux',
      lead: 'Le bootstrap donne aussi un intervalle pour un échantillon de cinq. Mais tient-il sa promesse ? Laissez l’ordinateur mener 100 études et comptez combien d’intervalles contiennent la vérité.',
      params: { stat: 'Statistique', n: 'Taille de chaque échantillon' },
      opts: { stat: { mean: 'Moyenne', median: 'Médiane' } },
      acts: { go: 'Mener 100 études', clear: 'Recommencer' },
      reads: { cov: 'Intervalles qui contiennent la vérité', k: 'Études jusqu’ici', w: 'Largeur moyenne de l’intervalle', true: 'Vraie valeur' },
      lab: {
        start: 'Menez 100 études. Chacune prend son propre échantillon et construit son propre intervalle bootstrap.',
        last: 'Les 40 premières des 100 dernières études',
        x: 'Intervalle de chaque étude',
        nx: 'Taille de l’échantillon',
        cov: 'Contient la vérité',
        mean: 'moyenne',
        median: 'médiane',
        miss: 'manque la vérité',
        true: 'vérité, et la promesse de 95%'
      },
      q: 'Vous appliquez le bootstrap à la moyenne d’un échantillon de 5 tiré d’une population asymétrique. Combien des « intervalles à 95% » contiennent la vraie moyenne ?',
      o: ['Environ 95%', 'Nettement moins', 'Plus de 95%'],
      a: 1,
      why: 'Cinq valeurs ne peuvent pas montrer jusqu’où va la queue de la population. Les rééchantillons ne font que répéter ces cinq valeurs : l’intervalle est donc trop étroit.',
      tries: [
        'Menez quelques centaines d’études avec 5 valeurs, puis avec 12, 30 et 50. Regardez se remplir le graphique de droite.',
        'De quel côté les intervalles rouges se trompent-ils d’habitude ? Quel est le lien avec la population asymétrique ?',
        'Faites de même pour la médiane. Se comporte-t-elle de la même façon ?'
      ],
      find: 'Avec très peu de valeurs, le bootstrap promet plus qu’il ne tient. Pour la moyenne de 5 valeurs asymétriques, environ 80% des intervalles contiennent la vérité au lieu de 95%, et il faut une trentaine de valeurs (30) ou plus pour s’en approcher. La médiane fait mieux ici, mais regardez ses intervalles : ils vont simplement de la plus petite à la plus grande valeur, ou presque, car avec 5 points il n’y a guère d’autre choix. L’ordinateur ne crée pas d’information, il répète seulement ce que vous avez.'
    },
    '16.4': {
      tab: 'Échantillon biaisé',
      title: 'Des déchets à l’entrée, de l’assurance à la sortie',
      lead: 'Votre filet laisse passer les petits : la partie basse de la population n’arrive donc jamais dans votre échantillon. Le bootstrap le remarque-t-il ?',
      params: { cut: 'Part de la population que vous ne voyez jamais (%)', n: 'Taille de l’échantillon' },
      acts: { again: 'Prendre un autre échantillon' },
      reads: { true: 'Vraie médiane', est: 'Médiane de votre échantillon', ci: 'Intervalle bootstrap à 95%', ok: 'Contient la vérité' },
      lab: {
        pic: 'La population et l’échantillon',
        x: 'Valeur mesurée',
        in: 'peut être capturé',
        out: 'jamais capturé',
        true: 'vraie médiane',
        ix: 'Médiane, avec intervalle à 95%',
        ci: 'intervalle bootstrap, n = {n}',
        yes: 'oui',
        no: 'non'
      },
      q: 'La moitié de la population n’arrive jamais dans votre échantillon. Vous passez de 25 à 400 observations. Que devient l’intervalle ?',
      o: ['Il se déplace vers la vérité', 'Il se resserre autour de la mauvaise valeur', 'Il s’élargit, en guise d’avertissement'],
      a: 1,
      why: 'Plus de données aussi biaisées vous rendent plus sûr, pas plus juste.',
      tries: [
        'Mettez la partie invisible à 0 et prenez quelques échantillons. À quelle fréquence l’intervalle contient-il la vérité ?',
        'Augmentez-la maintenant pas à pas, pour 25 et pour 400 observations. Laquelle se trompe d’abord ?',
        'Regardez l’intervalle seul, comme le fera votre lecteur. Voyez-vous que quelque chose cloche ?'
      ],
      find: 'Le rééchantillonnage répète ce qui est dans l’échantillon, biais compris. L’intervalle dit seulement combien votre résultat oscillerait si vous répétiez la même étude avec le même filet. Il ne dit rien de ceux qui n’ont jamais été pris. C’était le message du tout premier module, et il est bon de finir par lui : aucune méthode, si habile soit-elle, ne remplace un bon échantillon. Pensez donc d’abord au filet.'
    },
    '17.1': {
      tab: 'Niveau ou forme',
      title: 'Lesquels vont ensemble ?',
      lead: 'Trois gènes, suivis à six moments après un choc thermique. Avant qu’un ordinateur puisse grouper ce qui se ressemble, quelqu’un doit dire ce que « se ressembler » signifie. Ce quelqu’un, c’est vous.',
      params: { kind: 'Que comparez-vous ?', up: 'Niveau de B au-dessus de A', c: 'Réponse de C, comparée à A' },
      opts: { kind: { level: 'Le niveau (euclidienne)', shape: 'La forme (corrélation)' } },
      reads: { near: 'Les plus proches', ab: 'Distance de A à B', ac: 'Distance de A à C', bc: 'Distance de B à C' },
      lab: { x: 'Moment', y: 'Expression', cap: { level: 'Distance en ligne droite', shape: 'Distance de corrélation : 1 − r' } },
      q: 'B réagit exactement comme A, mais à un niveau bien plus élevé. C a à peu près le même niveau que A, et réagit en sens inverse. Quel gène ressemble le plus à A ?',
      o: ['B', 'C', 'Cela dépend de votre question'],
      a: 2,
      why: 'Si vous cherchez les gènes abondants dans les mêmes échantillons, le niveau compte. Si vous cherchez ceux qui réagissent ensemble, la forme compte.',
      tries: [
        'Passez du niveau à la forme. Quelle paire est chaque fois la plus proche ?',
        'Gardez le niveau, et abaissez B pas à pas. À partir d’où A préfère-t-il B à C ?',
        'Comparez la forme, et réglez la réponse de C sur 0,25 : presque plate, mais au même rythme que A. À quelle distance sont-ils à présent ?',
        'Prendriez-vous le niveau ou la forme pour des patients aux valeurs sanguines semblables ? Et pour des gènes qui s’activent ensemble ?'
      ],
      find: 'La distance en ligne droite compare les niveaux et associe donc A à C. La distance de corrélation ne regarde que les hausses et les baisses : elle met A et B à la distance 0, et C tout au bout, à 2. Aucune n’est bonne ou mauvaise. L’erreur est de laisser le logiciel choisir, car il prend toujours la ligne droite et ne le dit jamais. Notez que la corrélation ignore aussi l’ampleur de la réponse : un gène qui bouge à peine peut être à la distance 0 d’un gène qui bouge beaucoup.'
    },
    '17.2': {
      tab: 'k-means',
      title: 'Déplacez les centres jusqu’à ce que plus personne ne change de camp',
      lead: 'k-means est un jeu simple. Lâchez quelques centres, laissez chaque point rejoindre le plus proche, déplacez chaque centre au milieu de ses points, et recommencez. Vous pouvez y jouer pas à pas.',
      params: { data: 'Données', k: 'Nombre de groupes demandés, k' },
      opts: { data: { round: 'Trois groupes ronds', iris: 'Iris', sizes: 'Un grand, deux petits', long: 'Trois longues bandes' } },
      acts: { step: 'Un pas', run: 'Jouer jusqu’au bout', start: 'Nouveaux centres' },
      reads: { n: 'Tours', size: 'Tailles des groupes', w: 'Somme des carrés dans les groupes', log: 'Meilleur résultat jusqu’ici (parties)' },
      lab: {
        pic: 'Points et centres des groupes',
        begin: 'Les centres sont tombés sur des points choisis au hasard. Faites un pas.',
        assign: 'Les centres ont bougé. Chaque point va de nouveau choisir le plus proche.',
        move: 'Chaque point a rejoint le centre le plus proche. Les centres vont se placer au milieu de leurs points.',
        done: 'Plus personne ne change de camp. La partie est finie.'
      },
      q: 'Les iris appartiennent à trois espèces. Vous demandez trois groupes à k-means, sans montrer les noms. Les groupes seront-ils les espèces ?',
      o: ['Oui, exactement', 'Une espèce parfaite, les deux autres mélangées', 'Pas du tout'],
      a: 1,
      why: 'Setosa est à l’écart. Entre les deux autres espèces il n’y a pas de vide, et k-means coupe le nuage en deux moitiés compactes.',
      tries: [
        'Jouez les iris pas à pas. Quand les centres cessent-ils de bouger ?',
        'Prenez le grand groupe avec deux petits, et jouez dix fois à partir de nouveaux centres. Arrivez-vous toujours au même endroit ?',
        'Regardez les trois longues bandes. Qu’en fait k-means, et pourquoi ?',
        'Demandez cinq groupes là où il y en a trois. k-means proteste-t-il ?'
      ],
      find: 'À chaque pas, la somme des carrés dans les groupes diminue, jusqu’à ce que rien ne change plus. Mais le jeu peut se bloquer dans une solution médiocre si les centres tombent mal : jouez-le toujours plusieurs fois et gardez le meilleur résultat (nstart dans R). Et k-means raisonne en centres et en distances ; il aime donc les groupes ronds de taille semblable. Il découpe les longues bandes, divise un grand groupe, et si vous demandez cinq groupes, vous en recevez cinq. Il ne dit jamais qu’il n’y a rien à trouver.'
    },
    '17.3': {
      tab: 'Dendrogramme',
      title: 'Lisez les hauteurs, pas les voisins',
      lead: 'Quinze isolats bactériens d’un hôpital, testés chacun contre six antibiotiques. Une seule souche se propage-t-elle, ou y en a-t-il plusieurs ? Construisez un arbre : reliez les deux plus proches, puis les deux suivants, jusqu’à ce que tout se tienne.',
      params: { k: 'Nombre de groupes à couper', sd: 'Bruit au sein d’une souche (mm)', link: 'Distance entre deux groupes' },
      opts: { link: { ward: 'Ward', complete: 'Membres les plus éloignés', average: 'Moyenne', single: 'Membres les plus proches' } },
      acts: { flip: 'Retourner les branches', again: 'Prendre d’autres isolats' },
      reads: { size: 'Tailles des groupes', jump: 'Les plus longues branches suggèrent', ok: 'Accord avec les vraies souches (1 = parfait)' },
      lab: { y: 'Dissemblance', cut: 'où vous coupez', low: 'Numéro de l’isolat, et sa vraie souche' },
      q: 'Deux isolats se trouvent côte à côte au bas de l’arbre. Se ressemblent-ils ?',
      o: ['Oui, c’est pourquoi ils sont voisins', 'Seulement si leurs branches se rejoignent bas dans l’arbre', 'Seulement s’ils ont la même couleur'],
      a: 1,
      why: 'Chaque fourche peut pivoter comme un mobile au-dessus d’un berceau. La hauteur où deux branches se rejoignent dit à quel point elles diffèrent.',
      tries: [
        'Retournez les branches plusieurs fois. Qu’est-ce qui change, et qu’est-ce qui reste ?',
        'Coupez l’arbre en 2, 3 et 5 groupes. Quelle coupe défendriez-vous devant l’équipe d’hygiène hospitalière ?',
        'Portez le bruit à 6 ou plus. Obtenez-vous encore un bel arbre ? Montre-t-il encore les souches ?',
        'Gardez ce bruit, et choisissez les membres les plus proches. Que deviennent les tailles des groupes ?'
      ],
      find: 'Avec peu de bruit, de longues branches séparent trois groupes, et chaque méthode trouve les trois souches. Ce sont ces longs traits verticaux qu’il faut chercher. Avec plus de bruit, vous obtenez toujours un arbre avec des branches et des groupes, mais ils ne suivent plus les souches : un arbre a toujours l’air convaincant. Les membres les plus proches donnent alors un grand groupe et quelques isolés, car un seul pont de points suffit à relier deux groupes. Si votre conclusion dépend de la méthode, dites-le, et ne vous y fiez pas trop.'
    },
    '17.4': {
      tab: 'Combien ?',
      title: 'Une méthode qui peut dire « un »',
      lead: 'Combien y a-t-il de groupes ? Ici vous le savez, puisque vous les faites vous-même. La silhouette demande si chaque point est bien à sa place dans son groupe. La statistique gap compare vos données à un nuage où il n’y a rien à trouver.',
      params: { t: 'Vrai nombre de groupes', sep: 'Distance entre les groupes (en écarts-types)', k: 'Nombre de groupes demandés, k' },
      acts: { again: 'Prendre d’autres données' },
      reads: { true: 'Vrai nombre', sil: 'La silhouette dit', gap: 'La statistique gap dit', own: 'Silhouette pour votre k' },
      lab: { pic: 'Les données, dans vos k groupes', sil: 'Silhouette moyenne', gap: 'Gap', k: 'Nombre de groupes, k', best: 'le nombre que préfère cette méthode' },
      q: 'Vous donnez aux deux méthodes un seul nuage sans groupes. Que dit la silhouette ?',
      o: ['Un groupe', 'Deux groupes ou plus', 'Elle donne une erreur'],
      a: 1,
      why: 'La silhouette compare deux groupes à trois, et trois à quatre. Elle n’est pas définie pour un seul groupe : elle ne peut donc jamais dire qu’il n’y a rien à trouver.',
      tries: [
        'Réglez le vrai nombre sur 1 et prenez d’autres données plusieurs fois. Que disent les deux méthodes ?',
        'Prenez trois groupes, et rapprochez-les. Quelle méthode les perd la première ?',
        'Demandez plus de groupes qu’il n’y en a, et regardez l’image. Y auriez-vous cru ?',
        'Trouvez-vous un réglage où les deux méthodes se contredisent ? Qu’écririez-vous dans votre rapport ?'
      ],
      find: 'Quand les groupes sont bien séparés, les deux méthodes trouvent le bon nombre. Dans un nuage sans structure, la silhouette choisit quand même un nombre de groupes, et seule la statistique gap dit un. C’est la première question à poser. Rapprochez les groupes, et la statistique gap devient prudente : elle dit un avant vous. Aucune des deux ne connaît la biologie. Pour les iris, toutes deux disent deux, alors que les botanistes comptent trois espèces, pour des raisons que ces quatre mesures ne montrent pas.'
    },
    '17.5': {
      tab: 'Encore ?',
      title: 'Les retrouveriez-vous ?',
      lead: 'Vos groupes viennent d’un échantillon ; un autre en aurait donné d’un peu différents. Prenez deux fois 80% des données, groupez chaque partie séparément, et voyez si les points communs se retrouvent ensemble les deux fois.',
      params: { data: 'Données', k: 'Nombre de groupes, k' },
      opts: { data: { iris: 'Iris', cloud: 'Un nuage, sans groupes' } },
      acts: { one: 'Encore une fois', many: '50 fois', again: 'Recommencer' },
      reads: { last: 'Accord, cette fois', mean: 'Accord moyen', n: 'Comparaisons', real: 'Vrais groupes' },
      lab: {
        a: 'Premiers 80%',
        b: 'Seconds 80%',
        x: 'Accord (1 = mêmes groupes, 0 = hasard)',
        n: 'Comparaisons',
        out: 'laissés de côté cette fois',
        mean: 'moyenne',
        real: { iris: '3 espèces', cloud: 'aucune' }
      },
      q: 'Des groupes que vous retrouvez chaque fois : sont-ils réels ?',
      o: ['Oui, c’est la preuve', 'Pas forcément'],
      a: 1,
      why: 'Les groupes dus au hasard reviennent rarement ; la stabilité est donc bon signe. Mais un effet de lot revient lui aussi à chaque fois.',
      tries: [
        'Faites-le 50 fois pour les iris avec 2 groupes, puis avec 3.',
        'Demandez 5 groupes d’iris. Quelle partie de l’image change d’une fois à l’autre ?',
        'Prenez maintenant le nuage sans groupes. À quel point des groupes qui n’existent pas sont-ils stables ?',
        'Prenez plusieurs fois un autre nuage, avec 2 à 6 groupes. Quel est le meilleur accord que vous tiriez de rien ?'
      ],
      find: 'Deux groupes d’iris reviennent identiques chaque fois, et trois presque (environ 0,9). Avec plus de groupes l’accord baisse, car les coupes passent au milieu d’un nuage. Dans un nuage sans groupes, l’accord est en général bien plus faible, mais pas nul, et parfois assez élevé. La stabilité est donc nécessaire, mais pas suffisante. Elle dit que vous trouveriez les mêmes groupes dans des données récoltées de la même façon. S’ils ont un sens, seules de nouvelles données le diront.'
    },
    '17.6': {
      tab: 'Double emploi',
      title: 'Le type cellulaire qui n’existait pas',
      lead: 'Deux cents cellules, cinquante gènes, et rien que du bruit. Vous séparez les cellules en deux groupes, puis vous testez chaque gène pour une différence entre les groupes, avec une bonne correction pour tests multiples. Combien de gènes marqueurs trouvez-vous ?',
      params: { test: 'Quels gènes testez-vous ?', d: 'Vraie différence entre deux types cellulaires, pour 10 des gènes (écarts-types)' },
      opts: { test: { same: 'Les gènes qui ont fait les groupes', other: 'D’autres gènes' } },
      acts: { again: 'Prendre d’autres cellules' },
      reads: { hit: 'Gènes marqueurs trouvés', min: 'Plus petit p', true: 'Vrais marqueurs parmi eux', n: 'Gènes testés' },
      lab: {
        gene: 'Gène',
        p: '−log10(p)',
        best: 'Expression du gène {j}',
        g: 'groupe {k}',
        made: 'utilisé pour les groupes',
        hit: 'significatif après correction',
        not: 'non significatif'
      },
      q: 'Ces données n’ont aucune structure. Combien des 50 gènes diffèrent significativement entre les deux groupes, après la correction ?',
      o: ['Aucun, ou presque', 'Environ 2 ou 3', 'Plus de 10'],
      a: 2,
      why: 'Les groupes ont été faits pour différer le plus possible sur ces gènes précis. Bien sûr qu’ils diffèrent.',
      tries: [
        'Prenez d’autres cellules plusieurs fois. Combien de marqueurs trouvez-vous chaque fois, et quel est le plus petit p ?',
        'Testez maintenant les gènes qui n’ont pas servi à faire les groupes. Que reste-t-il ?',
        'Créez deux vrais types cellulaires, avec une vraie différence de 1 écart-type. Survivent-ils au test honnête ?',
        'Et une vraie différence de 0,5 écart-type ? Que vous disent les deux approches ?'
      ],
      find: 'Avec du pur bruit, vous trouvez quinze à vingt « gènes marqueurs », avec de très petites valeurs p. Le test t demande à quel point la différence serait surprenante si les groupes avaient été formés sans regarder les données ; or on les a formés en regardant. Aucune correction pour tests multiples ne répare cela. Testez des gènes qui n’ont pas fait les groupes, et le type cellulaire disparaît, comme il se doit. Une vraie différence survit à ce test si elle est assez grande. Mieux vaut encore une preuve d’un autre genre : une coloration, une fonction, ou une nouvelle expérience.'
    },
    '18.1': {
      tab: 'Le bruit au carré',
      title: 'Moitié moins d’effet, quatre fois plus de plantes',
      lead: 'Tout calcul de puissance relie quatre choses : l’effet, le bruit, la taille de l’échantillon et les erreurs que vous acceptez. Fixez-en trois, et la quatrième suit.',
      params: { d: 'Différence que vous voulez détecter (cm)', sd: 'Écart-type (cm)', n: 'Plantes par groupe à votre portée' },
      reads: {
        pw: 'Puissance avec votre nombre de plantes',
        need: 'Plantes par groupe pour 80%',
        half: 'Idem, pour la moitié de la différence',
        dbl: 'Idem, pour le double de la différence',
        env: 'Sur une enveloppe : 16 × ET² / différence²',
        eff: 'Plus petite différence détectable avec votre nombre'
      },
      lab: { x: 'Plantes par groupe', y: 'Puissance', d: 'différence de {d} cm' },
      q: 'Il vous faut 37 plantes par groupe pour détecter 2 cm. Combien pour détecter 1 cm ?',
      o: ['Environ 74', 'Environ 145', 'Environ 20'],
      a: 1,
      why: 'Le rapport du bruit à l’effet est élevé au carré. La moitié de l’effet demande quatre fois plus de plantes.',
      tries: [
        'Divisez la différence par deux, et comparez le nombre de plantes. Puis divisez plutôt l’écart-type par deux.',
        'Que vaut le calcul sur l’enveloppe ? Quand est-il en défaut ?',
        'Vous pouvez vous permettre 10 plantes par groupe. Quelle différence pouvez-vous détecter ? Vaudrait-elle la peine d’être connue ?',
        'Suivez une courbe. Combien de plantes faut-il pour passer de 50% à 80%, et de 80% à 95% ?'
      ],
      find: 'Avec une différence de 2 cm et un écart-type de 3 cm, il vous faut 37 plantes par groupe, pour 1 cm il en faut 143, et pour 4 cm seulement 10. Réduisez le bruit de moitié, et un quart des plantes suffit. Souvent, vous savez mieux combien de plantes vous pouvez vous permettre que la taille de l’effet. Retournez alors la question : dix plantes par groupe manqueront sans doute tout ce qui est inférieur à 4 cm. Si 2 cm vous importent, ce n’est pas l’expérience à faire, et vous le savez avant de semer.'
    },
    '18.2': {
      tab: 'Le pilote',
      title: 'Un petit pilote, une estimation au jugé',
      lead: 'Vous ne connaissez pas l’écart-type : vous faites donc un essai pilote avec quelques plantes et vous planifiez l’expérience d’après le résultat. La vraie valeur est 3 cm, mais les laboratoires de cette expérience l’ignorent.',
      params: { n0: 'Plantes dans le pilote', d: 'Différence que vous voulez détecter (cm)' },
      acts: { one: 'Un pilote', many: '500 pilotes', again: 'Recommencer' },
      reads: {
        sd: 'Écart-type du dernier pilote',
        range: 'Vraies valeurs compatibles (95%)',
        nr: 'Plantes par groupe alors nécessaires',
        need: 'Vraiment nécessaires',
        few: 'Plans trop petits',
        k: 'Pilotes'
      },
      lab: { x: 'Nombre prévu de plantes par groupe', y: 'Laboratoires', need: 'vraiment nécessaires', few: 'trop petit', ok: 'assez grand' },
      q: 'Un pilote de 5 plantes donne un écart-type de 3 cm. Combien de plantes par groupe pourrait-il vous falloir, si vous tenez compte de l’incertitude de ce 3 ?',
      o: ['Entre 30 et 45', 'Entre 14 et 293', 'Exactement 37'],
      a: 1,
      why: 'Un écart-type tiré de cinq plantes est lui-même une estimation très vague : tout de 1,8 à 8,6 cm est compatible.',
      tries: [
        'Faites quelques pilotes un à un, et regardez le plan monter et descendre.',
        'Faites 500 pilotes de 5 plantes. Combien de laboratoires prévoient une expérience trop petite ?',
        'Quelle taille doit avoir le pilote pour que les plans s’approchent de la vérité ?',
        'Que feriez-vous au lieu d’un plus grand pilote ?'
      ],
      find: 'Après un pilote de cinq plantes, les tailles prévues vont de quelques plantes à plus de cent, et plus de la moitié des laboratoires en prévoient trop peu. Il faut un pilote à peu près aussi grand que la vraie expérience pour se fier à son écart-type. Utilisez donc un pilote pour voir si votre protocole fonctionne. Pour l’écart-type, combinez les expériences antérieures et la littérature, et montrez toujours ce que devient la taille d’échantillon si vous vous trompez d’un quart.'
    },
    '18.3': {
      tab: 'Plans',
      title: 'Le seul repas gratuit de ce cours',
      lead: 'Une question, une différence, un niveau de bruit, et sept plans d’expérience. Combien de plantes chacun coûte-t-il pour une puissance de 80% ?',
      params: {
        d: 'Différence à détecter (cm)',
        sd: 'Écart-type entre plantes (cm)',
        r: 'Corrélation au sein d’une paire',
        sh: 'Part de la variance entre étagères (%)',
        icc: 'Part de la variance entre pots (%)',
        m: 'Plantules par pot'
      },
      reads: {
        two: 'Deux groupes : plantes par groupe',
        paired: 'Paires',
        block: 'Étagères, avec deux plantes chacune',
        nested: 'Pots par groupe',
        worth: 'Ce que valent ensemble les plantules d’un pot'
      },
      lab: {
        x: 'Plantes dans toute l’expérience',
        two: 'Deux groupes indépendants',
        paired: 'Paires : deux boutures d’une même plante',
        block: 'Blocs : les deux traitements sur chaque étagère',
        main: 'Factoriel 2 × 2, effets principaux',
        multi: 'Deux traitements contre un témoin',
        nested: 'Plusieurs plantules dans un pot',
        inter: 'Factoriel 2 × 2, interaction',
        ref: 'la référence',
        own: 'une autre question : un effet dépend-il de l’autre ?'
      },
      q: 'Deux groupes indépendants demandent 74 plantes. Vous utilisez des paires de boutures qui se ressemblent (corrélation 0,7). Combien de plantes vous faut-il maintenant ?',
      o: ['Environ 26', 'Environ 52', 'Toujours 74'],
      a: 0,
      why: 'Ce que les deux boutures ont en commun disparaît de la comparaison. Il ne reste que la variation au sein d’une paire.',
      tries: [
        'Baissez la corrélation au sein des paires. À partir de quelle valeur les paires n’économisent-elles plus rien ?',
        'Portez le nombre de plantules par pot de 5 à 100. Combien de pots cela économise-t-il ?',
        'Réglez la part de la variance entre pots sur 0, puis sur 100%. Quand une plantule vaut-elle autant qu’un pot ?',
        'Comparez les effets principaux à l’interaction. Combien de fois plus de plantes l’interaction demande-t-elle ?'
      ],
      find: 'La même question coûte 74 plantes en deux groupes, 44 en blocs et 26 en paires, car paires et blocs retirent une variation que vous pouvez reconnaître d’avance. Un plan factoriel répond à deux questions pour le prix d’une, mais une interaction de même taille demande environ quatre fois plus de plantes. Plus de plantules dans le même pot aident un peu au début, et bientôt presque plus : cent d’entre elles valent moins que quatre plantes indépendantes quand un quart de la variance se situe entre les pots. Avant d’acheter plus de plantes, cherchez donc un meilleur plan.'
    },
    '18.4': {
      tab: 'Poissons ou mesures',
      title: 'Plus de mesures ne font pas plus de poissons',
      lead: 'Un médicament abaisse la fréquence cardiaque de poissons-zèbres. Les poissons coûtent cher et les mesures presque rien : pourquoi ne pas mesurer très souvent quelques poissons ?',
      params: {
        f: 'Poissons par groupe',
        k: 'Mesures par poisson',
        d: 'Effet du médicament (battements par minute)',
        sf: 'Écart-type entre poissons',
        sr: 'Écart-type entre mesures d’un poisson'
      },
      acts: { sim: 'Réaliser 200 expériences' },
      reads: {
        pw: 'Puissance',
        sim: 'Significatives dans la simulation',
        tot: 'Mesures en tout',
        top: 'Puissance avec une infinité de mesures par poisson',
        more: 'Puissance avec un poisson de plus par groupe'
      },
      lab: { x: 'Mesures par poisson', y: 'Puissance', you: '{f} poissons par groupe (les vôtres)', others: 'autres nombres de poissons', sim: 'expériences simulées' },
      q: 'Trois poissons par groupe, dix mesures chacun. Vous passez à quarante mesures par poisson. Que devient la puissance ?',
      o: ['Elle devient environ quatre fois plus grande', 'Il double', 'Il change à peine'],
      a: 2,
      why: 'Plus de mesures vous en disent plus sur ces six poissons. Elles ne disent rien de la différence entre poissons.',
      tries: [
        'Augmentez le nombre de mesures pour trois poissons. Où la courbe s’arrête-t-elle ?',
        'Ajoutez maintenant plutôt des poissons. Combien en faut-il pour 80% ?',
        'Réalisez 200 expériences, et comparez le résultat à la courbe. Puis recommencez. De combien cela varie-t-il ?',
        'Réglez l’écart-type entre poissons sur 0. Les mesures aident-elles maintenant ? Quand serait-ce réaliste ?'
      ],
      find: 'Trois poissons par groupe ont une puissance d’environ 24%, que vous preniez dix mesures ou quarante. Chaque ligne devient vite plate, et seuls des poissons en plus vous portent à la ligne suivante : dix par groupe mènent à environ 80%. Vous trouvez le même nombre par simulation : laissez l’ordinateur faire l’expérience quelques centaines de fois, et comptez combien de fois il trouve l’effet. Cela marche pour tout plan, même sans formule. Et si vous ne pouvez pas écrire comment simuler votre expérience, vous n’êtes pas prêt à la faire.'
    },
    '18.5': {
      tab: 'Vainqueur maudit',
      title: 'Significatif, et bien trop grand',
      lead: 'Cinq mille laboratoires étudient le même engrais. Le vrai effet est le même pour tous, mais les expériences sont petites. Comme une revue qui préfère les résultats positifs, nous regardons les significatives.',
      params: { n: 'Plantes par groupe', d: 'Vraie différence (cm)' },
      acts: { again: 'Confier l’étude à 5 000 autres laboratoires' },
      reads: {
        pw: 'Études significatives',
        all: 'Estimation moyenne, toutes les études',
        sig: 'Estimation moyenne, études significatives',
        ex: 'Estimation significative face à la vérité',
        plan: 'Plantes par groupe dans une suite planifiée là-dessus',
        pw2: 'Vraie puissance de cette suite'
      },
      lab: { x: 'Différence estimée (cm)', y: 'Études', true: 'la vérité', yes: 'significatif', no: 'non significatif', mean: 'moyenne des significatives' },
      q: 'La vraie différence est de 2 cm, et chaque laboratoire utilise 10 plantes par groupe. Que trouvent en moyenne les études significatives ?',
      o: ['Environ 2 cm', 'Moins de 2 cm', 'Environ 3,5 cm'],
      a: 2,
      why: 'Avec si peu de plantes, une différence de 2 cm ne suffit pas pour devenir significative. Seuls les laboratoires chanceux passent le filtre.',
      tries: [
        'Comparez la moyenne de toutes les études à celle des significatives.',
        'Portez le nombre de plantes à 37, puis à 100. Que devient l’exagération ?',
        'Avec 4 plantes par groupe : certains laboratoires trouvent-ils un effet significatif dans le mauvais sens ?',
        'Vous planifiez une suite d’après une estimation significative tirée d’une petite étude. Quelle est votre vraie chance de succès ?'
      ],
      find: 'Toutes ensemble, les études ont raison en moyenne. Mais avec 10 plantes par groupe, les significatives annoncent environ 3,5 cm quand la vérité est 2 cm, et presque aucune ne trouve la bonne taille. C’est la malédiction du vainqueur : à faible puissance, être significatif et être juste ne vont guère ensemble. Planifiez une nouvelle étude sur une telle estimation : vous prenez 13 plantes par groupe, pour une vraie puissance d’environ 37%. L’effet « ne se réplique pas », et pourtant personne n’a triché. Avec assez de puissance, la malédiction disparaît.'
    },
    '18.6': {
      tab: 'Après coup',
      title: 'La valeur p sous un autre costume',
      lead: 'Votre résultat n’est pas significatif, et un relecteur demande la « puissance observée » : la puissance, calculée à partir de la différence et de l’écart-type que vous avez trouvés. Qu’ajoute ce nombre ?',
      params: { d: 'Vraie différence (cm)', n: 'Plantes par groupe' },
      acts: { one: 'Une étude', many: '50 études', again: 'Recommencer' },
      reads: { p: 'Valeur p de la dernière étude', o: 'Sa puissance observée', real: 'Vraie puissance', ci: 'Intervalle à 95% de la différence', n: 'Études' },
      lab: { x: 'valeur p', y: 'Puissance observée', real: 'vraie puissance', last: 'la dernière étude' },
      q: 'Une étude donne exactement p = 0,05. Quelle est sa puissance observée ?',
      o: ['Environ 5%', 'Environ 50%', 'Environ 80%', 'Impossible à dire'],
      a: 1,
      why: 'La puissance observée se calcule avec les mêmes nombres que la valeur p. À chaque p sa puissance observée, et pour p = 0,05 elle vaut environ 50%.',
      tries: [
        'Faites 50 études. L’une d’elles quitte-t-elle la courbe ?',
        'Regardez les études avec p au-dessus de 0,05. Jusqu’où monte leur puissance observée ?',
        'Comparez la puissance observée à la vraie. L’une vous apprend-elle quelque chose sur l’autre ?',
        'Regardez l’intervalle d’une étude non significative. Que peut-il exclure ?'
      ],
      find: 'Toutes les études sont sur une même courbe. Si vous connaissez p, vous connaissez la puissance observée : elle n’ajoute rien. Un résultat non significatif a toujours une puissance observée inférieure à 50% environ, quelle que soit la vraie, et le calcul « expliquera » donc tout résultat négatif par un manque de puissance. Pour savoir ce qu’une étude terminée pouvait exclure, regardez l’intervalle. S’il va de −0,3 à 0,4 cm, il n’y a pas d’effet important. S’il va de −3 à 4 cm, vous avez appris très peu.'
    },
    '19.1': {
      tab: 'Le test du canard',
      title: 'Un bon test, un canard positif, et sans doute en bonne santé',
      lead: 'Vous dépistez la grippe aviaire chez des canards sauvages. Le test trouve 90% des oiseaux infectés, et il est négatif à juste titre chez 95% des oiseaux sains. Vous attrapez un canard, et son test est positif. À quel point êtes-vous sûr qu’il est infecté ? Ne calculez pas, comptez.',
      params: { prev: 'Canards infectés dans la région (%)', sens: 'Canards infectés au test positif (%)', spec: 'Canards sains au test négatif (%)' },
      acts: { next: 'Tester à nouveau les positifs', first: 'Retour au premier test' },
      reads: {
        prior: 'Infectés, avant ce test',
        pos: 'Tests positifs parmi 1 000 canards',
        post: 'Infecté, si le test est positif',
        npv: 'Sain, si le test est négatif',
        fa: 'Fausses alertes parmi les tests positifs'
      },
      lab: {
        pic: '1 000 canards',
        flock: '1 000 canards, dont {q} sont infectés.',
        again: 'Test {t} : 1 000 canards positifs chaque fois jusqu’ici. Parmi eux, {q} sont infectés.',
        tp: 'infectés, positifs : {n}',
        fn: 'infectés, mais manqués : {n}',
        fp: 'sains, mais positifs : {n}',
        tn: 'sains, négatifs : {n}'
      },
      q: 'Parmi tous les canards, 2% sont infectés. Le test du vôtre est positif. Quelle est la probabilité qu’il soit infecté ?',
      o: ['Environ 90%', 'Environ 95%', 'Environ 27%'],
      a: 2,
      why: 'Sur 1 000 canards, 18 sont infectés et positifs, et 49 sont sains et positifs. Donc 18 sur 67.',
      tries: [
        'Comptez les canards colorés : combien d’orange, et combien de bleus ?',
        'Testez à nouveau les positifs. À quel point êtes-vous sûr après le second test ?',
        'Et si 20% des canards sont infectés, comme lors d’une épidémie ? Et 0,1% ?',
        'Vous pouvez améliorer une chose : trouver plus de canards infectés, ou donner moins de fausses alertes. Qu’est-ce qui aide le plus quand l’infection est rare ?'
      ],
      find: 'Le test est bon, mais l’infection est rare. Il y a donc bien plus de canards sains qui peuvent donner une fausse alerte que d’infectés qui peuvent en donner une vraie. « Quelle est la probabilité d’un test positif, si le canard est infecté ? » (90%) et « Quelle est la probabilité d’une infection, si le test est positif ? » (27%) sont deux questions différentes. Pour passer de l’une à l’autre, il vous faut l’a priori : ce que vous saviez avant le test. Après un second test positif, on arrive à 87%, à condition que les deux tests se trompent indépendamment l’un de l’autre : l’a posteriori d’aujourd’hui est l’a priori de demain.'
    },
    '19.2': {
      tab: 'A priori et données',
      title: 'Deux personnes, les mêmes graines',
      lead: 'Un nouveau lot de graines : vous en semez dix, et six germent. Le fournisseur dit que c’est d’habitude environ 80%. Un sceptique ne croit rien au départ. Que doit penser chacun maintenant ?',
      params: { c: 'Germination que vous attendez au départ', w: 'À quel point êtes-vous sûr ? Vaut autant de graines antérieures', th: 'Seuil : le taux doit dépasser' },
      acts: { ten: 'En semer 10 de plus', hundred: 'En semer 100 de plus', again: 'Prendre un autre lot' },
      reads: {
        data: 'Germées jusqu’ici',
        ea: 'Meilleure estimation du sceptique',
        eb: 'Votre meilleure estimation',
        ci: 'Votre intervalle de crédibilité à 95%',
        pa: 'Au-dessus du seuil, dit le sceptique',
        pb: 'Au-dessus du seuil, dites-vous'
      },
      lab: { x: 'Taux de germination', y: 'Plausibilité', flat: 'le sceptique', own: 'vous', prior: 'en tirets : avant les données', data: 'les données seules' },
      q: 'Les deux ne sont pas d’accord après 10 graines. Que se passe-t-il après quelques centaines ?',
      o: ['Ils restent en désaccord, car leurs a priori diffèrent', 'Ils finissent proches l’un de l’autre', 'Le sceptique gagne toujours'],
      a: 1,
      why: 'L’a posteriori est un compromis entre l’a priori et les données. Avec beaucoup de données, l’a priori ne compte presque plus.',
      tries: [
        'Semez-en plusieurs fois 10 de plus, puis 100. Quand les deux courbes se rejoignent-elles ?',
        'Donnez à l’a priori la valeur de 200 graines. Combien de données faut-il maintenant pour vous faire changer d’avis ?',
        'Soyez très sûr d’une chose fausse : attendez 0,1. Que dit votre courbe après 10 graines, et après 300 ?',
        'Déplacez le seuil. « La probabilité que le taux dépasse 50% » : une méthode précédente avait-elle le droit de dire cela ?'
      ],
      find: 'L’a priori et les données comptent chacun selon l’information qu’ils portent. Après dix graines, l’a priori qui en vaut vingt mène encore. Après cent, les données prennent le dessus, et les deux courbes se confondent presque. Le résultat n’est pas un nombre mais toute une distribution, et vous pouvez lui demander ce que vous voulez : le sceptique donne une probabilité d’environ 73% que plus de la moitié des graines germent. Seul celui qui est tout à fait sûr d’avance ne peut être atteint par aucune donnée.'
    },
    '19.3': {
      tab: 'Plus de 2 cm ?',
      title: 'La question que pose un producteur',
      lead: 'Encore l’engrais du module 4, sur les mêmes plantes. Le producteur ne demande pas une valeur p, mais la probabilité que le gain dépasse 2 cm, car c’est ce qu’il faut pour couvrir les frais.',
      params: { s0: 'Largeur de l’a priori (écart-type, cm)', m0: 'Centre de l’a priori (cm)', n: 'Plantes par groupe', th: 'Gain dont vous avez besoin (cm)' },
      acts: { again: 'Répéter l’expérience' },
      reads: {
        est: 'Estimation d’après les données seules',
        ci: 'Intervalle de confiance à 95%',
        med: 'Estimation bayésienne',
        cr: 'Intervalle de crédibilité à 95%',
        any: 'Probabilité d’un gain quelconque',
        th: 'Probabilité du gain nécessaire'
      },
      lab: { x: 'Effet de l’engrais (cm)', y: 'Plausibilité', prior: 'a priori : avant les données', data: 'les données', post: 'a posteriori : après les données' },
      q: 'Avec un a priori doux, comment l’intervalle bayésien se compare-t-il à l’intervalle de confiance ?',
      o: ['Il est bien plus étroit', 'Il est presque le même', 'Il est bien plus large'],
      a: 1,
      why: 'Avec des données raisonnables et un a priori doux, les nombres diffèrent à peine. Ce qui diffère, c’est ce que vous avez le droit d’en dire.',
      tries: [
        'Réglez la largeur de l’a priori sur 1 cm : un sceptique qui ne croit pas aux grands effets. Que devient l’estimation ?',
        'Réglez-la sur 50 cm. Quelque chose change-t-il par rapport à 5 cm ?',
        'Faites passer le gain nécessaire de 0 à 4 cm, et suivez la probabilité.',
        'Prenez 4 plantes par groupe, puis 100. Quand l’a priori compte-t-il ?'
      ],
      find: 'L’a priori doux et le très large donnent presque la même réponse que le module 4 : environ 1,1 à 4,3 cm. Mais vous pouvez dire à présent que le vrai effet s’y trouve avec une probabilité de 95%, étant donné ce modèle et cet a priori, et qu’un gain de plus de 2 cm a une probabilité d’environ 81%. Le sceptique, avec un a priori de 1 cm, arrive à 1,6 cm. « Cela marche » est donc une conclusion robuste, et « cela donne plus de 2 cm » ne l’est pas. Refaites toujours l’analyse avec un autre a priori raisonnable. Si la conclusion change, les données ne suffisent pas à trancher.'
    },
    '19.4': {
      tab: 'Un a priori têtu',
      title: 'L’a priori qui a fait l’expérience',
      lead: 'Un groupe croit fermement à son stimulant de croissance et part donc d’un a priori étroit autour de 3 cm. L’argent manque : quatre plantes par groupe. En réalité, le produit ne fait rien. Laissez mille groupes pareils faire l’expérience.',
      params: { m0: 'Ce qu’ils croient au départ (cm)', s0: 'Avec quelle fermeté : largeur de l’a priori (écart-type, cm)', n: 'Plantes par groupe', d: 'Effet réel (cm)' },
      acts: { again: '1 000 autres groupes' },
      reads: {
        w: 'Part des données dans la réponse',
        pw: 'Part de l’a priori dans la réponse',
        yes: 'Groupes sûrs à 95% au moins que cela marche',
        weak: 'Idem, avec un a priori doux',
        d: 'Vrai effet'
      },
      lab: {
        x: 'Effet (cm)',
        x2: 'Estimation (cm)',
        one: 'Le premier groupe',
        all: 'Les 1 000 groupes',
        prior: 'a priori',
        data: 'données',
        post: 'a posteriori',
        true: 'la vérité'
      },
      q: 'Le produit ne fait rien. Combien des mille groupes enthousiastes finissent sûrs à 95% au moins qu’il marche ?',
      o: ['Environ 5%', 'Environ la moitié', 'Tous'],
      a: 2,
      why: 'Avec quatre plantes par groupe, les données n’apportent que 10% de la réponse. Le reste, c’est l’a priori qui se parle à lui-même.',
      tries: [
        'Comparez l’a priori à l’a posteriori du premier groupe. Qu’ont-ils appris de l’expérience ?',
        'Donnez-leur plus de plantes. Combien en faut-il avant que la vérité ait une chance ?',
        'Élargissez l’a priori à 2 ou 3 cm, avec quatre plantes. Combien de groupes se laissent tromper ?',
        'Inversez : un vrai effet de 3 cm, et un groupe qui croit fermement à 0. Que concluent-ils ?'
      ],
      find: 'Chacun des groupes enthousiastes est sûr d’un produit qui ne fait rien, et aucun résultat n’aurait pu les faire changer d’avis. Ce n’est pas une expérience, mais une croyance décorée. Avec un a priori doux, seuls quelques pour cent se laissent tromper. Même avec 128 plantes par groupe, l’a priori étroit fait encore des dégâts. La parade n’est pas d’éviter les a priori mais de les montrer : tracez l’a priori et l’a posteriori dans la même figure. S’ils se ressemblent, les données ne vous ont rien appris.'
    },
    '19.5': {
      tab: 'Marche au hasard',
      title: 'Comment marcher jusqu’à l’a posteriori',
      lead: 'Pour la plupart des modèles, personne ne peut écrire l’a posteriori. Un ordinateur le trouve en marchant. Il propose un pas au hasard. Le nouvel endroit est-il plus plausible ? Il y va. Moins plausible ? Il y va parfois. Ici, la marche cherche le taux de germination, après 6 graines sur 10.',
      params: { st: 'Taille des pas (écart-type)' },
      acts: { one: 'Un pas', some: '100 pas', many: '5 000 pas', again: 'Recommencer' },
      reads: { n: 'Pas', acc: 'Propositions acceptées', walk: 'Taux au-dessus de 50%, selon la marche', exact: 'Taux au-dessus de 50%, exact' },
      lab: {
        step: 'Pas (les 300 derniers)',
        x: 'Taux de germination',
        hist: 'Où la marche est passée',
        walk: 'la marche',
        exact: 'l’a posteriori exact',
        start: 'La marche part d’un endroit absurde : 5%. Faites un pas.',
        up: 'Le nouvel endroit est plus plausible : la marche y va.',
        lucky: 'Le nouvel endroit est moins plausible (rapport {r}), mais la marche y va quand même.',
        stay: 'Le nouvel endroit est moins plausible (rapport {r}), et cette fois la marche reste où elle est.'
      },
      q: 'Pourquoi la marche accepte-t-elle parfois un endroit moins plausible ?',
      o: ['Sinon elle monterait au sommet et y resterait', 'Pour gagner du temps', 'Par erreur'],
      a: 0,
      why: 'Nous ne voulons pas seulement la valeur la plus plausible. Nous les voulons toutes, chacune aussi souvent qu’elle le mérite.',
      tries: [
        'Avancez pas à pas depuis le début. Quand la marche quitte-t-elle l’endroit absurde ?',
        'Faites 5 000 pas, et comparez les barres à la courbe.',
        'Choisissez des pas minuscules de 0,01, et recommencez avec 100 pas. Qu’est-ce qui ne va pas ?',
        'Choisissez des pas énormes de 2. Combien de propositions sont acceptées, et à quoi ressemble la marche ?'
      ],
      find: 'Après assez de pas, la marche est passée partout dans la bonne proportion, et il suffit de compter : la part des pas au-dessus de 50% est la probabilité que vous cherchiez. Avec des pas minuscules, presque tout est accepté, mais la marche rampe, et il lui faut très longtemps pour voir tout le paysage. Avec des pas énormes, elle reste presque toujours sur place. C’est pourquoi vous vérifiez que l’ordinateur a fini son travail : plusieurs marches indépendantes doivent raconter la même histoire (Rhat proche de 1), et il faut assez de pas efficaces (n_eff).'
    },
    own: {
      describe: {
        tab: 'Décrire une variable',
        title: 'À quoi ressemble-t-elle ?',
        lead: 'Regardez avant de calculer. Y a-t-il un seul pic, une queue, une valeur qui n’a rien à faire là ?',
        need: 'Demande une colonne de nombres',
        roles: { y: 'Variable' },
        params: { bins: 'Nombre de barres', scale: 'Échelle' },
        opts: { scale: { raw: 'D’origine', log: 'Logarithme' } },
        reads: { n: 'Valeurs', mean: 'Moyenne', median: 'Médiane', sd: 'Écart-type', iqr: 'Écart interquartile', range: 'De la plus petite à la plus grande' },
        mind: 'Une moyenne éloignée de la médiane signale une asymétrie ou des valeurs aberrantes. Donnez alors la médiane et l’écart interquartile, ou travaillez avec des logarithmes. S’il y a deux pics, aucun nombre unique ne décrit vos données.'
      },
      compare: {
        tab: 'Comparer des groupes',
        title: 'Les groupes diffèrent-ils ?',
        lead: 'Chaque point est une ligne de votre tableau. L’intervalle dit quelle pourrait être la différence entre les moyennes.',
        need: 'Demande une colonne de nombres et une colonne de groupes',
        roles: { y: 'Variable', g: 'Groupes' },
        params: { scale: 'Échelle' },
        opts: { scale: { raw: 'D’origine', log: 'Logarithme' } },
        reads: { diff: 'Différence entre les moyennes', t: 'Test t (Welch), p', w: 'Mann-Whitney, p', f: 'ANOVA', k: 'Kruskal-Wallis, p' },
        mind: 'Ces tests traitent chaque ligne comme un autre individu. Y a-t-il plusieurs lignes par animal, plante ou personne ? Choisissez alors « Mesures répétées ». Et la différence est-elle assez grande pour compter ? Aucun test ne répond à cela pour vous.'
      },
      shuffle: {
        tab: 'Mélangez les étiquettes',
        title: 'Et si les étiquettes ne voulaient rien dire ?',
        lead: 'Vous mélangez les étiquettes des groupes sur vos propres valeurs et voyez quelle différence produit le hasard.',
        need: 'Demande une colonne de nombres et une colonne à deux groupes',
        roles: { y: 'Variable', g: 'Deux groupes' },
        acts: { one: 'Mélanger une fois', many: 'Mélanger 1000 fois' },
        reads: { d: 'Votre différence entre les moyennes', k: 'Mélanges', pp: 'Part au moins aussi loin de zéro (p)' },
        mind: 'Ni formule ni distribution normale, mais une hypothèse quand même : que les lignes soient indépendantes les unes des autres.'
      },
      boot: {
        tab: 'Bootstrap',
        title: 'Quelle est l’incertitude de votre nombre ?',
        lead: 'Vous tirez de nouveaux échantillons de vos propres données et voyez combien le résultat varie.',
        need: 'Demande une colonne de nombres',
        roles: { y: 'Variable' },
        params: { stat: 'Que voulez-vous savoir ?' },
        opts: { stat: { median: 'Médiane', mean: 'Moyenne', sd: 'Écart-type', iqr: 'Écart interquartile' } },
        acts: { one: 'Tirer un échantillon', many: 'Tirer 1000 échantillons' },
        reads: { obs: 'Dans vos données', b: 'Échantillons tirés', se: 'Erreur standard', ci: 'Intervalle à 95%' },
        mind: 'Le bootstrap ne connaît que ce qui est dans votre échantillon. Avec moins de 20 valeurs environ, l’intervalle est trop étroit, et un échantillon biaisé reste biaisé.'
      },
      relate: {
        tab: 'Relier deux nombres',
        title: 'Vont-ils de pair ?',
        lead: 'Une droite à travers vos propres points, avec sa pente, et les résidus qui disent si la droite a un sens.',
        need: 'Demande deux colonnes de nombres',
        roles: { x: 'Horizontal (x)', y: 'Vertical (y)' },
        params: { scale: 'Échelle', show: 'Montrer' },
        opts: { scale: { raw: 'D’origine', log: 'Logarithme des deux' }, show: { line: 'La droite', resid: 'Les résidus' } },
        reads: {
          r: 'Corrélation de Pearson',
          rho: 'Corrélation de Spearman',
          slope: 'Pente (intervalle à 95%)',
          int: 'Ordonnée à l’origine',
          p: 'Valeur p de la pente',
          r2: 'R²',
          sw: 'Résidus normaux ? Shapiro-Wilk, p',
          bp: 'Dispersion égale ? Breusch-Pagan, p'
        },
        mind: 'Une corrélation n’est pas une cause, une courbe demande plus qu’une droite, et hors du domaine de vos points la droite est une supposition.'
      },
      counts: {
        tab: 'Relier deux catégories',
        title: 'Les deux catégories sont-elles liées ?',
        lead: 'Vous comptez combien de fois chaque combinaison apparaît, et vous comparez avec ce que vous attendriez si les deux n’avaient rien à voir l’une avec l’autre.',
        need: 'Demande deux colonnes de catégories',
        roles: { g: 'Lignes', h: 'Colonnes' },
        reads: { x: 'Khi-deux', p: 'valeur p', fi: 'Test exact de Fisher, p', low: 'Plus petit effectif attendu' },
        mind: 'Chaque individu ne peut être compté qu’une fois. Si un effectif attendu est sous 5 environ, fiez-vous au test exact de Fisher et non au test du khi-deux.'
      },
      yesno: {
        tab: 'Oui ou non',
        title: 'À quelle valeur cela bascule-t-il ?',
        lead: 'La probabilité d’un oui suit une courbe en S. C’est une régression logistique sur vos propres données.',
        need: 'Demande une colonne de nombres et une colonne à deux réponses',
        roles: { x: 'Variable explicative (x)', y: 'Oui ou non' },
        acts: { turn: 'Inverser oui et non' },
        reads: { or: 'Rapport de cotes par unité de x (intervalle à 95%)', p: 'valeur p', half: 'La moitié dit oui à' },
        mind: 'Un rapport de cotes multiplie la cote, pas la probabilité. Et regardez ce que vaut une unité de x : un rapport de cotes par millimètre est plus proche de 1 qu’un rapport par centimètre.'
      },
      survival: {
        tab: 'Temps jusqu’à l’événement',
        title: 'Combien de temps faut-il ?',
        lead: 'Une courbe de Kaplan-Meier de vos propres données, avec les individus à qui rien n’est encore arrivé.',
        need: 'Demande une colonne de temps et une colonne qui dit si l’événement a eu lieu',
        roles: { t: 'Temps', e: 'Est-ce arrivé ?', g: 'Groupes' },
        params: { band: 'Bande à 95%' },
        opts: { band: { no: 'Non', yes: 'Oui' } },
        acts: { turn: 'Inverser oui et non' },
        reads: { ev: 'Événements', lr: 'Test du log-rank, p', hr: 'Rapport de risques, deuxième groupe contre le premier' },
        mind: 'Gardez dans le tableau les individus à qui rien n’est arrivé, avec le dernier jour où vous les avez vus. S’ils sont partis parce qu’ils allaient mal, la courbe est trop optimiste.'
      },
      repeat: {
        tab: 'Mesures répétées',
        title: 'Individus ou mesures ?',
        lead: 'Plusieurs mesures par individu : que se passe-t-il si vous les comptez toutes, et si vous faites les choses correctement ?',
        need: 'Demande une colonne de nombres, une colonne à deux groupes et une colonne qui dit de quel individu il s’agit',
        roles: { y: 'Variable', g: 'Deux groupes', id: 'Individu' },
        reads: {
          n: 'Mesures / individus',
          naive: 'Chaque mesure compte',
          honest: 'Chaque individu compte',
          est: 'Différence (intervalle à 95%)',
          sd: 'Écart-type entre / dans les individus'
        },
        mind: 'Plus de mesures rendent chaque individu plus précis, mais ne vous donnent pas plus d’individus.'
      },
      twoway: {
        tab: 'Deux facteurs',
        title: 'Un effet dépend-il de l’autre ?',
        lead: 'Deux facteurs à deux niveaux chacun. Des lignes parallèles signifient que chacun fait son travail quoi que fasse l’autre.',
        need: 'Demande une colonne de nombres et deux colonnes à deux groupes chacune',
        roles: { y: 'Variable', g: 'Premier facteur (lignes)', h: 'Deuxième facteur (horizontal)' },
        reads: { int: 'Interaction', a: 'Premier facteur', b: 'Deuxième facteur' },
        mind: 'Lisez d’abord l’interaction. Si elle compte, « l’ » effet d’un facteur n’existe pas : dites ce qu’il fait à chaque niveau de l’autre.'
      },
      many: {
        tab: 'Beaucoup de variables',
        title: 'La meilleure vue de toutes vos variables',
        lead: 'Analyse en composantes principales (ACP) de votre propre tableau. Chaque point est une ligne.',
        need: 'Demande au moins trois colonnes de nombres',
        roles: { v: 'Variables', g: 'Couleur' },
        params: { sc: 'Mettre les variables à l’échelle' },
        opts: { sc: { yes: 'Oui', no: 'Non' } },
        reads: { p1: 'PC1 montre', p2: 'PC1 et PC2 ensemble', n: 'Lignes × variables' },
        mind: 'Laissez de côté les colonnes qui ne sont qu’une étiquette, comme un numéro de ligne. Les groupes que vous voyez ici sont une idée, pas une preuve. Colorez aussi selon le lot ou le jour, avant de croire à de la biologie.'
      }
    }
  }
};
