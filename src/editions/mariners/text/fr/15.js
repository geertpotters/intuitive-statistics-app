'use strict';
merge(LANG.fr.exp, {
  '15.1': {
    title: 'Et les joints qui n’ont rien fait ?',
    lead: 'Vous suivez 60 joints d’arbre de pompes depuis le jour de leur montage. Après quatorze mois, l’étude s’arrête, et certains joints n’ont pas lâché. Qu’en faites-vous ? (Chiffres inventés.)',
    params: { how: 'Que faites-vous des joints qui n’ont pas lâché ?', mean: 'Vraie durée de vie moyenne d’un joint (mois)', end: 'Fin de l’étude (mois)' },
    opts: { how: { event: 'Noter le dernier mois' } },
    acts: { again: 'Prendre d’autres joints' },
    reads: { d: 'Lâché pendant l’étude', c: 'Fonctionne encore à la fin' },
    lab: { x: 'Mois', y: 'Fonctionne encore', lanes: 'Une ligne par joint', ger: 'échoué', cen: 'fonctionne encore à la fin', med: 'Médiane (mois)', avg: 'Moyenne (mois)', left: 'Restants après l’étude', cap: 'Trois façons de traiter les mêmes joints', h: { event: 'Dernier mois' } },
    q: 'Vous écartez tous les joints qui n’ont pas lâché, et calculez la durée de vie moyenne des autres. Qu’obtenez-vous ?',
    o: ['Une bonne estimation', 'Une durée de vie trop courte', 'Une durée de vie trop longue'],
    why: 'Vous avez retiré précisément les meilleurs joints. Il reste ceux qui ont lâché tôt.',
    tries: ['Comparez les trois courbes avec la vraie. Laquelle la suit ?', 'Arrêtez l’étude après 6 mois, puis après 40 mois. Quand ce que vous faites compte-t-il le plus ?', 'Noter le dernier mois donne une médiane correcte. Regardez la moyenne et la fin de la courbe. Qu’est-ce qui ne va pas ?'],
    find: 'Un joint qui fonctionne encore au mois 14 n’est pas une valeur manquante. Vous savez quelque chose de lui : il dure plus de 14 mois. C’est une observation censurée. Si vous l’écartez, vous jetez les meilleurs joints, et si vous notez 14 comme durée de vie, vous inventez une panne que personne n’a vue. Gardez-le et marquez-le comme censuré, et la méthode utilise exactement ce que vous savez. (La moyenne de la version censurée suppose que la probabilité de panne reste la même chaque mois, donc que les joints ne s’usent pas. La médiane et la courbe n’en ont pas besoin.)'
  },
  '15.2': {
    lead: 'Dix joints, quatorze mois. Faites glisser le bout d’une ligne vers un autre mois, ou déclarez un joint censuré, et voyez comment la courbe se construit.',
    acts: { again: 'Prendre d’autres joints', all: 'Faire lâcher tous les joints' },
    reads: { ev: 'Lâché', med: 'Médiane (mois)', end: 'Fonctionne encore à la dernière observation' },
    lab: { lanes: 'Joint', seed: 'Joint {n}', day: 'mois {d}', x: 'Mois', y: 'Fonctionne encore', tog: 'Touchez un numéro pour censurer ce joint, ou pour annuler :', ger: 'échoué', cen: 'censuré (vu en marche pour la dernière fois ce mois-là)', day0: 'Mois', ev: 'Lâché', cap: 'Le calcul : seulement les moments où un joint a lâché' },
    q: 'Un navire est vendu au mois 6, et son joint quitte votre étude alors qu’il fonctionne encore. Que fait la courbe au mois 6 ?',
    why: 'Rien n’a lâché : il n’y a donc pas de marche. Mais dès lors moins de joints sont à risque, et chaque panne suivante pèse plus lourd.',
    tries: ['Suivez le tableau de haut en bas et multipliez vous-même les fractions.', 'Censurez un joint précoce, et comparez les marches suivantes avant et après.', 'Faites lâcher ou non le dernier joint. Où la courbe se termine-t-elle dans chaque cas ?', 'Montrez l’intervalle. Pourquoi s’élargit-il vers la droite ?'],
    find: 'À chaque moment où quelque chose lâche, vous demandez : combien étaient encore à risque, et quelle fraction d’entre eux est passée ? La courbe est le produit de toutes ces fractions. Un joint censuré compte parmi ceux à risque jusqu’à la dernière fois que vous l’avez vu, puis il quitte le calcul en silence (la petite marque sur la courbe). La méthode utilise donc chaque joint aussi longtemps qu’il a été suivi. À droite, il ne reste que quelques joints, et c’est là que la courbe est la moins sûre.'
  },
  '15.3': {
    title: 'Lequel lâche le premier ?',
    lead: 'Un nouveau type de joint d’arbre dure plus longtemps que l’actuel, du moins selon le fournisseur. Deux courbes, un test, et un nombre pour la différence.',
    params: { a: 'Durée de vie moyenne, nouveau type (mois)', b: 'Durée de vie moyenne, type actuel (mois)', n: 'Joints par groupe', end: 'Fin de l’étude (mois)' },
    acts: { again: 'Prendre d’autres joints', many: 'Répéter l’étude 100 fois' },
    reads: { ma: 'Médiane, nouveau type (mois)', mb: 'Médiane, type actuel (mois)', hr: 'Rapport de risques, nouveau contre actuel', pw: 'Études avec p sous 0,05' },
    lab: { x: 'Mois', y: 'Fonctionne encore', a: 'nouveau type', b: 'type actuel', est: 'nouveau contre actuel' },
    q: 'Le rapport de risques du nouveau type contre l’actuel est de 0,5. Qu’est-ce que cela signifie ?',
    o: ['Les nouveaux joints durent moitié moins longtemps', 'À tout moment, un nouveau joint qui fonctionne encore a deux fois moins de chances de lâcher', 'La moitié des nouveaux joints lâchent'],
    why: 'Le risque instantané est la probabilité que cela arrive maintenant, pour ceux à qui ce n’est pas encore arrivé. Le rapport compare cela entre les groupes.',
    tries: ['Donnez aux deux types la même durée de vie moyenne et répétez l’étude 100 fois. À quelle fréquence la différence est-elle significative, et à quelle fréquence devrait-elle l’être ?', 'Prenez 7 mois pour le type actuel. Combien de joints faut-il pour montrer que le nouveau est meilleur ?', 'Arrêtez l’étude au mois 4. Que perdez-vous, et est-ce autant que vous le pensiez ?'],
    find: 'Le test du log-rank compare deux courbes entières : à chaque panne, il vérifie si les pannes se répartissent entre les groupes comme on l’attend d’après les nombres à risque. Il donne une valeur p et pas de taille. Le modèle de Cox donne une taille, le rapport de risques, et peut aussi tenir compte d’autres variables, comme la pression ou le liquide pompé. Lisez-le comme au module 9 : 1 signifie aucune différence, et moins de 1 signifie moins de pannes à tout moment, donc une vie plus longue. Le modèle suppose que le rapport reste le même pendant toute l’étude, et c’est le cas ici, puisque nous l’avons simulé ainsi.'
  },
  '15.4': {
    lead: 'Des joints quittent votre étude avant la fin. Parfois cela n’a rien à voir avec leur état (le navire a été vendu). Parfois le mécanicien les remplace parce qu’ils commencent à fuir. L’ordinateur traite les deux de la même façon.',
    params: { why: 'Pourquoi des joints quittent-ils l’étude ?', n: 'Joints' },
    opts: { why: { sick: 'Parce qu’ils sont sur le point de lâcher' } },
    acts: { again: 'Prendre d’autres joints' },
    reads: { mt: 'Vraie durée de vie médiane (mois)', me: 'Durée de vie médiane estimée (mois)', st: 'Fonctionne vraiment au mois 14', se: 'Fonctionne au mois 14, selon l’estimation' },
    lab: { x: 'Mois', y: 'Fonctionne encore' },
    q: 'Des joints sur le point de lâcher sont remplacés et notés comme censurés. À quoi ressemble la courbe ?',
    why: 'Leurs pannes n’apparaissent jamais dans les données. La méthode suppose qu’ils auraient tenu aussi bien que les autres.',
    tries: ['Comparez les deux raisons pour une même part de retraits. Que devient la courbe noire ?', 'Laissez partir 80% pour une autre raison. La courbe est-elle fausse, ou seulement incertaine ?', 'Prenez 500 joints qui partent parce qu’ils sont sur le point de lâcher. Une étude plus grande aide-t-elle ?'],
    find: 'Kaplan–Meier suppose qu’un joint censuré avait les mêmes perspectives que les joints restés. Si la raison du départ a un rapport avec le résultat, c’est faux, et la courbe se trompe systématiquement, quelle que soit la taille de l’étude. Rien dans la sortie ne vous avertit, et aucune commande ne le répare. Un bon entretien rend ce piège fréquent : meilleur est le mécanicien, moins il y a de pannes dans les registres. Notez donc pourquoi chaque pièce a été remplacée, comptez le remplacement d’un joint qui fuit comme un événement, et indiquez combien sont partis et pour quelle raison.'
  }
});
