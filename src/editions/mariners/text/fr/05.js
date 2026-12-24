'use strict';
merge(LANG.fr.exp, {
  '5.1': {
    lab: { say: { pair: { sep: 'Des navires (ou moteurs, ou personnes) différents', same: 'Les mêmes, deux fois' } }, note: { PT: 'Chaque navire est son propre témoin : la variation entre navires disparaît donc. Le test travaille sur les différences.' }, case: { fert: 'Vous comparez 15 moteurs avec une nouvelle huile cylindre et 15 autres avec l’ancienne. Après 1000 heures de marche, vous mesurez l’usure, qui semble à peu près normale.', hearts: 'Vous mesurez la consommation de 12 navires sur la même route, avant et après le polissage de leur hélice. Les changements semblent à peu près normaux.', sites: 'Vous notez combien de temps les navires attendent un poste à quai dans trois ports, 12 navires par port. La plupart attendent quelques heures, certains attendent des jours.', light: 'Vous testez trois huiles sur 60 moteurs, 20 par huile, et mesurez l’usure des chemises. Les valeurs semblent à peu près normales.', mass: 'Vous connaissez la vitesse et la consommation journalière de 40 navires comparables dans une plage de vitesses étroite, et vous voulez savoir combien de tonnes coûte un nœud de plus.', flowers: 'Vous notez pour 80 navires inspectés s’ils ont plus ou moins de 15 ans, et si l’inspecteur a trouvé une anomalie. Chaque case du tableau contient au moins 10 navires.', rare: 'Vous notez pour 16 exercices d’embarcation de sauvetage s’ils ont eu lieu de jour ou de nuit, et si quelque chose a mal tourné. Dans une des cases, vous n’attendez que 4 exercices.', parasites: 'Vous comptez les alarmes par quart pendant 15 quarts avec un système d’alarme et 15 quarts avec un autre. Quelques quarts ont été extrêmement bruyants.', depth: 'Vous mesurez la lumière à de nombreuses profondeurs sous un navire de recherche. Elle baisse d’abord vite, puis de plus en plus lentement. À quel point la profondeur et la lumière sont-elles liées ?' } },
    q: 'Vous comparez le temps d’attente des navires dans deux ports, et quelques navires ont attendu extrêmement longtemps. Quel test ?',
    tries: ['Demandez quelques études et trouvez le test de chacune.', 'Suivez l’arbre pour une question de votre propre navire. Y a-t-il une question à laquelle vous ne pouvez pas encore répondre ?', 'Quelle question manque dans cet arbre ? (L’expérience 5.5 porte sur elle.)'],
    find: 'Presque personne ne connaît tous les tests par cœur, et ce n’est pas nécessaire. Votre question est-elle une comparaison, une relation ou un lien entre catégories ? La réponse est-elle un nombre ou une catégorie, et semble-t-elle normale ? Quelques réponses vous mènent au test. L’arbre suppose une chose sans la demander : que chaque mesure vient d’une unité indépendante, comme un autre navire. Si ce n’est pas le cas, aucune branche n’est bonne. Les comptages, les données oui ou non et les durées censurées ont leurs propres modèles (modules 9 et 15).'
  },
  '5.2': {
    lead: 'Des moteurs tournent avec trois huiles cylindre, et vous mesurez à quelle vitesse leurs chemises s’usent. À gauche, vous voyez chaque moteur, à droite les trois différences entre les huiles, avec des intervalles corrigés. (Les chiffres sont inventés.)',
    params: { a: 'Vraie moyenne, huile A (µm par 1000 h)', b: 'Vraie moyenne, huile B (µm par 1000 h)', c: 'Vraie moyenne, huile C (µm par 1000 h)', sd: 'Écart-type au sein d’un groupe (µm)', n: 'Moteurs par huile' },
    acts: { again: 'Tester d’autres moteurs' },
    reads: { ba: 'Huile B − huile A', ca: 'Huile C − huile A', cb: 'Huile C − huile B' },
    lab: { y: 'Usure de la chemise (µm par 1000 h)', low: 'huile A', medium: 'huile B', high: 'huile C', dx: 'Différence d’usure moyenne (µm par 1000 h)' },
    o: ['Les trois huiles diffèrent', 'Au moins une huile diffère d’une autre', 'L’huile A est la meilleure'],
    tries: ['Les trois différences sont réelles. Testez quelques fois d’autres moteurs : laquelle apparaît et disparaît sans cesse ?', 'Portez le nombre de moteurs à 80. Cette différence se montre-t-elle maintenant à chaque fois ?', 'Rendez les trois vraies moyennes égales et tirez de nouveaux moteurs, encore et encore. À quelle fréquence l’ANOVA donne-t-elle une fausse alerte ?', 'Portez la dispersion au sein des groupes de 10 à 30 µm. Que devient F ?'],
    find: 'F compare la variation entre les groupes à la variation au sein des groupes. Un grand F signifie qu’au moins une moyenne se détache. Tukey examine ensuite toutes les paires et élargit un peu les intervalles, pour payer les comparaisons multiples. Et ces intervalles vous disent quelle est la taille de chaque différence. Une paire dont l’intervalle contient zéro n’est pas prouvée égale : avec 20 moteurs par huile, une différence réelle de 5 µm reste souvent cachée.'
  },
  '5.3': {
    lead: 'Les temps d’attente des navires, deux fois : à gauche tels que vous les avez notés, à droite sous forme de rangs (la plus petite valeur reçoit 1, la suivante 2). L’un des tests utilise les valeurs, l’autre seulement les rangs.',
    params: { k: 'Ports', n: 'Navires par port', out: 'Une valeur extrême dans le port A' },
    lab: { y: 'Temps d’attente (h)', a: 'port A', b: 'port B', c: 'port C' },
    q: 'Un temps d’attente dans le port A s’avère dix fois trop grand. Que devient le test sur les rangs ?',
    why: 'La plus grande valeur a le rang le plus élevé, que le navire ait attendu une heure de plus que les autres ou un mois.'
  },
  '5.4': {
    title: 'Vieux navires, navires récents et l’inspecteur',
    lead: 'Un inspecteur visite 80 navires et note pour chacun s’il a plus ou moins de 15 ans, et s’il y a une anomalie. Les deux sont-ils liés ? Les cercles pleins sont vos effectifs. Les anneaux montrent ce que vous attendriez si l’âge ne comptait pas. (Les effectifs sont inventés.)',
    params: { a: 'Plus vieux, anomalie', b: 'Plus vieux, aucune', c: 'Plus récent, anomalie', d: 'Plus récent, aucune' },
    reads: { share: 'Avec anomalie, vieux / récents' },
    lab: { r0: 'plus vieux', r1: 'plus récent', c0: 'anomalie', c1: 'aucune' },
    q: 'Parmi les navires plus vieux, 75% ont une anomalie. Quand attendez-vous un khi-deux nul ?',
    o: ['Quand les quatre effectifs sont égaux, et seulement alors', 'Quand 75% des navires récents en ont une aussi', 'Quand aucun navire récent n’a d’anomalie'],
    why: 'Le test compare des parts. Si la part de navires avec une anomalie est la même dans les deux groupes, l’âge ne vous dit rien sur les anomalies.',
    tries: ['Changez la ligne des navires récents jusqu’à ce que cercles et anneaux coïncident. À quoi ressemblent les deux parts ?', 'Divisez tous les effectifs par cinq (6, 2, 3, 5). Les proportions restent les mêmes. Que devient p ?', 'Regardez encore ces petits effectifs. Quel écart y a-t-il entre le test du khi-deux et le test exact de Fisher ?'],
    find: 'Les effectifs attendus découlent des seuls totaux des lignes et des colonnes, comme si l’âge et les anomalies n’avaient aucun rapport. Chaque case ajoute sa propre distance entre l’observé et l’attendu, et le khi-deux en est la somme. La taille de l’échantillon compte autant que la configuration : les mêmes parts avec moins de navires prouvent moins. Si un effectif attendu tombe sous 5 environ, le khi-deux devient fragile et le test exact de Fisher est plus sûr. (R applique une petite correction à un tableau deux sur deux, et nous aussi.)'
  },
  '5.5': {
    title: 'Deux navires et 240 rapports de midi',
    lead: 'Un navire reçoit un additif pour carburant, un autre non. Vous prenez 120 rapports de midi de chaque navire et calculez la consommation par mille marin. Dans cette expérience, l’additif ne fait absolument rien.',
    params: { fish: 'Navires par groupe', read: 'Rapports de midi par navire', sf: 'Écart-type entre navires (kg par mille marin)' },
    acts: { again: 'Prendre d’autres navires' },
    reads: { naive: 'p, en comptant chaque rapport de midi', fair: 'p, une moyenne par navire', n: 'Rapports de midi / navires par groupe', m1: 'Fausses alertes sur 500 études, chaque rapport de midi', m2: 'Fausses alertes sur 500 études, par navire' },
    lab: { y: 'Carburant (kg par mille marin)', c: 'sans additif', t: 'additif', key: 'Chaque nuage est un navire. La ligne est la moyenne de ce navire.', none: 'impossible avec un seul navire' },
    q: 'Vous prenez 120 rapports de midi d’un navire avec l’additif et 120 d’un navire sans. Quelle est la taille de votre échantillon par groupe ?',
    why: 'L’additif a été donné à un seul navire. Les 120 rapports de midi vous en apprennent beaucoup sur ce navire, et presque rien sur les navires en général.',
    tries: ['Regardez la première valeur p et rappelez-vous que l’additif ne fait rien. Prenez ensuite quelques fois d’autres navires.', 'Menez 500 études. À quelle fréquence le test naïf donne-t-il une fausse alerte ?', 'Comparez 3 navires avec 120 rapports de midi et 20 navires avec 5 rapports de midi. À quelle étude faites-vous confiance ?', 'Mettez la variation entre navires à 0. Le test naïf se trompe-t-il encore ?'],
    find: 'Les rapports de midi d’un même navire se ressemblent. Un test qui compte chaque rapport comme un navire distinct croit en savoir bien plus qu’il n’en sait, et avec un navire par groupe il donne une fausse alerte dans la plupart des études. Le remède est simple : demandez-vous à quelle unité vous avez appliqué le traitement (le navire, le moteur, le cylindre) et analysez une valeur par unité. Plus de rapports de midi rendent chaque navire plus précis. Seuls plus de navires vous apprennent quelque chose sur les navires. (Le module 14 montre comment utiliser honnêtement tous les rapports de midi.)'
  }
});
