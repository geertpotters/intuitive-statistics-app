/* French texts of the parts around the experiments: teaching mode, test guide, your data, exercises. */
Object.assign(LANG.fr.ui, {
  menu: 'Menu',
  nav: { home: 'Modules', guide: 'Quel test ?', data: 'Vos données', exercises: 'Exercices' },
  withown: 'Essayer avec vos propres données',
  work: 'Exercices du module {n}',
  teach: { open: 'Mode cours', ask: 'Question', qr: 'Code QR', full: 'Plein écran', close: 'Fermer', scan: 'Scannez pour ouvrir cette expérience avec ces réglages.' },
  share: {
    title: 'Lien et code QR',
    what: 'Qui ouvre ce lien voit la même expérience, avec vos réglages et les mêmes nombres aléatoires. Les points déplacés à la main ne sont pas inclus.',
    big: 'Ouvrir en mode cours',
    lang: 'Langue :',
    own: 'celle du lecteur',
    copy: 'Copier le lien',
    svg: 'Enregistrer en SVG (pour l’impression)',
    png: 'Enregistrer en PNG',
    close: 'Fermer'
  }
});
LANG.fr.guide = {
  title: 'Quel test utiliser ?',
  lead: 'Partez de votre plan et de vos données. Quelques réponses vous mènent à une méthode, aux expériences qui l’expliquent et au code R.',
  check: 'À vérifier d’abord',
  other: 'Si cela ne convient pas',
  see: 'Voir comment cela marche',
  own: 'Essayer sur vos propres données',
  code: 'En R',
  names: 'Remplacez my_data et les noms de colonnes (y, x, group, individual) par les vôtres.',
  clear: 'Recommencer',
  ask: {
    aim: 'Que voulez-vous faire ?',
    cwhat: 'Qu’avez-vous mesuré sur chaque individu ?',
    rwhat: 'Que voulez-vous expliquer ou prédire ?',
    factors: 'Combien de facteurs comparez-vous à la fois ?',
    nrep: 'Combien de mesures avez-vous par individu ?',
    trep: 'Combien de mesures avez-vous par individu ?',
    groups: 'Combien de groupes comparez-vous ?',
    shape2: 'À quoi ressemblent les mesures dans les groupes ?',
    shape3: 'À quoi ressemblent les mesures dans les groupes ?',
    pshape: 'À quoi ressemblent les différences au sein des paires ?',
    crep: 'Combien de réponses avez-vous par individu ?',
    cells: 'Quels sont les plus petits effectifs que vous attendriez dans votre tableau ?',
    corep: 'Combien de comptages avez-vous par individu ?',
    spread: 'De combien les comptages varient-ils ?',
    raim: 'Que voulez-vous dire des deux variables ?',
    line: 'À quoi ressemble la relation ?',
    rrep: 'Combien de mesures avez-vous par individu ?',
    npred: 'Avec combien de variables prédisez-vous ?',
    curve: 'À quoi ressemble la relation ?',
    lrep: 'Combien de réponses avez-vous par individu ?'
  },
  hint: {
    factors: 'Un facteur est ce que vous faites varier ou ce qui vous sert à trier, comme le traitement, le sexe ou la température.',
    nrep: 'Un individu est ce qui a reçu le traitement de façon indépendante : une plante, un aquarium, un patient. Dix mesures d’un poisson sont dix mesures d’un seul individu.',
    trep: 'Un individu est ce qui a reçu le traitement de façon indépendante : une plante, un aquarium, un patient.',
    shape2: 'Représentez-les. Avec 30 ou plus par groupe, le test t supporte bien l’asymétrie.',
    shape3: 'Représentez les résidus. Un test formel de normalité ne remplace pas le regard.',
    crep: 'Plusieurs réponses viennent-elles du même animal, de la même plante ou de la même personne ?',
    corep: 'Plusieurs comptages viennent-ils du même animal, de la même parcelle ou de la même personne ?',
    cells: 'Effectif attendu : total de la ligne × total de la colonne / total général.',
    spread: 'Comparez, dans un groupe, la variance des comptages à leur moyenne.',
    rrep: 'Plusieurs points viennent-ils du même animal, de la même plante ou de la même personne ?',
    lrep: 'Plusieurs réponses viennent-elles du même animal, de la même plante ou de la même personne ?'
  },
  say: {
    aim: {
      compare: 'Comparer des groupes',
      relate: 'Relier un nombre à autre chose',
      many: 'Trouver un motif dans beaucoup de variables',
      plan: 'Prévoir combien d’individus il me faut'
    },
    cwhat: {
      number: 'Une mesure (longueur, poids, activité)',
      yesno: 'Oui ou non, ou une catégorie',
      count: 'Un comptage (colonies, parasites)',
      time: 'Le temps jusqu’à un événement'
    },
    rwhat: {
      number: 'Une mesure (longueur, poids, activité)',
      yesno: 'Oui ou non (mort ou vivant)',
      count: 'Un comptage (colonies, parasites)',
      time: 'Le temps jusqu’à un événement'
    },
    factors: { one: 'Un', two: 'Deux, et leur interaction' },
    nrep: { once: 'Un', pair: 'Deux : une dans chaque condition', more: 'Plus que cela' },
    trep: { once: 'Un', more: 'Plusieurs' },
    groups: { two: 'Deux', more: 'Trois ou plus' },
    shape2: { normal: 'À peu près normales', skew: 'Asymétriques, ou avec des valeurs aberrantes', odd: 'Je ne me fie ici à aucune formule' },
    shape3: { normal: 'À peu près normales', skew: 'Asymétriques, ou avec des valeurs aberrantes' },
    pshape: { normal: 'À peu près normales', skew: 'Asymétriques, ou avec des valeurs aberrantes' },
    crep: { once: 'Un', more: 'Plusieurs' },
    cells: { big: 'Tous d’environ 5 ou plus', small: 'Au moins un sous 5 environ' },
    corep: { once: 'Un', more: 'Plusieurs' },
    spread: { same: 'La variance est à peu près égale à la moyenne', wide: 'La variance est nettement plus grande que la moyenne' },
    raim: { strength: 'Avec quelle force elles vont de pair', predict: 'De combien y change avec x' },
    line: { straight: 'À peu près une droite', bent: 'Elle monte ou descend toujours, mais pas en ligne droite' },
    rrep: { once: 'Un', more: 'Plusieurs' },
    npred: { one: 'Un', more: 'Deux ou plus' },
    curve: { straight: 'À peu près une droite', power: 'Elle se courbe, et les deux variables couvrent plusieurs ordres de grandeur' },
    lrep: { once: 'Un', more: 'Plusieurs' }
  },
  leaf: {
    T: {
      name: 'Test t pour deux échantillons (Welch)',
      what: 'Il compare les moyennes de deux groupes séparés et donne la différence avec un intervalle. Rapportez les deux, et pas seulement la valeur p.',
      check: 'Chaque valeur vient d’un autre individu, et aucune valeur ne domine son groupe.',
      other: 'En cas de valeurs aberrantes nettes, comparez les rangs (Mann-Whitney). Si les mêmes individus figurent dans les deux groupes, utilisez le test t apparié.'
    },
    PT: {
      name: 'Test t apparié',
      what: 'Chaque individu est son propre témoin : la variation entre individus disparaît. Le test porte sur les différences.',
      check: 'Représentez les différences, pas les deux séries de mesures : ce sont les différences qui doivent paraître à peu près normales.',
      other: 'Si les différences sont asymétriques, utilisez le test des rangs signés de Wilcoxon. Avec plus de deux mesures par individu, utilisez un modèle mixte.'
    },
    PW: {
      name: 'Test des rangs signés de Wilcoxon',
      what: 'Le pendant du test t apparié, sur les rangs des différences. Une seule différence extrême ne peut pas prendre le dessus.',
      check: 'Les différences doivent se répartir à peu près également autour de leur milieu.',
      other: 'Si un logarithme rend les différences normales, le test t apparié sur les logarithmes donne un effet plus facile à rapporter.'
    },
    MW: {
      name: 'Test U de Mann-Whitney',
      what: 'Il compare les rangs de deux groupes séparés. Il répond à la question de savoir si les valeurs d’un groupe tendent à être plus élevées que celles de l’autre.',
      check: 'Chaque valeur vient d’un autre individu. Si les deux groupes diffèrent aussi par leur forme, ne parlez pas d’une différence entre médianes.',
      other: 'Avez-vous compté quelque chose ? Un modèle de comptage vous en dit plus : combien de fois plus.'
    },
    PERM: {
      name: 'Test de permutation',
      what: 'Vous mélangez les étiquettes des milliers de fois et voyez à quelle fréquence le hasard produit une différence aussi grande que la vôtre. Vous pouvez choisir vous-même la statistique, par exemple la médiane.',
      check: 'Les individus doivent être indépendants, car le mélange suppose que chaque étiquette aurait pu tomber sur n’importe lequel.',
      other: 'Si vous voulez savoir quelle est l’incertitude de votre estimation, et non s’il y a une différence, utilisez un intervalle bootstrap.'
    },
    ANOVA: {
      name: 'ANOVA, suivie de Tukey',
      what: 'L’ANOVA dit s’il y a une différence quelque part. Tukey dit quels groupes diffèrent, avec des intervalles corrigés pour le nombre de comparaisons.',
      check: 'Les résidus : pas de forte asymétrie, et à peu près la même dispersion dans tous les groupes.',
      other: 'En cas de dispersion inégale, oneway.test() fait ce que Welch fait pour deux groupes. En cas de valeurs aberrantes, utilisez le test de Kruskal-Wallis.'
    },
    KW: {
      name: 'Test de Kruskal-Wallis, suivi de tests par paires corrigés',
      what: 'Une ANOVA sur les rangs. Le premier test dit que les groupes ne sont pas tous pareils, le second quelles paires diffèrent.',
      check: 'Chaque valeur vient d’un autre individu. Avec très peu de valeurs par groupe, les rangs ne peuvent presque rien montrer.',
      other: 'Si un logarithme corrige l’asymétrie, une ANOVA sur les logarithmes est plus puissante, et ses effets sont plus faciles à expliquer.'
    },
    TWOWAY: {
      name: 'ANOVA à deux facteurs avec interaction',
      what: 'Elle pose trois questions à la fois : le premier facteur compte-t-il, le second compte-t-il, et l’effet de l’un dépend-il de l’autre ? Lisez d’abord cette dernière ligne.',
      check: 'Les résidus, comme dans une ANOVA ordinaire. Avez-vous autant d’individus dans chaque combinaison ? Sinon, l’ordre des facteurs commence à compter (types I, II et III).',
      other: 'Si l’interaction compte, comparez les niveaux d’un facteur dans chaque niveau de l’autre (effets simples).'
    },
    LMM: {
      name: 'Modèle mixte',
      what: 'Le modèle sait quelles mesures appartiennent au même individu. Vous les utilisez toutes, sans faire comme si elles étaient indépendantes.',
      check: 'Comptez les individus, pas les mesures. Avec moins de cinq individus environ par groupe, aucun modèle ne peut vous sauver.',
      other: 'Avec autant de mesures par individu, un test sur une moyenne par individu donne presque la même réponse, plus simplement.'
    },
    CHI: {
      name: 'Test du khi-deux',
      what: 'Il compare vos effectifs à ceux que vous attendriez si les deux catégories n’avaient rien à voir l’une avec l’autre.',
      check: 'Chaque individu figure dans une seule case. Tous les effectifs attendus sont d’environ 5 ou plus.',
      other: 'Si des effectifs attendus sont petits, utilisez le test exact de Fisher. Avec plus de variables explicatives, utilisez la régression logistique.'
    },
    FISHER: {
      name: 'Test exact de Fisher',
      what: 'Il pose la même question que le test du khi-deux, et marche aussi pour de petits effectifs.',
      check: 'Chaque individu figure dans une seule case.',
      other: 'Avec de grands effectifs, le test du khi-deux donne la même réponse plus vite.'
    },
    GLMM: {
      name: 'Régression logistique mixte',
      what: 'Un modèle pour oui ou non qui sait quelles réponses viennent du même individu. Les effets sont des rapports de cotes.',
      check: 'Le modèle converge-t-il ? Si toutes les réponses d’un groupe sont les mêmes, il n’y a plus rien à estimer.',
      other: 'Avec une réponse par individu, la régression logistique ordinaire suffit.'
    },
    POIS: {
      name: 'régression de Poisson',
      what: 'Un modèle de comptage. Ses effets se multiplient : un rapport de taux de 1,5 signifie moitié plus.',
      check: 'Divisez la déviance résiduelle par ses degrés de liberté. Bien au-dessus de 1, les comptages varient plus que ce modèle ne le permet.',
      other: 'Si c’est le cas, utilisez la binomiale négative. Si vous n’avez pas observé aussi longtemps ou sur une surface égale, ajoutez un offset.'
    },
    NB: {
      name: 'Régression binomiale négative',
      what: 'Un modèle pour des comptages qui varient plus que par le seul hasard, comme le font d’habitude les comptages en biologie. Ses effets sont des rapports de taux.',
      check: 'Comparez les erreurs standard à celles du modèle de Poisson. Une grande différence montre que vous aviez besoin de celui-ci.',
      other: 'Si la variance est proche de la moyenne, la régression de Poisson dit la même chose avec un paramètre de moins.'
    },
    CMM: {
      name: 'Modèle mixte de comptage',
      what: 'Un modèle de Poisson (ou binomial négatif) qui sait quels comptages viennent du même individu ou de la même parcelle.',
      check: 'Comptez les individus ou les parcelles, pas les comptages. Varient-ils plus que Poisson ne le permet ? Utilisez alors la version binomiale négative.',
      other: 'Vous pouvez aussi additionner les comptages par individu et utiliser un modèle de comptage ordinaire.'
    },
    SURV: {
      name: 'Courbes de Kaplan-Meier et test du log-rank',
      what: 'Les courbes montrent quelle part attend encore, et le test les compare. Les individus à qui rien n’est encore arrivé comptent aussi, aussi longtemps que vous les avez suivis.',
      check: 'Pourquoi certains individus ont-ils quitté l’étude plus tôt ? Si c’est lié au résultat, les courbes sont trompeuses.',
      other: 'Pour la taille de l’effet, ou pour plus de variables explicatives, ajoutez une régression de Cox.'
    },
    COX: {
      name: 'Régression de Cox',
      what: 'Elle relie le rythme auquel quelque chose arrive à vos variables explicatives, une ou plusieurs. Les effets sont des rapports de risques.',
      check: 'Le rapport reste-t-il le même tout le temps ? Des courbes qui se croisent sont un avertissement.',
      other: 'Pour une simple comparaison de groupes, commencez par les courbes de Kaplan-Meier et le test du log-rank.'
    },
    PEARSON: {
      name: 'Corrélation de Pearson',
      what: 'Un nombre entre −1 et 1 pour la force et la direction d’une relation linéaire. Il ne dit rien de la cause.',
      check: 'Tracez le graphique. Une courbe, une valeur aberrante ou deux nuages séparés rendent ce nombre vide de sens.',
      other: 'Si la relation monte toujours mais se courbe, utilisez la corrélation des rangs de Spearman.'
    },
    SPEARMAN: {
      name: 'Corrélation des rangs de Spearman',
      what: 'La corrélation des rangs. Elle demande si y monte (ou descend) toujours avec x, quelle que soit la forme.',
      check: 'Tracez le graphique. Si la courbe monte puis redescend, ce nombre échoue aussi.',
      other: 'Si un logarithme fait de la courbe une droite, la régression sur les logarithmes vous en dit plus.'
    },
    REG: {
      name: 'Régression linéaire',
      what: 'Une équation avec un effet en unités réelles : tant de y en plus pour chaque unité de x, avec un intervalle.',
      check: 'Les résidus (LINE) : linéaires, indépendants, normaux, de dispersion égale. Et ne prédisez pas hors du domaine mesuré.',
      other: 'En cas de courbure ou de dispersion croissante, essayez les logarithmes. Si la réponse est oui ou non, utilisez la régression logistique.'
    },
    MREG: {
      name: 'Régression à plusieurs variables explicatives',
      what: 'Chaque coefficient dit ce que fait une variable quand les autres restent constantes. Vous pouvez ainsi tenir compte d’un facteur de confusion mesuré.',
      check: 'Les résidus, et si vos variables vont de pair au point que leurs effets ne peuvent être séparés.',
      other: 'Un facteur de confusion que vous n’avez pas mesuré reste où il est. Seul le tirage au sort y remédie.'
    },
    POWERLAW: {
      name: 'Régression sur les logarithmes (loi de puissance)',
      what: 'À l’échelle logarithmique, une loi de puissance devient une droite, et la pente est l’exposant. C’est ainsi que masse corporelle et métabolisme sont liés.',
      check: 'Regardez les résidus après le logarithme : la courbure a-t-elle disparu, et la dispersion est-elle égale ?',
      other: 'Si seul y augmente d’un pourcentage fixe par pas de x, prenez le logarithme de y seulement.'
    },
    LOGIT: {
      name: 'Régression logistique',
      what: 'La probabilité d’un oui suit une courbe en S. L’effet est un rapport de cotes, et on peut calculer à quel x la moitié réagit (DL50).',
      check: 'Avez-vous mesuré sur un domaine où les deux réponses apparaissent ? Sinon, la courbe flotte dans le vide.',
      other: 'Si plusieurs réponses viennent du même individu, utilisez la version avec un effet aléatoire.'
    },
    PCA: {
      name: 'Analyse en composantes principales',
      what: 'Elle transforme beaucoup de variables en quelques nouveaux axes qui montrent le plus de variation possible. C’est une façon de regarder, pas un test.',
      check: 'Mettez les variables à l’échelle si leurs unités diffèrent. Et colorez le graphique selon le lot autant que selon le groupe.',
      other: 'Avez-vous vu des groupes dans le graphique ? Testez-le sur de nouvelles données, ou avec une méthode faite pour cela.'
    },
    POWER: {
      name: 'Calcul de puissance',
      what: 'Vous décidez quelle différence compterait, estimez la dispersion et calculez combien d’individus il faut pour la trouver, avant de commencer.',
      check: 'D’où vient votre écart-type ? Prenez-le dans des travaux antérieurs, et plutôt trop grand que trop petit.',
      other: 'Le nombre est-il fixé ? Retournez alors la question : quelle différence pourriez-vous encore détecter ?'
    }
  }
};
LANG.fr.data = {
  title: 'Vos données',
  lead: 'Ouvrez un de vos tableaux et voyez vos mesures dans les expériences du cours. Le fichier reste sur cet appareil : rien n’est envoyé, et rien n’est conservé quand vous fermez la page.',
  file: 'Ouvrir un fichier CSV',
  paste: 'Ou coller un tableau',
  pastehow: 'Sélectionnez les cellules dans Excel (avec les noms de colonnes), copiez-les et collez-les ici.',
  use: 'Utiliser ce tableau',
  noown: 'Pas de données sous la main ?',
  howto: 'À quoi doit ressembler votre tableau',
  how: [
    'Une ligne par observation, une colonne par variable, et les noms des colonnes dans la première ligne.',
    'Enregistrez-le en CSV : dans Excel, choisissez Fichier, Enregistrer sous, CSV. Virgules, points-virgules et tabulations conviennent, et les virgules décimales aussi.',
    'Laissez une cellule vide, ou écrivez NA, s’il manque une valeur.',
    'Avez-vous mesuré le même individu plus d’une fois ? Ajoutez une colonne qui dit de quel individu il s’agit.'
  ],
  example: { perch: 'Perches de trois lacs', heart: 'Fréquences cardiaques de douze poissons-zèbres', seeds: 'Quatre-vingts graines en germination' },
  savecsv: 'Enregistrer ce tableau',
  otherdata: 'Autres données',
  size: '{n} lignes, {k} colonnes',
  peek: 'Regarder le tableau',
  isnum: 'nombres',
  iscat: 'catégories',
  peekwhy: 'Une colonne de nombres est-elle prise pour des catégories ? Il y a alors quelque part une cellule contenant du texte.',
  err: {
    short: 'Il n’y a pas de tableau ici. Il faut une ligne de noms et au moins deux lignes de données.',
    head: 'La première ligne doit contenir les noms des colonnes. Supprimez les titres au-dessus du tableau.',
    big: 'Ce tableau est trop grand pour cette page (au plus 20 000 lignes et 200 colonnes).',
    excel: 'C’est un classeur, pas un fichier CSV. Enregistrez-le d’abord en CSV (Fichier, Enregistrer sous, CSV), ou copiez les cellules et collez-les ci-dessous.',
    read: 'Ce fichier n’a pas pu être lu. Vous pouvez aussi coller le tableau ci-dessous.'
  },
  noview: 'Aucune colonne n’est utilisable : un graphique demande au moins une colonne de nombres, ou deux colonnes de catégories.',
  ask: 'Que voulez-vous voir ?',
  none: '(aucune)',
  lost: '{n} lignes sont écartées, car une valeur manque.',
  mind: 'À garder à l’esprit',
  learn: 'Comment cela marche',
  toguide: 'Vous ne savez pas quel test convient ? Répondez à quelques questions.',
  count: 'Nombre',
  mean: 'moyenne',
  median: 'médiane',
  sd: 'Écart-type',
  nolog: 'Un logarithme demande des valeurs au-dessus de zéro : vous voyez donc les valeurs d’origine.',
  fewgroups: 'Chaque groupe demande au moins deux valeurs.',
  fewpoints: 'Il y a trop peu de valeurs différentes pour en tirer un graphique.',
  bar: 'La ligne montre la moyenne de chaque groupe.',
  diff: 'Différence de {y}, avec intervalle à 95%',
  dropped: '{n} groupes ne sont pas montrés : ils ne contiennent qu’une valeur, ou il y en a plus de huit.',
  yours: 'Vos données',
  yoursx: 'Vos données : {x}',
  shuffled: 'Les mêmes valeurs, étiquettes mélangées',
  startshuffle: 'Mélangez les étiquettes. Si les groupes ne comptent pas, n’importe quelle étiquette aurait pu être sur n’importe quelle valeur.',
  observed: 'ce que vous avez trouvé',
  farther: 'au moins aussi loin de zéro',
  resample: 'Un nouvel échantillon, tiré de vos propres données',
  startboot: 'Tirez un nouvel échantillon de vos données : autant de valeurs, et chacune peut être tirée à nouveau.',
  statof: '{s} de {x}',
  mid95: '95% du milieu',
  residkey: 'À gauche, on veut un nuage sans forme ; à droite, des points le long de la droite.',
  emptyrow: 'Une ligne ou une colonne du tableau est vide.',
  share: 'Part de {x}',
  expected: 'Vos effectifs (et ce que vous attendriez sans lien)',
  chance: 'Probabilité que {y}',
  each: 'un individu (en haut : oui, en bas : non)',
  slice: 'part de oui dans une tranche des données',
  curve: 'courbe ajustée',
  noconv: 'Aucune courbe ne peut être ajustée : les deux réponses ne se chevauchent pas, ou l’une d’elles est très rare.',
  outside: 'hors de votre domaine',
  negtime: 'Il y a des temps négatifs dans cette colonne.',
  without: 'Pas encore : {e}',
  events: 'événements',
  medtime: 'temps médian',
  all: 'tous',
  notyet: 'pas atteinte',
  tick: 'Un petit trait sur une courbe est un individu que vous avez cessé de suivre avant qu’il n’arrive quelque chose.',
  norepeat: 'Il y a une valeur par individu, donc rien n’est répété. Choisissez « Comparer des groupes ».',
  manyid: '{n} individus : trop pour les dessiner un à un. Les nombres à côté du graphique sont corrects.',
  naive: 'chaque mesure compte',
  honest: 'chaque individu compte',
  k: {
    between: 'Chaque individu appartient à un seul groupe. Le modèle mixte compare les individus, pas les mesures.',
    within: 'Chaque individu a été mesuré dans les deux groupes. La ligne relie ses deux moyennes, et le test utilise les différences.',
    mix: 'Certains individus figurent dans les deux groupes, d’autres dans un seul. Un modèle mixte en R sait le faire (voir le code), cette page non.'
  },
  fewid: 'Il y a trop peu d’individus pour une comparaison.',
  emptycell: 'Chaque combinaison des deux facteurs demande au moins deux valeurs.',
  means: 'Moyennes',
  unbalanced: 'Les combinaisons ne contiennent pas autant de valeurs : ce tableau utilise donc des sommes des carrés de type II.',
  scree: 'Part de la variance',
  rest: 'autre',
  loadings: 'Poids des variables'
};
LANG.fr.work = {
  title: 'Exercices',
  lead: 'Les nombres et les histoires changent chaque fois, vous pouvez donc continuer à vous exercer. Une mauvaise réponse vous dit ce qui a pu mal tourner.',
  module: 'Module',
  answers: 'Réponses',
  answer: 'Votre réponse',
  check: 'Vérifier',
  show: 'Montrez-moi la réponse',
  new: 'Un autre',
  exp: 'Voir l’expérience {n}',
  score: 'Juste du premier coup : {n}×',
  right: 'Juste.',
  wrong: 'Pas encore.',
  number: 'Tapez un nombre, avec un point ou une virgule.'
};
LANG.fr.ex = {
  '1.a': {
    t: 'Des poissons aux moyennes',
    q: 'Les poids des perches d’un lac ont un écart-type de {sd} g. Vous en pêchez {n}. Quelle est l’erreur standard de la moyenne ?',
    hint: 'L’erreur standard est l’écart-type divisé par la racine carrée de la taille de l’échantillon.',
    ok: '{sd} / √{n} = {sd} / {root} = {se} g. C’est ce dont la moyenne de votre pêche varierait d’une sortie à l’autre.',
    w: {
      sd: 'C’est la dispersion des poissons eux-mêmes. Une moyenne de {n} poissons varie moins que des poissons isolés.',
      n: 'Vous avez divisé par {n}. La taille de l’échantillon va sous une racine carrée.'
    }
  },
  '1.b': {
    t: 'Le prix de la précision',
    q: 'L’écart-type est de {sd} g, et vous voulez une erreur standard de {se} g. Combien de poissons vous faut-il ?',
    hint: 'De quel facteur la moyenne doit-elle être plus stable qu’un seul poisson ? La taille de l’échantillon est le carré de ce facteur.',
    ok: '{sd} / {se} = {k}, et {k}² = {n} poissons. Deux fois plus de précision en demanderait quatre fois plus.',
    w: {
      root: '{k} est le facteur gagné en précision. En poissons, il vous faut son carré.',
      twice: 'La précision croît avec la racine carrée de la taille de l’échantillon : élevez le facteur au carré, ne le doublez pas.'
    }
  },
  '1.c': {
    t: 'À côté, ou tremblant ?',
    q: '{s} Qu’est-ce que cela fait aux moyennes d’échantillons répétés ?',
    hint: 'Imaginez cent échantillons. Leurs moyennes se déplacent-elles ensemble vers une mauvaise valeur, ou sont-elles plus éloignées les unes des autres ?',
    o: { centre: 'Elles entourent une mauvaise valeur (biais)', spread: 'Elles sont plus dispersées (bruit)' },
    w: {
      centre: 'Les moyennes entourent toujours la vérité. Elles varient seulement davantage.',
      spread: 'Chaque échantillon se trompe dans le même sens : les moyennes se déplacent donc ensemble. Plus de données n’aideraient pas.'
    },
    s: {
      scale: 'Votre balance indique 20 g de trop pour chaque poisson.',
      small: 'Vous n’avez le temps de peser que quatre poissons par sortie.',
      net: 'Les petits poissons passent à travers les mailles de votre filet.',
      clumsy: 'Vous lisez la règle sans soin, parfois trop haut, parfois trop bas.',
      reply: 'Vous envoyez un questionnaire à un échantillon aléatoire d’agriculteurs, et ce sont surtout les satisfaits qui répondent.',
      blank: 'Vous avez oublié de soustraire le blanc de toutes vos absorbances.'
    },
    ok: {
      scale: 'Chaque moyenne est trop haute de 20 g : le centre se déplace et la dispersion reste la même. Peser plus de poissons n’y change rien.',
      small: 'Une moyenne de quatre poissons varie beaucoup, mais elle est juste en moyenne. Ici, plus de poissons aideraient.',
      net: 'L’échantillon contient toujours trop de grands poissons, donc chaque moyenne est trop haute.',
      clumsy: 'Des erreurs dans les deux sens se compensent en moyenne. Elles rendent chaque moyenne moins précise.',
      reply: 'Ceux qui répondent diffèrent de ceux qui ne le font pas. Un échantillon plus grand répète la même erreur.',
      blank: 'Chaque valeur est trop haute d’autant, donc chaque moyenne aussi.'
    }
  },
  '2.a': {
    t: 'Une brindille parmi les feuilles',
    q: 'Vous avez mesuré {n} feuilles. L’une des valeurs est une brindille mal étiquetée. Quelle est la médiane ?',
    hint: 'Mettez d’abord les valeurs dans l’ordre. La médiane est celle du milieu.',
    ok: 'Dans l’ordre, {med} mm est au milieu. La brindille de {out} mm tire la moyenne jusqu’à {mean} mm, et la médiane ne remarque rien.',
    w: {
      mean: 'C’est la moyenne. La brindille de {out} mm l’a tirée vers le haut.',
      place: 'Vous avez pris le milieu de la liste telle quelle. Mettez d’abord les valeurs dans l’ordre.'
    }
  },
  '2.b': {
    t: 'À la main, pour une fois',
    q: 'Quel est l’écart-type de ces quatre feuilles ?',
    hint: 'Moyenne, écarts à la moyenne, carrés, somme. Divisez par n − 1 et prenez la racine carrée.',
    ok: 'La moyenne est de {m} mm et les écarts au carré totalisent {ss}. Divisé par n − 1 = 3, cela donne une variance de {v} mm², dont la racine est {sd} mm.',
    w: {
      n: 'Vous avez divisé par 4. La moyenne vient des mêmes quatre feuilles : divisez donc par n − 1 = 3.',
      var: 'C’est la variance, en mm². Prenez la racine carrée pour revenir aux millimètres.',
      ss: 'C’est la somme des carrés. Divisez par n − 1 et prenez la racine carrée.'
    }
  },
  '2.c': {
    t: 'Quel résumé ?',
    q: '{s} Comment résumez-vous ces données ?',
    hint: 'Y aura-t-il une longue queue ou des valeurs aberrantes ? Elles tirent la moyenne et l’écart-type.',
    o: { mean: 'Moyenne et écart-type', median: 'Médiane et écart interquartile' },
    w: {
      mean: 'Quelques grandes valeurs tireraient la moyenne vers le haut, et elle ne décrirait plus un cas typique.',
      median: 'C’est possible, mais vous jetteriez de l’information : ces données sont symétriques.'
    },
    s: {
      trees: 'Vous avez mesuré la hauteur d’arbres dans une plantation où tous ont été plantés la même année.',
      seeds: 'Vous avez compté les graines par fruit dans une population sauvage. La plupart des fruits en contiennent quelques-unes, certains énormément.',
      wound: 'Vous avez noté combien de jours il a fallu pour qu’une plaie guérisse. Chez quelques patients, il a fallu des mois.',
      leaves: 'Vous avez mesuré 200 feuilles, et l’histogramme est une belle cloche.',
      genes: 'Vous avez mesuré l’expression de 500 gènes. Une poignée d’entre eux est mille fois plus forte que le reste.',
      scale: 'Vous avez pesé 40 fois le même échantillon pour connaître la précision de votre balance.'
    },
    ok: {
      trees: 'Des arbres du même âge varient symétriquement autour d’une moyenne.',
      seeds: 'Des comptages à longue queue : la médiane dit ce que contient un fruit typique.',
      wound: 'Les temps d’attente ont presque toujours une queue à droite. Ces quelques mois étireraient la moyenne.',
      leaves: 'Pour une forme en cloche, la moyenne et l’écart-type disent tout.',
      genes: 'Ces quelques gènes détermineraient la moyenne à eux seuls. Un logarithme serait aussi une bonne idée.',
      scale: 'Les erreurs de mesure vont dans les deux sens : les valeurs sont donc symétriques.'
    }
  },
  '2.d': {
    t: 'Lire la queue',
    q: 'Où attendez-vous la moyenne dans cet histogramme ?',
    hint: 'La moyenne est le point où l’histogramme serait en équilibre.',
    x: 'Valeur mesurée',
    o: { above: 'Au-dessus de la médiane', same: 'À peu près égale à la médiane', below: 'Sous la médiane' },
    ok: {
      above: 'La queue de droite tire la moyenne vers le haut. La médiane compte seulement combien de valeurs se trouvent de chaque côté.',
      same: 'Sans queue d’un côté ni de l’autre, la moyenne et la médiane partagent le milieu.',
      below: 'La queue de gauche tire la moyenne vers le bas. La médiane compte seulement combien de valeurs se trouvent de chaque côté.'
    },
    w: {
      above: 'Il n’y a pas à droite de longue queue qui puisse tirer la moyenne vers le haut.',
      same: 'Regardez des deux côtés : une queue est plus longue que l’autre, et elle tire la moyenne.',
      below: 'Il n’y a pas à gauche de longue queue qui puisse tirer la moyenne vers le bas.'
    }
  },
  '3.a': {
    t: 'Devinez la corrélation',
    q: 'Quelle corrélation va avec ce nuage ?',
    hint: 'D’abord la direction, puis à quel point les points suivent une droite. La pente de la droite n’a pas d’importance.',
    ok: 'r = {r}. Le signe donne la direction, le nombre dit à quel point les points suivent une droite.',
    w: {
      sign: 'Regardez la direction : y monte-t-il ou descend-il quand x monte ?',
      loose: 'Les points suivent une droite de bien plus près que cela.',
      tight: 'Avec une valeur aussi élevée, les points seraient presque sur une droite.',
      zero: 'Ce nuage a une direction. À r = 0, vous ne pourriez pas dire s’il monte ou descend.'
    }
  },
  '3.b': {
    t: 'Qui se cache là-derrière ?',
    q: '{s} L’un ne cause pas l’autre. Qu’est-ce qui pourrait se cacher derrière les deux ?',
    hint: 'Cherchez ce qui influence les deux.',
    o: {
      smoke: 'Le tabac',
      warm: 'Le temps chaud',
      age: 'L’âge',
      rural: 'Le caractère rural d’une région',
      size: 'L’ampleur de l’événement',
      ill: 'La gravité de l’état des patients'
    },
    w: {
      smoke: 'Le tabac changerait-il ces deux choses ?',
      warm: 'Le temps qu’il fait changerait-il ces deux choses ?',
      age: 'L’âge changerait-il ces deux choses ?',
      rural: 'Le fait d’être à la campagne compterait-il pour ces deux choses ?',
      size: 'De quel événement s’agirait-il ?',
      ill: 'De quels patients s’agirait-il ?'
    },
    s: {
      coffee: 'Les gens qui boivent beaucoup de café ont plus souvent un cancer du poumon.',
      ice: 'Les semaines où l’on vend beaucoup de glaces, plus de gens se noient.',
      shoes: 'Les enfants qui ont de plus grands pieds lisent mieux.',
      storks: 'Les régions qui ont plus de cigognes ont plus de naissances.',
      fire: 'Plus il vient de pompiers à un incendie, plus les dégâts sont grands.',
      drug: 'Les patients qui ont reçu le nouveau médicament sont morts plus souvent que les autres.'
    },
    ok: {
      coffee: 'Les fumeurs buvaient plus de café. Comparez parmi les fumeurs et parmi les non-fumeurs, et le lien disparaît presque.',
      ice: 'Les jours de chaleur, les gens mangent des glaces et vont nager.',
      shoes: 'Les enfants plus âgés ont de plus grands pieds, et ils sont allés plus longtemps à l’école.',
      storks: 'À la campagne, il y a plus de cigognes, et les familles sont plus nombreuses.',
      fire: 'Un grand incendie fait venir beaucoup de pompiers et cause beaucoup de dégâts.',
      drug: 'Les médecins ont donné le médicament à ceux qui allaient le plus mal. C’est pourquoi on teste les médicaments par tirage au sort.'
    }
  },
  '3.c': {
    t: 'Qu’est-ce qui permet de dire « parce que » ?',
    q: '{s} Qu’est-ce qui vous permettrait de dire que {x} a un effet sur {y} ?',
    hint: 'Laquelle de ces options garantit que rien d’autre ne diffère systématiquement entre les groupes ?',
    s: {
      coral: 'Les récifs qui ont plus de corail vivant ont plus d’espèces de poissons.',
      coralx: 'la couverture de corail',
      coraly: 'le nombre d’espèces',
      nitrogen: 'Les plantes qui ont plus d’azote dans leurs feuilles poussent plus vite.',
      nitrogenx: 'l’azote',
      nitrogeny: 'la croissance',
      sleep: 'Les souris qui dorment plus longtemps apprennent plus vite.',
      sleepx: 'le sommeil',
      sleepy: 'l’apprentissage'
    },
    o: {
      assign: 'Tirer au sort qui en reçoit davantage, puis mesurer la différence',
      more: 'Observer beaucoup plus de cas',
      adjust: 'Corriger pour toutes les autres variables mesurées',
      precise: 'Mesurer les deux avec de meilleurs instruments'
    },
    ok: 'Si le sort décide, tout le reste se répartit également entre les groupes, y compris ce à quoi vous n’avez jamais pensé. Il ne reste alors que le hasard et {x}.',
    w: {
      more: 'Plus de cas rendent la corrélation plus certaine, pas son explication.',
      adjust: 'Cela aide, mais seulement pour ce que vous avez mesuré. Ce à quoi vous n’avez pas pensé reste dedans.',
      precise: 'Vous connaîtriez la corrélation avec plus de précision, sans savoir pour autant d’où elle vient.'
    }
  },
  '4.a': {
    t: 'Construire l’intervalle',
    q: 'Vous avez pesé {n} poissons : une moyenne de {m} g et un écart-type de {sd} g. Quelle est la limite supérieure de l’intervalle de confiance à 95% ? (Prenez 2 comme facteur.)',
    hint: 'D’abord l’erreur standard, écart-type / √n. L’intervalle va de deux erreurs standard sous la moyenne à deux au-dessus.',
    ok: 'L’erreur standard est {sd} / √{n} = {se} g. L’intervalle va de {low} à {up} g.',
    w: {
      sd: 'Vous avez utilisé l’écart-type. Il décrit les poissons ; pour la moyenne, il faut l’erreur standard.',
      low: 'C’est la limite inférieure.',
      once: 'Vous avez ajouté une erreur standard. Pour 95%, il en faut environ deux.',
      half: 'C’est la moitié de la largeur de l’intervalle. Ajoutez-la à la moyenne.'
    }
  },
  '4.b': {
    t: 'Le dire correctement',
    q: 'Avec de l’engrais, les plantes poussent plus haut : l’intervalle de confiance à 95% de la différence va de {lo} à {hi} cm. Quelle phrase est juste ?',
    hint: 'Les 95% appartiennent à la méthode qui construit les intervalles, pas à cet intervalle-ci.',
    o: {
      method: 'Cette méthode attrape la vraie différence dans 95% de toutes les études',
      prob: 'Il y a 95% de chances que la vraie différence soit entre {lo} et {hi} cm',
      plants: '95% des plantes poussent de {lo} à {hi} cm de plus',
      repeat: 'Dans 95% des nouvelles études, la différence sera entre {lo} et {hi} cm'
    },
    ok: 'La vraie différence est fixe et ne saute pas de-ci de-là. Ce qui change d’une étude à l’autre, c’est l’intervalle, et 95% de ces intervalles contiennent la vérité.',
    w: {
      prob: 'C’est tentant, et presque tout le monde le dit. Mais la vraie différence est un nombre fixe : elle est dans cet intervalle ou elle n’y est pas.',
      plants: 'L’intervalle porte sur la différence moyenne, pas sur des plantes isolées. Celles-ci varient bien plus.',
      repeat: 'Une nouvelle étude a aussi sa propre erreur : son résultat tombe donc plus souvent que cela hors de cet intervalle.'
    }
  },
  '4.c': {
    t: 'Réel, et pertinent aussi ?',
    q: 'Une différence de {m} cm ou plus compterait en pratique. L’intervalle à 95% va de {a} à {b} cm. Que concluez-vous ?',
    hint: 'Comparez l’intervalle avec deux valeurs : avec zéro et avec {m} cm.',
    x: 'Différence (cm)',
    rel: 'pertinent',
    o: {
      big: 'Il y a une différence, et elle est assez grande pour compter',
      small: 'Il y a une différence, mais elle est trop petite pour compter',
      open: 'On ne peut pas encore le dire : il faut plus de données',
      none: 'S’il y a une différence, elle est trop petite pour compter'
    },
    ok: {
      big: 'Tout l’intervalle est au-dessus de {m} cm. Même la plus petite valeur compterait.',
      small: 'L’intervalle exclut zéro : la différence est donc significative. Mais elle reste sous {m} cm : réelle et sans importance.',
      open: 'Zéro est encore possible, et une différence pertinente aussi. « Non significatif » n’est pas la même chose que « sans effet ».',
      none: 'Zéro est possible, et tout ce qui dépasse {m} cm est exclu. C’est ainsi que l’on montre qu’une chose ne compte pas.'
    },
    w: {
      big: 'Tout l’intervalle est-il au-dessus de {m} cm ?',
      small: 'Pour cette conclusion, zéro doit être hors de l’intervalle et {m} cm au-dessus.',
      open: 'L’intervalle exclut bien l’un des deux : zéro, ou une différence pertinente.',
      none: 'Pour cette conclusion, zéro doit être dans l’intervalle et {m} cm en dehors.'
    }
  },
  '4.d': {
    t: 'La moitié de l’effet',
    q: 'Pour trouver une différence de {d} cm (écart-type {sd} cm, puissance 80%), il faut {n} plantes par groupe. Combien en faut-il environ pour une différence de {h} cm ?',
    hint: 'La taille de l’échantillon dépend du carré de l’effet.',
    ok: 'Environ quatre fois plus : {n4} par groupe. La moitié de l’effet demande quatre fois plus de plantes : c’est pourquoi les petits effets coûtent si cher.',
    w: {
      twice: 'Doubler ne suffit pas. L’effet compte au carré.',
      half: 'Un effet plus petit est plus difficile à trouver : il faut donc plus de plantes.',
      same: 'Avec le même nombre, votre puissance tomberait bien en dessous de 80%.'
    }
  },
  '5.a': {
    t: 'Nommer le test',
    q: '{s} Quelle méthode choisissez-vous ?',
    hint: 'Une comparaison, une relation, ou des comptages dans des catégories ? Combien de groupes ? Et les valeurs viennent-elles des mêmes individus ?',
    s: {
      wings: 'Vous comparez la longueur des ailes de 20 moineaux mâles et 20 femelles. Les valeurs paraissent normales.',
      patients: 'Vous mesurez une enzyme chez dix patients, avant et après un traitement. Les changements paraissent normaux.',
      temps: 'Vous gardez 60 larves à chacune de trois températures et comptez combien survivent.',
      soil: 'Vous voulez savoir de combien la hauteur des plantes augmente pour chaque gramme d’azote en plus dans le sol.',
      mites: 'Vous comptez les acariens sur 14 poules d’une ferme et 14 d’une autre. Quelques poules en sont couvertes.',
      diets: 'Vous donnez à quatre groupes de 15 poissons quatre régimes différents et comparez leur croissance. Les valeurs paraissent normales.',
      larvae: 'Vous comparez le poids de larves sur trois plantes hôtes, dix par plante. Chaque groupe contient quelques géants.',
      sides: 'Vous traitez la feuille gauche de 16 plantes avec une hormone, et la feuille droite des mêmes plantes avec de l’eau. Les différences paraissent normales.',
      moss: 'Vous notez pour 120 arbres s’ils portent de la mousse, et s’ils se trouvent dans une vallée ou sur un versant.',
      width: 'Vous comparez la largeur de la coquille de 25 moules du port avec 25 de la haute mer. Les valeurs paraissent normales.'
    },
    ok: {
      wings: 'Deux groupes séparés avec une mesure à peu près normale : le test t pour deux échantillons.',
      patients: 'Deux fois les mêmes dix patients : le test t apparié, sur les changements.',
      temps: 'Vous comptez des larves dans des catégories (vivantes ou mortes, trois températures) : le test du khi-deux.',
      soil: '« De combien » demande une pente : la régression.',
      mites: 'Deux groupes avec quelques comptages extrêmes : le test de Mann-Whitney sur les rangs. (Un modèle de comptage vous en dirait encore plus.)',
      diets: 'Quatre groupes avec une mesure normale : l’ANOVA, et Tukey pour trouver quels régimes diffèrent.',
      larvae: 'Trois groupes avec des valeurs aberrantes : le test de Kruskal-Wallis, suivi de paires corrigées.',
      sides: 'Les deux feuilles sont sur la même plante, elles forment donc une paire : le test t apparié.',
      moss: 'Deux catégories, comptées par arbre : le test du khi-deux.',
      width: 'Deux groupes séparés avec une mesure à peu près normale : le test t pour deux échantillons.'
    },
    w: {
      T: 'Ce test compare les moyennes de deux groupes séparés aux valeurs à peu près normales.',
      PT: 'Ce test demande des paires : le même individu, mesuré deux fois.',
      MW: 'Ce test compare deux groupes séparés par leurs rangs, pour des données asymétriques.',
      ANOVA: 'C’est pour trois groupes ou plus avec des mesures à peu près normales.',
      KW: 'C’est pour trois groupes ou plus avec des données asymétriques ou des valeurs aberrantes.',
      CHI: 'Ce test demande des comptages dans des catégories, pas des mesures.',
      REG: 'C’est pour la façon dont une variable mesurée change avec une autre.',
      PEARSON: 'Cela dit à quel point deux variables mesurées vont de pair, et rien d’autre.'
    }
  },
  '5.b': {
    t: 'Combien y en a-t-il vraiment ?',
    q: '{s} : {c} au total, avec {f} mesures sur chaque individu. L’article indique n = {t}. Combien y a-t-il d’individus indépendants ?',
    hint: 'Combien auraient pu donner autre chose, indépendamment les uns des autres ?',
    s: {
      coral: 'Une étude de la croissance du corail a suivi des colonies',
      leaves: 'Une étude des dégâts aux feuilles a examiné des chênes',
      cells: 'Une étude de la taille des cellules a utilisé des souris'
    },
    ok: 'n = {c}. Les mesures d’un même individu se ressemblent. Elles rendent sa valeur plus précise, mais n’ajoutent pas d’individus.',
    w: { all: 'C’est ce que dit l’article. Mais les mesures d’un même individu ne sont pas indépendantes.', per: 'C’est le nombre de mesures sur chaque individu.' }
  },
  '5.c': {
    t: 'Trop beau pour être vrai',
    q: 'Quelqu’un compte {f} mesures presque identiques par animal comme {f} animaux. De quel facteur son erreur standard est-elle trop petite ?',
    hint: 'L’erreur standard contient la racine carrée de n.',
    ok: 'De √{f} = {r}. Les intervalles deviennent {r} fois trop étroits, et les valeurs p beaucoup trop petites.',
    w: { f: 'n est {f} fois trop grand, mais l’erreur standard contient sa racine carrée.', half: 'Pas la moitié : la racine carrée.' }
  },
  '5.d': {
    t: 'À quoi vous attendriez-vous ?',
    q: 'Vous avez trouvé {a} fleurs violettes au soleil. Combien en attendriez-vous là si la couleur et l’habitat n’avaient rien à voir l’un avec l’autre ?',
    hint: 'Total de la ligne × total de la colonne / total général.',
    c0: 'violettes',
    c1: 'blanches',
    r0: 'soleil',
    r1: 'ombre',
    tot: 'total',
    ok: '{r1} × {c1} / {N} = {e}. Le test du khi-deux additionne les écarts de toutes les cases à de telles attentes.',
    w: { seen: 'C’est ce que vous avez trouvé. Qu’attendriez-vous sans lien ?', quarter: 'Ce serait vrai si les deux lignes et les deux colonnes avaient le même total.' }
  },
  '6.a': {
    t: 'Prédire',
    q: 'Pour une espèce de poisson : œufs = {a} + {b} × longueur (cm). Combien d’œufs attendez-vous d’un poisson de {x} cm ?',
    hint: 'Remplacez la longueur par sa valeur, et n’oubliez pas l’ordonnée à l’origine.',
    ok: '{a} + {b} × {x} = {y} œufs, en moyenne pour des poissons de cette longueur.',
    w: { noint: 'Vous avez omis l’ordonnée à l’origine de {a}.', plus: 'Attention au signe de l’ordonnée à l’origine.' }
  },
  '6.b': {
    t: 'Ce que dit la pente',
    q: 'Pour une espèce de poisson : œufs = {a} + {b} × longueur (cm). Combien d’œufs de plus attendez-vous d’un poisson de {z} cm que d’un poisson de {x} cm ?',
    hint: 'La pente est la différence par centimètre. L’ordonnée à l’origine disparaît.',
    ok: '{d} cm × {b} œufs par cm = {y} œufs de plus.',
    w: { one: 'C’est la différence pour un seul centimètre.', whole: 'C’est le nombre pour le plus grand poisson lui-même, pas la différence.' }
  },
  '6.c': {
    t: 'Lire les résidus',
    q: 'Vous avez ajusté une droite. Que vous disent les résidus ?',
    hint: 'Cherchez une forme : le nuage se courbe-t-il, ou s’élargit-il ?',
    o: { fine: 'Rien ne saute aux yeux : la droite convient', curve: 'La relation n’est pas une droite', fan: 'La dispersion n’est pas la même partout' },
    ok: {
      fine: 'Un nuage sans forme, partout aussi large. C’est ce que l’on espère.',
      curve: 'Les résidus sont positifs aux deux extrémités et négatifs au milieu : la droite manque une courbure.',
      fan: 'Le nuage s’ouvre en éventail. La droite est peut-être juste, mais pas ses intervalles. Un logarithme aide souvent.'
    },
    w: {
      fine: 'Il y a une forme dans ce nuage. Suivez-le de gauche à droite.',
      curve: 'Le nuage ne se courbe pas : son milieu reste près de zéro.',
      fan: 'Le nuage est à peu près aussi large à gauche qu’à droite.'
    }
  },
  '6.d': {
    t: 'Revenir de l’absorbance',
    q: 'Votre droite d’étalonnage est : absorbance = {b0} + {b1} × concentration. Votre échantillon inconnu donne {A}. Quelle est sa concentration ?',
    hint: 'Retournez l’équation : soustrayez l’ordonnée à l’origine et divisez par la pente.',
    ok: '({A} − {b0}) / {b1} = {c} mg/ml. Cela ne vaut que dans le domaine de vos étalons.',
    w: {
      blank: 'Vous avez oublié de soustraire le blanc, l’ordonnée à l’origine de {b0}.',
      forward: 'Vous avez mis l’absorbance à la place de la concentration. Retournez l’équation.'
    }
  },
  '7.a': {
    t: 'Compter les fantômes',
    q: 'Vous testez {m} gènes au niveau de 5%. En réalité, aucun d’entre eux ne fait quoi que ce soit. Combien de résultats significatifs attendez-vous ?',
    hint: 'Chaque test donne une fausse alerte dans 5% des cas.',
    ok: '5% de {m} font {e}. Tous sont faux, et tous ressemblent à des découvertes.',
    w: {
      none: 'Si seulement c’était vrai. Chaque test donne une fausse alerte dans 5% des cas.',
      one: 'Un seul est bien trop optimiste avec autant de tests.',
      right: 'Ce sont les tests qui, à juste titre, restent silencieux.'
    }
  },
  '7.b': {
    t: 'Au moins une',
    q: 'Vous faites {m} tests indépendants au niveau de 5%, et il ne se passe rien. Quelle est la probabilité d’au moins une fausse alerte ?',
    hint: 'Calculez d’abord la probabilité que tous restent silencieux : 0,95 à la puissance {m}.',
    ok: 'La probabilité que les {m} restent silencieux est de 0,95 à la puissance {m}, soit {none}%. La probabilité d’au moins une fausse alerte est donc de {p}%.',
    w: {
      sum: 'Vous avez additionné les probabilités. C’est à peu près juste pour quelques tests, et cela peut dépasser 100% pour beaucoup.',
      five: 'C’est la probabilité pour un seul test.',
      none: 'C’est la probabilité de n’avoir aucune fausse alerte.'
    }
  },
  '7.c': {
    t: 'Sévère',
    q: 'Vous avez fait {m} tests, avec ces valeurs p. Combien restent significatifs après la correction de Bonferroni (niveau global 5%) ?',
    hint: 'Divisez 0,05 par le nombre de tests, et comparez chaque valeur p à ce résultat.',
    ok: 'La limite est 0,05 / {m} = {lim}. Nombre de valeurs p en dessous : {b}.',
    w: { raw: 'C’est le nombre sous 0,05, sans aucune correction.' }
  },
  '7.d': {
    t: 'Une liste avec quelques erreurs',
    q: 'Vous avez fait {m} tests, avec ces valeurs p, dans l’ordre. Combien restent avec la méthode de Benjamini et Hochberg (taux de fausses découvertes 5%) ?',
    hint: 'Comparez la première valeur p à 0,005, la deuxième à 0,010, la troisième à 0,015, et ainsi de suite. Trouvez la dernière qui reste sous sa limite. Tout ce qui précède compte aussi.',
    ok: 'Le numéro {h} de la liste est le dernier sous sa limite ({at} contre {lim}). Les {h} premiers restent donc : plus qu’avec Bonferroni, car vous acceptez qu’environ 5% de votre liste soient faux.',
    w: { raw: 'C’est le nombre sous 0,05, sans aucune correction.', bonf: 'C’est ce que laisse Bonferroni. Cette méthode est moins sévère.' }
  },
  '7.e': {
    t: 'Qu’est-ce qui a mal tourné ici ?',
    q: '{s} De quel piège s’agit-il ?',
    hint: 'S’agit-il de ce qui a été rapporté, du moment où l’idée est venue, de l’aspect du graphique, du moment où l’étude s’est arrêtée, ou du sens de « non significatif » ?',
    o: {
      select: 'Ne rapporter que ce qui a marché',
      hark: 'Présenter une idée trouvée dans les données comme si elle était venue avant',
      axis: 'Un graphique qui exagère',
      absence: 'Prendre « non significatif » pour « sans effet »',
      peek: 'Tester en cours de route et s’arrêter au bon moment'
    },
    s: {
      three: 'Un article rapporte trois variables significatives. L’annexe mentionne que quinze ont été mesurées.',
      story: 'En parcourant les données, vous remarquez que seules les femelles réagissent. Dans l’article, vous écrivez : « Nous nous attendions à ce que les femelles réagissent. »',
      bar: 'Un diagramme en barres commence à 98 au lieu de 0, et une barre semble trois fois plus haute que l’autre.',
      none: '« Le médicament n’a pas d’effet sur la tension artérielle (p = 0,40, six animaux par groupe). »',
      dual: 'Deux lignes d’un même graphique évoluent joliment ensemble. Chacune a son propre axe, choisi jusqu’à ce que l’effet soit bon.',
      stop: 'Vous testez après 10, 15 et 20 animaux, et vous arrêtez dès que p passe sous 0,05.',
      group: 'L’étude entière n’a rien donné, sauf chez les fumeurs de plus de soixante ans. L’introduction parle maintenant des fumeurs de plus de soixante ans.',
      six: '« Les deux populations sont identiques, car la différence n’était pas significative (n = 8). »'
    },
    ok: {
      three: 'Avec quinze variables, une fausse alerte est plus probable qu’aucune. Rapportez les quinze, et corrigez en conséquence.',
      story: 'Les données vous ont donné l’idée : elles ne peuvent pas aussi la tester. Dites que c’est exploratoire, et testez-la sur de nouveaux animaux.',
      bar: 'On lit les barres à leur longueur, elles commencent donc à zéro.',
      none: 'Six animaux par groupe peuvent manquer un grand effet. Donnez l’intervalle : il montre ce qui reste possible.',
      dual: 'Avec deux axes, on peut faire évoluer n’importe quoi ensemble. Tracez deux graphiques, ou une variable en fonction de l’autre.',
      stop: 'Chaque coup d’œil est une nouvelle occasion de fausse alerte. Fixez d’avance le nombre d’animaux.',
      group: 'En cherchant assez longtemps, on trouve toujours un sous-groupe qui donne quelque chose. C’est une idée pour une prochaine étude.',
      six: 'Avec huit par groupe, on ne trouve que de grandes différences. L’intervalle montre quelle différence reste possible.'
    },
    w: {
      select: 'Ici, rien n’a été omis du rapport.',
      hark: 'Le problème n’est pas le moment où l’idée est venue.',
      axis: 'Aucun graphique n’est en cause ici.',
      absence: 'Personne ne conclut ici à l’absence d’effet.',
      peek: 'Il n’est pas dit qu’ils ont testé en cours de route.'
    }
  },
  '8.a': {
    t: 'Et maintenant ?',
    q: '{s} Quelle est votre prochaine étape ?',
    hint: 'Question, plan, regarder, vérifier, tester, interpréter, raconter.',
    o: {
      hyp: 'En faire une hypothèse que l’on peut tester',
      design: 'Fixer le plan et le nombre d’individus',
      look: 'Représenter les données',
      assume: 'Vérifier les hypothèses du test',
      interpret: 'Regarder la taille de l’effet et son intervalle',
      report: 'Écrire ce que vous avez trouvé, y compris ce qui reste incertain'
    },
    s: {
      idea: 'Vous avez l’impression que cet engrais « fait quelque chose ».',
      hyp: 'Vous vous attendez à ce que la hauteur moyenne diffère entre plantes fertilisées et témoins.',
      data: 'La dernière plante est mesurée, et le tableau est complet.',
      looked: 'Vous avez représenté vos données, et vous savez quel test vous aviez prévu.',
      test: 'Le test donne p = 0,003.',
      result: 'Vous savez quelle est la différence, quelle est son incertitude, et si elle compte pour un cultivateur.'
    },
    ok: {
      idea: 'Quelle variable, sur quelles plantes, comparée à quoi ? Sans cela, on ne peut rien planifier.',
      hyp: 'Combien de plantes, comment attribuer les traitements, quelle est l’unité indépendante ? C’est le dernier moment où l’on peut encore changer cela.',
      data: 'Regardez d’abord : fautes de frappe, valeurs aberrantes, asymétrie. Un test ne voit rien de tout cela.',
      looked: 'Les résidus le permettent-ils ? Si vous ne vérifiez qu’après la valeur p, vous serez tenté.',
      test: 'p dit que le hasard est une explication peu probable. Il ne dit pas si la différence compte.',
      result: 'Effet, intervalle, plan, et ce que vous n’avez pas trouvé. Et joignez les données et le code.'
    },
    w: {
      hyp: 'Vous l’avez déjà, ou vous auriez dû l’avoir depuis longtemps.',
      design: 'Cela vient avant la première mesure, et après l’hypothèse.',
      look: 'Il n’y a encore rien à représenter, ou vous l’avez déjà fait.',
      assume: 'Cela vient entre le regard sur les données et la lecture de la valeur p.',
      interpret: 'Pour cela, il faut d’abord un résultat.',
      report: 'Vous n’en êtes pas encore là.'
    }
  },
  '8.b': {
    t: 'De quelle taille ?',
    q: 'Les témoins pèsent {c} g en moyenne, les plantes traitées {t} g. De combien de pour cent les plantes traitées sont-elles plus lourdes ?',
    hint: 'Divisez la différence par la moyenne des témoins.',
    ok: 'La différence est de {d} g, et {d} / {c} = {q}%. Un cultivateur en fait plus que d’une valeur p.',
    w: {
      diff: 'C’est la différence en grammes. Comparez-la aux témoins.',
      other: 'Vous avez divisé par les plantes traitées. La référence, ce sont les témoins.',
      ratio: 'C’est leur poids en pourcentage des témoins. Combien y a-t-il en plus ?'
    }
  },
  '8.c': {
    t: 'La phrase honnête',
    q: 'Avec {n} plantes par groupe, vous trouvez une différence de {m} g (intervalle à 95% de {lo} à {hi} g, p = {p}). Qu’écrivez-vous ?',
    hint: 'Quelles valeurs sont encore possibles d’après l’intervalle ?',
    o: {
      open: 'Nous n’avons pas pu montrer de différence ; tout ce qui est entre {lo} et {hi} g reste possible',
      none: 'Le traitement n’a pas d’effet',
      trend: 'Il y a une nette tendance vers un effet',
      same: 'Les deux groupes sont égaux (p = {p})'
    },
    ok: 'Vous dites ce que vous avez trouvé et ce qui reste possible. Le lecteur voit que cette petite étude ne pouvait pas trancher.',
    w: {
      none: 'L’intervalle contient aussi des effets considérables. Vous ne les avez pas exclus.',
      trend: 'Une valeur p de {p}, le hasard en produit tout le temps. Il n’y a là aucune tendance.',
      same: 'Une valeur p élevée ne prouve pas l’égalité. Elle dit seulement que vous n’avez pas pu montrer de différence.'
    }
  },
  '9.a': {
    t: 'Trouver la DL50',
    q: 'Pour des cellules exposées à un poison : log-cote de survie = {b0} − {b1} × dose (mg/l). À quelle dose la moitié survit-elle ?',
    unit: 'mg/l',
    hint: 'À une probabilité d’un demi, la cote vaut 1 et la log-cote 0. Pour quelle dose l’équation donne-t-elle zéro ?',
    ok: '{b0} − {b1} × dose = 0, la dose est donc {b0} / {b1} = {x} mg/l.',
    w: {
      sign: 'Bonne grandeur, mauvais signe : une dose ne peut pas être négative.',
      turned: 'Vous avez divisé dans le mauvais sens.',
      int: 'C’est l’ordonnée à l’origine : la log-cote à dose nulle.'
    }
  },
  '9.b': {
    t: 'De la log-cote à la probabilité',
    q: 'Pour des cellules exposées à un poison : log-cote de survie = {b0} − {b1} × dose. Quelle est la probabilité de survivre à la dose {d} ? (Entre 0 et 1.)',
    hint: 'D’abord la log-cote e. La probabilité est alors 1 / (1 + exp(−e)).',
    ok: 'La log-cote est {e}, la cote est exp({e}) = {o}, et la probabilité est cote / (1 + cote) = {p}. En R : type = "response".',
    w: {
      log: 'C’est la log-cote. C’est aussi ce que donne predict() si vous oubliez type = "response".',
      odds: 'C’est la cote. Divisez-la par 1 + cote.',
      pct: 'Juste, mais en pourcentage. Donnez-la comme un nombre entre 0 et 1.'
    }
  },
  '9.c': {
    t: 'Tant de fois plus',
    q: 'Dans une régression de Poisson, le coefficient du mutagène est {b}. De combien de pour cent le nombre de mutations augmente-t-il ?',
    hint: 'Le coefficient est un logarithme. Que vaut exp({b}) ?',
    ok: 'exp({b}) = {r} : {r} fois le nombre de mutations, donc {q}% de plus.',
    w: {
      raw: 'Vous avez lu le coefficient comme un pourcentage. Il est sur une échelle logarithmique.',
      ratio: 'C’est le nouveau nombre en pourcentage de l’ancien. Combien y a-t-il en plus ?',
      plain: 'C’est le rapport de taux. Combien de pour cent cela ajoute-t-il ?'
    }
  },
  '9.d': {
    t: 'Quelle famille ?',
    q: '{s} Quel modèle choisissez-vous ?',
    hint: 'Oui ou non, un comptage, ou une mesure ? Et si c’est un comptage : varie-t-il plus que sa moyenne ?',
    o: { bin: 'Binomiale (régression logistique)', pois: 'Poisson', nb: 'Binomiale négative', gauss: 'Normale (régression ordinaire)' },
    s: {
      eggs: 'Vous notez combien d’œufs de chaque ponte éclosent.',
      plate: 'Vous comptez les colonies sur des boîtes issues d’une seule suspension bien mélangée. La variance est égale à la moyenne.',
      site: 'Vous notez si une espèce de coléoptère est présente à chacun de 80 sites.',
      reads: 'Vous comptez les lectures de séquençage par gène chez différents animaux. La variance vaut dix fois la moyenne.',
      mass: 'Vous pesez des plantules à différentes températures, et les résidus paraissent normaux.',
      lice: 'Vous comptez les poux par poisson. La plupart n’en ont pas, quelques-uns en ont cinquante.',
      decay: 'Vous comptez les impulsions d’une source radioactive par minute, à différentes distances.',
      enzyme: 'Vous mesurez la vitesse d’une enzyme à différents pH, avec partout la même dispersion.'
    },
    ok: {
      eggs: 'Tant sur tant : binomiale, avec éclos et non éclos.',
      plate: 'Des comptages d’événements indépendants, dont la variance est égale à la moyenne : Poisson.',
      site: 'Présent ou absent, c’est oui ou non : binomiale.',
      reads: 'Des comptages qui varient bien plus que leur moyenne : binomiale négative. Poisson trouverait partout des « effets ».',
      mass: 'Une mesure aux résidus normaux : régression ordinaire.',
      lice: 'Les parasites se concentrent sur quelques hôtes. De tels comptages demandent la binomiale négative.',
      decay: 'Les impulsions viennent indépendamment les unes des autres : Poisson.',
      enzyme: 'Une mesure à dispersion égale : régression ordinaire, avec une courbe si nécessaire.'
    },
    w: {
      bin: 'C’est pour oui ou non, ou pour tant sur tant.',
      pois: 'C’est pour des comptages dont la variance est à peu près égale à la moyenne.',
      nb: 'C’est pour des comptages qui varient plus que leur moyenne.',
      gauss: 'C’est pour des mesures aux résidus normaux et à dispersion égale.'
    }
  },
  '10.a': {
    t: 'Trouver le vrai n',
    q: 'Vous comparez deux conditions, avec {b} souris chacune. Vous mesurez {k} gènes, et vous mesurez chaque échantillon {t} fois. Cela fait {tot} valeurs. Pour un seul gène : quel est n par condition ?',
    hint: 'Qu’est-ce qui a reçu le traitement de façon indépendante ?',
    ok: 'n = {b} souris. Prenez d’abord la moyenne des {t} mesures techniques. Les autres gènes sont d’autres questions, pas d’autres souris.',
    w: {
      tech: 'Vous avez compté les mesures techniques. Elles montrent la précision de la machine, pas à quel point les souris diffèrent.',
      all: 'C’est le nombre de valeurs dans le tableau.',
      both: 'C’est le nombre total de souris. Combien y en a-t-il par condition ?',
      half: 'Ce sont toutes les valeurs d’une condition, pour tous les gènes et avec toutes les mesures techniques.'
    }
  },
  '10.b': {
    t: 'Trois séries',
    q: 'Vous avez {t} échantillons traités et {t} témoins, et le séquenceur en prend {n} par série. Quelle répartition est la meilleure ?',
    hint: 'Si une série donne des valeurs plus élevées qu’une autre, pouvez-vous encore comparer les traitements ?',
    run: 'Série {i} : {a} traités, {b} témoins.',
    ok: 'Chaque série contient autant des deux. Si une série dévie, traités et témoins dévient ensemble, et la comparaison reste juste.',
    w: {
      split: 'Si la première série donne des valeurs plus élevées, vous prendrez cela pour un effet du traitement.',
      slope: 'Mieux que des séries séparées, mais la part d’échantillons traités diffère encore d’une série à l’autre. On peut s’en passer.',
      first: 'La première série ne contient que des échantillons traités. Pour ceux-là, on ne peut distinguer la série du traitement.'
    }
  },
  '10.c': {
    t: 'De combien cela dépend-il ?',
    q: 'De combien l’effet du médicament est-il plus grand chez le mutant que chez le type sauvage ?',
    hint: 'Calculez d’abord l’effet du médicament dans chaque ligne, puis la différence entre les deux effets.',
    c0: 'témoin',
    c1: 'médicament',
    r0: 'type sauvage',
    r1: 'mutant',
    cap: 'Réponse moyenne',
    ok: 'Chez le type sauvage, le médicament ajoute {d1}, chez le mutant {d2}. L’interaction est {d2} − {d1} = {i} : les lignes d’un graphique ne seraient pas parallèles.',
    w: {
      main: 'C’est l’effet moyen du médicament. Il cache que les deux génotypes réagissent différemment.',
      second: 'C’est l’effet chez le mutant lui-même. Comparez-le à l’effet chez le type sauvage.',
      first: 'C’est l’effet chez le type sauvage.',
      sign: 'Bonne grandeur, mais retournez la soustraction : mutant moins type sauvage.'
    }
  },
  '10.d': {
    t: 'De quoi avez-vous besoin ici ?',
    q: '{s} Qu’est-ce qui résout ce problème ?',
    hint: 'Des différences connues, des différences inconnues, trop peu d’individus, ou un observateur qui en sait trop ?',
    o: {
      random: 'Attribuer par tirage au sort',
      block: 'Utiliser des blocs : chaque traitement dans chaque groupe',
      repl: 'Plus d’individus indépendants',
      blind: 'Cacher à l’observateur de quel traitement il s’agit'
    },
    s: {
      days: 'Vous ne pouvez traiter que huit boîtes par jour, et vous savez que les jours diffèrent.',
      litter: 'Vos souris viennent de cinq portées, et les souris d’une même portée se ressemblent.',
      order: 'Les dix premières souris attrapées deviendraient les témoins. Ce sont peut-être les plus lentes.',
      bench: 'Vos pots sont sur une table, et vous soupçonnez que tous les emplacements n’ont pas la même lumière, sans savoir où.',
      mouse: 'Vous avez mesuré cent fois une souris traitée et cent fois une souris témoin.',
      plate: 'Vous avez prélevé 24 échantillons dans le même flacon.',
      judge: 'Vous évaluez à l’œil les dégâts aux feuilles, et vous espérez que le traitement marche.',
      score: 'L’étudiant qui évalue le comportement a aussi fait les injections.'
    },
    ok: {
      days: 'Mettez chaque traitement chaque jour. Vous pouvez alors retirer de la comparaison les différences entre les jours.',
      litter: 'Donnez chaque traitement à des souris de chaque portée. La portée est alors un bloc.',
      order: 'Laissez décider sample(), pas l’ordre dans lequel vous les attrapez.',
      bench: 'On ne peut pas faire de blocs pour ce que l’on ne connaît pas. Le sort le répartit entre les traitements.',
      mouse: 'Cent mesures sur une souris restent une souris.',
      plate: 'L’individu, c’est le flacon. Cultivez plus de flacons.',
      judge: 'Sans le vouloir, on voit ce que l’on espère. Codez les feuilles, et ne levez le code qu’après.',
      score: 'Faites évaluer quelqu’un d’autre, ou cachez le traitement.'
    },
    w: {
      random: 'Il faut toujours le faire, mais cela ne résout pas ce problème.',
      block: 'Pour des blocs, il faut une source connue de différences, avec plusieurs traitements dans chaque bloc.',
      repl: 'Plus d’individus ne supprimeraient pas cette erreur.',
      blind: 'Le jugement de personne n’intervient ici.'
    }
  },
  '11.a': {
    t: 'Combien d’axes ?',
    q: 'Combien de composantes faut-il pour garder au moins {t}% de la variance ?',
    y: 'Part de la variance',
    hint: 'Additionnez les parts depuis la gauche jusqu’à atteindre {t}%.',
    ok: '{k} composantes ensemble montrent {c}%. Avec une de moins, vous auriez {before}%.',
    w: { less: 'Ce n’est pas encore assez : {before}%.', all: 'Elles y sont toutes, 100%. On peut faire avec moins.' }
  },
  '11.b': {
    t: 'Que suit PC1 ?',
    q: 'Chaque point est un échantillon. Qu’est-ce qui les sépare le long de l’axe horizontal ?',
    key: 'Bleu : témoin. Orange : traité. Ronds : lot 1. Carrés : lot 2.',
    hint: 'Comparez la gauche et la droite : voyez-vous une différence de couleur ou de forme ?',
    o: { group: 'Le traitement', batch: 'Le lot', none: 'Aucun des deux' },
    ok: {
      group: 'Bleu et orange sont séparés, ronds et carrés sont mélangés. C’est ce que l’on espère.',
      batch: 'Ronds et carrés sont séparés, et les couleurs sont mélangées. La plus grande différence dans vos données vient du laboratoire, pas du traitement.',
      none: 'Couleurs et formes sont mélangées. PC1 montre la plus grande variation, et ce n’est pas forcément celle que vous cherchez.'
    },
    w: {
      group: 'Bleu et orange se trouvent des deux côtés.',
      batch: 'Ronds et carrés se trouvent des deux côtés.',
      none: 'Regardez encore : il y a une nette différence entre la gauche et la droite.'
    }
  },
  '11.c': {
    t: 'Part de la variance',
    q: 'Voici les écarts-types le long des composantes. Quelle part de la variance PC1 montre-t-elle ?',
    hint: 'Les variances s’additionnent, pas les écarts-types. Élevez d’abord au carré.',
    ok: '{a}² / ({sum}) = {sq} / {t} = {q}%.',
    w: { sd: 'Vous avez comparé les écarts-types. Élevez-les d’abord au carré pour obtenir des variances.' }
  },
  '12.a': {
    t: 'Ranger le tableau',
    q: 'Ce tableau contient {r} plantes, avec une colonne par semaine ({t} semaines). Combien de lignes a-t-il une fois rangé (tidy), avec une ligne par observation ?',
    plant: 'plante',
    week: 'semaine {i}',
    hint: 'Une observation est une plante à une semaine donnée.',
    ok: '{r} plantes × {t} semaines = {n} lignes, avec les colonnes plant, week et height. En R : pivot_longer().',
    w: {
      rows: 'C’est le nombre de plantes, comme maintenant. Chaque plante a été mesurée plus d’une fois.',
      cols: 'C’est le nombre de semaines.',
      cells: 'Vous avez aussi compté la colonne des noms de plantes.'
    }
  },
  '12.b': {
    t: 'Deux fois la même chose ?',
    q: 'Vous exécutez ce code de haut en bas. Les deux lignes donnent-elles la même moyenne ?',
    hint: 'Une graine (seed) fixe où commence la suite de nombres aléatoires. Ensuite, la suite continue simplement.',
    o: { yes: 'Oui', no: 'Non' },
    ok: {
      same: 'Les deux fois, la suite commence au même point : vous obtenez donc les dix mêmes nombres.',
      twice: 'La deuxième ligne continue là où la première s’est arrêtée. Mais relancez tout le script, et vous retrouvez les deux mêmes moyennes.',
      none: 'Sans graine, tout diffère chaque fois, demain aussi.',
      other: 'Une autre graine est un autre point de départ.'
    },
    w: { yes: 'Où commence la suite de nombres aléatoires pour la deuxième ligne ?', no: 'Regardez la graine au-dessus de chacune des deux lignes.' }
  },
  '12.c': {
    t: 'Où est sa place ?',
    q: '{s} Dans quelle archive le mettez-vous ?',
    hint: 'Des séquences, des observations d’espèces, des structures, ou tout le reste ?',
    o: { geo: 'GEO (expression des gènes)', gbif: 'GBIF (observations d’espèces)', pdb: 'Protein Data Bank (structures)', zenodo: 'Zenodo (code, tableaux, figures)' },
    s: {
      rna: 'Vous avez des données RNA-seq de 24 échantillons.',
      birds: 'Vous avez dix ans de comptages d’oiseaux, avec lieu et date.',
      code: 'Vous avez les scripts R et les figures de votre article.',
      herb: 'Vous avez numérisé les lieux de récolte de 4 000 plantes séchées.',
      chip: 'Vous avez mesuré l’expression des gènes avec des puces à ADN.',
      table: 'Vous avez un tableau de mesures de croissance pour lequel il n’existe pas d’archive spécialisée.',
      fold: 'Vous avez déterminé la structure d’une enzyme.',
      crystal: 'Vous avez les coordonnées de tous les atomes d’un cristal de protéine.'
    },
    ok: {
      rna: 'GEO garde les comptages, avec la description des échantillons (et transmet les lectures brutes à SRA).',
      birds: 'Dans GBIF, d’autres peuvent trouver vos observations par espèce et par lieu.',
      code: 'Zenodo lui donne un DOI, pour que d’autres puissent le citer et le retrouver.',
      herb: 'Les lieux de récolte des espèces vont dans GBIF.',
      chip: 'GEO a commencé avec les puces à ADN.',
      table: 'Une archive générale comme Zenodo convient, avec une description de chaque colonne.',
      fold: 'Les structures de protéines vont à la Protein Data Bank.',
      crystal: 'Les coordonnées de protéines vont à la Protein Data Bank.'
    },
    w: {
      geo: 'C’est pour l’expression des gènes.',
      gbif: 'C’est pour où et quand une espèce a été trouvée.',
      pdb: 'C’est pour la structure tridimensionnelle des protéines.',
      zenodo: 'Cela marcherait, mais il existe une archive spécialisée où d’autres iront le chercher.'
    }
  },
  '13.a': {
    t: 'Un effet à la fois',
    q: 'Quel est l’effet des nutriments {at} ?',
    hint: 'Restez dans une ligne : riche moins pauvre.',
    poor: 'sol pauvre',
    rich: 'sol riche',
    low: 'peu d’eau',
    high: 'beaucoup d’eau',
    cap: 'Croissance moyenne (cm)',
    s: { low: 'quand il y a peu d’eau', high: 'quand il y a beaucoup d’eau' },
    ok: '{x} − {y} = {e} cm. C’est un effet simple : l’effet d’un facteur à un seul niveau de l’autre.',
    w: {
      main: 'C’est la moyenne sur les deux arrosages, l’effet principal.',
      other: 'C’est l’effet à l’autre arrosage.',
      inter: 'C’est l’interaction : la différence entre les deux effets.'
    }
  },
  '13.b': {
    t: 'Lire les lignes',
    q: 'Que montre ce graphique ? (Laissez le hasard de côté.)',
    hint: 'Les lignes sont-elles parallèles ? Si oui : sont-elles en pente, et sont-elles séparées ?',
    y: 'Croissance (cm)',
    n0: 'sol pauvre',
    n1: 'sol riche',
    low: 'peu d’eau',
    high: 'beaucoup d’eau',
    o: {
      a: 'Seule l’eau compte',
      b: 'Seuls les nutriments comptent',
      both: 'Les deux comptent, indépendamment l’un de l’autre',
      inter: 'L’effet des nutriments dépend de l’eau'
    },
    ok: {
      a: 'Les lignes sont plates (les nutriments ne font rien) et séparées (l’eau fait quelque chose).',
      b: 'Les lignes sont en pente (les nutriments font quelque chose) et presque superposées (l’eau ne fait rien).',
      both: 'Les lignes sont en pente, séparées et parallèles : chaque facteur ajoute sa propre part.',
      inter: 'Les lignes ne sont pas parallèles. L’effet des nutriments est différent avec beaucoup d’eau : ne rapportez donc pas un effet unique.'
    },
    w: {
      a: 'Suivez une ligne de gauche à droite : reste-t-elle plate ? Et les deux ont-elles la même allure ?',
      b: 'Comparez les deux lignes : sont-elles superposées d’un bout à l’autre ?',
      both: 'Pour cela, les deux lignes doivent avoir la même pente et être séparées.',
      inter: 'Les lignes sont parallèles, ou presque.'
    }
  },
  '13.c': {
    t: 'Quelles sommes des carrés ?',
    q: '{s} Quel type utilisez-vous ?',
    hint: 'À effectifs égaux, tous les types concordent. À effectifs inégaux, tout dépend de l’importance de l’interaction.',
    o: { one: 'Type I', two: 'Type II', three: 'Type III, avec des contrastes à somme nulle', any: 'Cela ne change rien' },
    s: {
      balanced: 'Vous avez dix plantes dans chacune des quatre combinaisons.',
      lost: 'Vous avez perdu quelques plantes, les effectifs sont donc inégaux. Il n’y a aucun signe d’interaction.',
      order: 'Vos effectifs sont inégaux, il n’y a pas d’interaction, et vos résultats changent avec l’ordre dans lequel vous tapez les facteurs.',
      inter: 'Vos effectifs sont inégaux, l’interaction est forte, et une revue demande quand même un test des effets principaux.',
      default: 'Vos effectifs sont inégaux, et vous voulez tester des effets principaux moyennés sur les niveaux de l’autre facteur, malgré une interaction.'
    },
    ok: {
      balanced: 'À effectifs égaux, les facteurs sont indépendants l’un de l’autre, et les types I, II et III donnent la même réponse.',
      lost: 'Le type II teste chaque facteur après l’autre, et c’est le choix le plus puissant sans interaction.',
      order: 'C’est le type I, par défaut dans aov(). Le type II ne dépend pas de l’ordre.',
      inter: 'Alors le type III, mais seulement avec contr.sum. Avec les contrastes par défaut de R, vous testeriez autre chose. Et regardez d’abord les effets simples.',
      default: 'C’est la question à laquelle répond le type III, à condition de régler les contrastes sur contr.sum.'
    },
    w: {
      one: 'Avec le type I, la réponse dépend de l’ordre des facteurs.',
      two: 'Le type II suppose qu’il n’y a pas d’interaction, et il ne compte qu’à effectifs inégaux.',
      three: 'Pour cela, il faut des effectifs inégaux et une interaction qui compte.',
      any: 'Cela ne vaut qu’à effectifs égaux dans toutes les combinaisons.'
    }
  },
  '14.a': {
    t: 'Ramener vers le milieu',
    q: 'Tous les poissons ensemble ont une fréquence cardiaque moyenne de {M}. Ce poisson a une moyenne de {m}, tirée de quelques mesures seulement. Selon le modèle, ses propres mesures méritent un poids de {w}. Qu’estime le modèle mixte pour ce poisson ?',
    hint: 'Partez de la moyenne générale, et faites {wp} du chemin vers la moyenne propre du poisson.',
    ok: '{M} + {w} × ({d}) = {e}. Moins un poisson a de mesures, plus il emprunte aux autres.',
    w: {
      own: 'C’est sa propre moyenne. Le modèle ne lui fait pas entièrement confiance.',
      all: 'C’est la moyenne générale. Ses propres mesures comptent quand même.',
      turned: 'Vous avez échangé les poids : {w} va au poisson lui-même.'
    }
  },
  '14.b': {
    t: 'Qui emprunte le plus ?',
    q: 'Trois poissons sont à la même distance de la moyenne générale. Lequel le modèle mixte ramène-t-il le plus vers le milieu ?',
    hint: 'À quelle moyenne vous fiez-vous le moins ?',
    fish: 'Poisson {f}',
    eq: 'Les trois autant',
    id: 'Poisson',
    n: 'Mesures',
    own: 'Moyenne propre',
    overall: 'Moyenne générale',
    ok: { why: 'Le poisson {few}, avec seulement 2 mesures. Sa moyenne peut être très fausse par hasard : le modèle s’appuie donc davantage sur les autres poissons.' },
    w: {
      k0: 'Celui-ci a plus de mesures, sa moyenne est donc plus fiable.',
      k1: 'Celui-ci a plus de mesures, sa moyenne est donc plus fiable.',
      k2: 'Celui-ci a plus de mesures, sa moyenne est donc plus fiable.',
      eq: 'Ils sont à la même distance, mais ils n’ont pas autant de mesures.'
    }
  },
  '14.c': {
    t: 'Quelle formule ?',
    q: '{s} Quel modèle convient ?',
    hint: 'Y a-t-il plusieurs mesures par individu ? Chaque individu a-t-il reçu les deux traitements ? La réponse est-elle oui ou non ?',
    s: {
      half: 'Vous relevez dix fois la fréquence cardiaque de chacun de 12 poissons. Six poissons ont reçu le médicament, six non.',
      both: 'Vous avez mesuré 15 poissons de nombreuses fois, avec et sans le médicament. Vous vous attendez à ce qu’ils ne réagissent pas tous de même.',
      alive: 'Vous testez 20 rats cinq fois chacun : trouvent-ils ou non la sortie du labyrinthe ? La moitié a reçu un médicament.',
      once: 'Vous avez pesé 40 souris, une fois chacune. La moitié a reçu un autre régime.',
      leaves: 'Vous avez mesuré dix feuilles sur chacun de 16 arbres. Huit arbres étaient fertilisés.',
      diet: 'Douze moutons ont reçu tour à tour les deux aliments, avec plusieurs pesées par aliment. Certains semblent en profiter bien plus que d’autres.',
      trap: 'Vous avez contrôlé 30 pièges pendant sept nuits : y a-t-il un coléoptère dedans ou non ? La moitié des pièges a un appât.'
    },
    ok: {
      half: 'Plusieurs mesures par poisson, et chaque poisson n’a reçu qu’un traitement : un niveau de base par poisson (ordonnée à l’origine aléatoire).',
      both: 'Chaque poisson a reçu les deux : on peut donc estimer une réaction propre à chacun (pente aléatoire).',
      alive: 'Oui ou non, répété par rat : logistique, avec une ordonnée à l’origine aléatoire.',
      once: 'Une valeur par souris : rien n’est répété, la régression ordinaire suffit donc.',
      leaves: 'C’est l’arbre qui a été fertilisé, pas la feuille : un niveau de base par arbre.',
      diet: 'Chaque mouton a reçu les deux aliments, et les réactions diffèrent : une pente aléatoire.',
      trap: 'Oui ou non, répété par piège : logistique, avec une ordonnée à l’origine aléatoire.'
    },
    w: {
      lm: 'Ce modèle prend toutes les mesures pour indépendantes.',
      int: 'Ce modèle donne à chaque individu son propre niveau de base, pour une réponse mesurée, et la même réaction à tous.',
      slope: 'Ce modèle demande des individus qui ont reçu les deux traitements, plusieurs fois.',
      glmer: 'Ce modèle est pour oui ou non.'
    }
  },
  '15.a': {
    t: 'Pas à pas',
    q: 'Voici les jours où {n} graines ont germé. Un plus signifie que vous avez cessé de suivre cette graine ce jour-là, avant qu’elle n’ait germé. Selon Kaplan et Meier, quelle part n’a pas encore germé juste après le jour {day} ?',
    hint: 'Pour chaque jour avec une germination : (graines qui attendent encore − 1) / graines qui attendent encore. Multipliez ces fractions. Une graine avec un plus ne compte plus ensuite.',
    ok: '{f} = {s}%. Les graines avec un plus ne font pas de marche, mais elles réduisent le nombre qui attend encore.',
    w: {
      event: 'Vous avez traité les graines avec un plus comme si elles avaient germé.',
      drop: 'Vous avez laissé de côté les graines avec un plus. Jusqu’à ce jour, elles vous disaient pourtant quelque chose : pas encore.',
      turned: 'C’est la part qui a germé.'
    }
  },
  '15.b': {
    t: 'Lire la courbe',
    q: 'Quel est le temps médian de germination dans cet essai ?',
    unit: 'jours',
    x: 'Jour',
    y: 'Pas encore germées',
    hint: 'Allez à 50% sur l’axe vertical, puis à droite jusqu’à la courbe, puis descendez.',
    ok: 'La courbe passe sous 50% au jour {m} : à ce moment, la moitié des graines avait germé.',
    w: { half: 'C’est la moitié du temps d’observation. Regardez la moitié des graines : 50% sur l’axe vertical.' }
  },
  '15.c': {
    t: 'Que dit le rapport ?',
    q: 'Pour des graines trempées par rapport à des non traitées, une régression de Cox sur la germination donne un rapport de risques de {h} (intervalle à 95% de {a} à {b}). Qu’est-ce que cela signifie ?',
    hint: 'Un rapport de 1 signifie aucune différence. 1 est-il dans l’intervalle ? Sinon, de quel côté ?',
    o: {
      faster: 'À tout moment, une graine trempée qui attend a plus de chances de germer',
      slower: 'À tout moment, une graine trempée qui attend a moins de chances de germer',
      open: 'On ne peut pas dire dans quel sens va l’effet',
      days: 'Les graines trempées mettent {h} fois autant de jours'
    },
    ok: {
      faster: 'Au-dessus de 1, et tout l’intervalle aussi : les graines trempées germent à {h} fois le rythme des autres.',
      slower: 'Sous 1, et tout l’intervalle aussi : les graines trempées germent à {h} fois le rythme des autres, donc plus lentement.',
      open: 'L’intervalle contient 1 : le trempage peut donc accélérer les choses ou les ralentir.'
    },
    w: {
      faster: 'Pour cela, tout l’intervalle doit être au-dessus de 1.',
      slower: 'Pour cela, tout l’intervalle doit être sous 1.',
      open: 'L’intervalle ne contient pas 1 : la direction est donc claire.',
      days: 'Le rapport compare des rythmes, pas des temps. Un rythme plus élevé signifie une attente plus courte.'
    }
  },
  '15.d': {
    t: 'Inoffensif ou non ?',
    q: '{s} Cela déforme-t-il la courbe de survie ?',
    hint: 'La raison de leur départ a-t-elle un rapport avec leurs chances de survie ?',
    o: { fine: 'Non, cette censure est inoffensive', guilty: 'Oui, la courbe devient trompeuse' },
    w: {
      fine: 'Ceux qui sont partis avaient-ils les mêmes perspectives que ceux qui sont restés ?',
      guilty: 'La raison n’a rien à voir avec leur état. Ceux qui restent peuvent parler pour eux.'
    },
    s: {
      end: 'L’étude s’est terminée après 60 jours, et 14 animaux étaient encore en vie.',
      sick: 'Vous avez retiré de l’étude les animaux qui paraissaient très malades.',
      power: 'Une panne de courant a mis fin à l’expérience dans une pièce choisie au hasard.',
      moved: 'Les patients qui se sentaient mieux ne venaient plus à l’hôpital.',
      drawn: 'Chaque semaine, vous avez tiré au sort deux animaux pour une autre étude.',
      side: 'Des patients aux effets secondaires graves ont arrêté le traitement, et vous les avez perdus de vue.'
    },
    ok: {
      end: 'Tous étaient encore en vie à la fin, quel que soit leur état. La méthode est faite pour cela.',
      sick: 'Vous avez retiré ceux qui allaient mourir. La courbe devient bien trop optimiste.',
      power: 'La panne de courant n’a pas choisi selon la santé.',
      moved: 'Ceux qui vont bien disparaissent, la courbe devient donc trop pessimiste.',
      drawn: 'Le sort ne regarde pas la santé.',
      side: 'Ceux qui sont partis allaient sans doute plus mal, et vous ne savez pas ce qu’ils sont devenus.'
    }
  },
  '16.a': {
    t: 'Mélangé, et ensuite ?',
    q: 'Vous mélangez les étiquettes {N} fois. Dans {up} cas, la différence est au moins aussi grande que la vôtre, et dans {dn} cas elle est au moins aussi grande dans l’autre sens. Quelle est la valeur p (bilatérale) ?',
    hint: 'Quelle part de tous les mélanges est au moins aussi loin de zéro, dans un sens ou dans l’autre ?',
    ok: '({up} + {dn}) / {N} = {p}. Ni formule ni distribution normale, il suffit de compter.',
    w: {
      one: 'Vous n’avez compté qu’un seul sens. Une grande différence dans l’autre sens vous aurait surpris aussi.',
      two: 'Vous n’avez compté que l’autre sens.',
      count: 'C’est le nombre. Divisez-le par le nombre de mélanges.',
      rest: 'C’est la part qui se trouve plus près de zéro.'
    }
  },
  '16.b': {
    t: 'Un vrai échantillon bootstrap',
    q: 'Vos données sont {x}. Lequel de ceux-ci peut être un échantillon bootstrap ?',
    hint: 'Autant de valeurs, tirées de vos propres données, et chacune peut être tirée à nouveau.',
    ok: 'Six valeurs, toutes issues de vos données. Certaines apparaissent deux fois et d’autres pas du tout : c’est ce que fait le tirage avec remise.',
    w: {
      short: 'Celui-ci a moins de valeurs que votre échantillon. L’intervalle correspondrait alors à une étude plus petite.',
      alien: 'Il contient une valeur qui n’est pas dans vos données. Le bootstrap ne connaît que ce que vous avez mesuré.'
    }
  },
  '16.c': {
    t: 'Quel outil ?',
    q: '{s} Que prenez-vous ?',
    hint: 'Voulez-vous savoir quelle est l’incertitude d’une estimation, ou s’il y a une différence ? Et avez-vous assez de valeurs pour y tirer ?',
    o: { boot: 'Un intervalle bootstrap', perm: 'Un test de permutation', none: 'Aucun des deux ne peut aider' },
    s: {
      index: 'Vous avez calculé un indice de diversité à partir de 60 parcelles, et vous voulez connaître sa précision.',
      eight: 'Vous voulez savoir si deux groupes asymétriques de huit diffèrent.',
      ratio: 'Vous voulez un intervalle pour le rapport de deux médianes, avec 50 valeurs chacune.',
      labels: 'Vous voulez savoir si une corrélation pourrait être due au hasard, sans supposer une distribution normale.',
      half: 'Votre piège a manqué la moitié la plus petite des coléoptères, et vous voulez connaître la vraie médiane.',
      three: 'Vous avez trois valeurs, et vous voulez un intervalle à 95% fiable pour la médiane.'
    },
    ok: {
      index: 'Il n’y a pas de formule, mais il y a assez de parcelles : tirez de nouveaux ensembles de 60 parcelles, et calculez l’indice chaque fois.',
      eight: 'Mélangez les étiquettes, et voyez à quelle fréquence le hasard fait aussi bien.',
      ratio: 'Quelle est l’incertitude d’une estimation ? Le bootstrap est fait pour cela.',
      labels: 'Mélangez une des deux variables, et calculez la corrélation chaque fois.',
      half: 'Le rééchantillonnage répète ce qui est dans votre échantillon, biais compris. Il vous faut un autre piège.',
      three: 'Trois valeurs ne montrent presque rien des queues. L’intervalle paraîtrait précis et serait faux. Récoltez plus de données.'
    },
    w: {
      boot: 'Le bootstrap montre l’incertitude d’une estimation, à condition que l’échantillon soit juste et pas trop petit.',
      perm: 'Un test de permutation demande s’il y a une différence ou un lien. Il ne donne pas d’intervalle pour une estimation.',
      none: 'Si, l’un d’eux le peut : l’échantillon est juste, et la question convient.'
    }
  }
};
