'use strict';
merge(LANG.fr.exp, {
  '1.1': {
    title: 'Un fleuve, beaucoup d’échantillons',
    lead: 'Vous voulez savoir combien de temps dure en moyenne une remontée, de la station de pilotage au poste à quai. Impossible de chronométrer chaque navire, vous en notez donc quelques-uns. (Le fleuve du cours compte 20 000 remontées. Celui-ci en a 300, pour que vous puissiez les voir toutes. Les grands navires mettent ici plus de temps : un grand navire dans le dessin est donc une remontée lente.)',
    params: { n: 'Remontées par échantillon' },
    acts: { again: 'Prendre un autre échantillon' },
    reads: { pop: 'Moyenne de toutes les remontées', cur: 'Moyenne de cet échantillon', off: 'Écart de cet échantillon', range: 'Échantillons jusqu’ici, du plus bas au plus haut' },
    lab: { x: 'Durée moyenne (min)', lake: 'toutes les remontées', catch: 'cet échantillon', earlier: 'échantillons précédents', fish: 'Remontée de {v} min' },
    q: 'Vous prenez deux échantillons de 30 remontées chacun. Les deux moyennes seront-elles égales ?',
    o: ['Oui, c’est le même fleuve', 'Presque jamais', 'Seulement si les échantillons sont aléatoires'],
    why: 'Le trafic reste le même, mais chaque échantillon contient d’autres navires. Le tirage aléatoire ne l’empêche pas : c’est lui qui rend les différences prévisibles.',
    tries: ['Prenez dix échantillons de 3 remontées. Portez ensuite la taille à 60 et prenez-en dix autres. Que devient la dispersion des repères ?', 'Trouvez un échantillon de 5 remontées qui se trompe de plus de 40 minutes. L’auriez-vous su sans voir tout le fleuve ?'],
    find: 'La moyenne de toutes les remontées est un paramètre : un nombre fixe, que vous ne verrez jamais. La moyenne d’un échantillon est une statistique : vous la connaissez, mais un autre échantillon donne un autre nombre. Cette variation entre échantillons n’est pas une erreur de votre part. Elle est là chaque fois que vous travaillez avec un échantillon, qu’il contienne des remontées, des rapports de midi ou des flacons d’huile, et des échantillons plus grands la réduisent.'
  },
  '1.2': {
    title: 'Mille carnets',
    lead: 'En réalité, vous faites votre étude une seule fois. Ici, vous pouvez la faire mille fois, noter la moyenne de chaque échantillon et regarder l’ensemble des moyennes.',
    params: { shape: 'Forme du trafic', sd: 'Dispersion des remontées, σ (min)', n: 'Remontées par échantillon, n' },
    acts: { one: '1 échantillon', hundred: '100 échantillons', thousand: '1000 échantillons' },
    reads: { trips: 'Échantillons jusqu’ici', sdl: 'Dispersion des remontées (écart-type)' },
    lab: { x: 'Durée (min)', top: 'Toutes les remontées, avec votre dernier échantillon', bottom: 'La moyenne de chaque échantillon', bar: '{k} échantillons avec une moyenne de {a} à {b} min' },
    q: 'Vous voulez que les moyennes se dispersent deux fois moins. Combien de remontées en plus faut-il par échantillon ?',
    o: ['Deux fois plus', 'Quatre fois plus', 'Cela dépend de la forme du trafic'],
    why: 'La taille de l’échantillon est sous une racine. Diviser la dispersion par deux demande quatre fois plus de remontées, quelle que soit l’allure du trafic.',
    tries: ['Prenez 1000 échantillons avec n = 10, puis avec n = 30 et avec n = 100. Combien gagnez-vous en précision avec dix fois plus d’effort ?', 'Ramenez la dispersion des remontées de 60 à 30 minutes, comme sur un fleuve sans écluses. Avant de regarder : le graphique du bas va-t-il s’élargir ou se resserrer ?', 'Quelle taille d’échantillon donne une erreur standard d’environ 6 minutes ?', 'Choisissez le trafic à deux pics (certains navires montent directement, d’autres attendent la marée) et n = 1. Portez ensuite n à 2, 5 et 30. Quand les deux pics disparaissent-ils du graphique du bas ?'],
    find: 'Deux questions différentes, deux nombres différents. L’écart-type dit de combien les remontées diffèrent entre elles, et il ne diminue pas quand vous en notez davantage. Qui doit recevoir un navire a besoin de ce nombre-là. L’erreur standard dit de combien votre moyenne varierait d’un échantillon à l’autre, et elle vaut σ/√n. Tous ces ensembles de moyennes se trouvent autour de la vraie moyenne : un échantillon honnête est sans biais, même quand il manque sa cible. La simulation et la formule sont d’accord, et c’est pourquoi vous pouvez croire la formule quand vous n’avez les moyens que d’une étude. De plus, les moyennes forment une cloche, même quand le trafic n’en forme pas.'
  },
  '1.3': {
    title: 'Plus de navires ne réparent pas le filet',
    lead: 'Dans l’un des échantillons, chaque remontée a la même chance. L’autre vient des navires que vous voyez sur l’AIS : les grands navires y figurent donc plus souvent que les petits, et sur ce fleuve les grands navires mettent plus de temps. Les deux échantillons continuent de grandir.',
    params: { k: 'À quel point le second échantillon favorise les grands navires', n: 'Remontées notées jusqu’ici' },
    acts: { again: 'Commencer deux nouveaux échantillons' },
    reads: { fair: 'Échantillon honnête', sel: 'Échantillon sélectif', bias: 'Biais de l’échantillon sélectif' },
    lab: { x: 'Remontées notées (échelle logarithmique)', y: 'Durée moyenne estimée (min)', fair: 'échantillon honnête', sel: 'sélectif' },
    q: 'L’échantillon sélectif compte 50 remontées et sa moyenne est trop élevée. Que se passe-t-il après 5000 remontées ?',
    why: 'Plus de remontées rendent l’estimation stable. Elles ne la rendent pas juste, car chaque remontée supplémentaire passe par le même filtre.',
    tries: ['Mettez la préférence à 0. Les deux échantillons devraient maintenant raconter la même histoire.', 'Mettez-la à 0,3 et comparez les échantillons à 10 remontées, puis à 5000. À quelle taille pourriez-vous encore prendre le biais pour du hasard ?'],
    find: 'Plus de données réduisent le bruit et laissent le biais intact. L’échantillon sélectif devient même plus dangereux en grandissant : l’estimation paraît de plus en plus sûre, autour de la mauvaise valeur. L’AIS est un tel filtre, car beaucoup de petites unités n’ont pas l’obligation de l’embarquer. Une base de données d’accidents en est un autre : une étude sur les années 2005 à 2009 a estimé qu’environ la moitié des accidents de navires n’avaient jamais été signalés. Un pavillon avec beaucoup d’accidents dans la base a peut-être des navires dangereux, ou des capitaines honnêtes. Le remède est un meilleur échantillon et non un plus grand.'
  },
  '1.4': {
    title: 'Deux façons de manquer sa position',
    lead: 'Votre navire est à quai, à une position connue exactement. Le système de positionnement donne un point après l’autre. Le centre de la cible est la vraie position, chaque point est une mesure, et chaque anneau représente 10 mètres.',
    params: { bias: 'Erreur systématique (anneaux), vers l’est et vers le nord', sd: 'Erreur aléatoire (anneaux)', n: 'Nombre de points' },
    acts: { again: 'Prendre de nouveaux points' },
    reads: { verdict: 'Ce système est', off: 'Moyenne, distance à la vérité (anneaux)', spread: 'Dispersion des points (anneaux)' },
    lab: { shot: 'un point' },
    q: 'Un système est précis mais pas juste. Quel remède agit ?',
    o: ['Prendre plus de points', 'Le comparer à une autre méthode', 'Les deux se valent'],
    why: 'La répétition élimine en moyenne l’erreur aléatoire. Une erreur systématique est chaque fois la même : elle survit donc à toutes les répétitions. Vous ne la trouvez qu’en comparant avec autre chose, un relèvement par exemple.',
    tries: ['Réalisez les quatre combinaisons : précis ou non, juste ou non.', 'Prenez une grande dispersion sans biais et passez de 5 à 200 points. Que fait la moyenne ?', 'Ajoutez maintenant un biais de 1,8 anneau et recommencez.'],
    find: 'La précision concerne la dispersion des points, la justesse la distance entre leur moyenne et la vraie position. Les deux sont indépendantes. Plus de points rapprochent de la vérité la moyenne d’un système imprécis, mais ne corrigent jamais un biais. Si vous portez une position WGS84 sans correction sur une carte papier établie dans un autre système géodésique, vous pouvez vous tromper de plus de 150 mètres, même si tous vos points s’accordent entre eux. Il en va de même pour un manomètre que personne n’a étalonné. Une petite erreur standard ne dit donc quelque chose que sur la précision. (Ici, nous appelons un système précis quand la dispersion ne dépasse pas un anneau, et juste quand le biais le place à un anneau du centre au plus. Dans votre travail, c’est vous qui fixez cette limite.)'
  }
});
