'use strict';
merge(LANG.fr.exp, {
  '6.1': {
    lead: 'Une seule grue travaille un petit navire feeder. Plus il reste à quai, plus on déplace de conteneurs. Saisissez les deux poignées bleues et placez la droite à travers les points le mieux possible. Demandez ensuite à l’ordinateur. (Les chiffres sont inventés.)',
    params: { n: 'Nombre d’escales' },
    acts: { far: 'Ajouter ou retirer une escale étrange', again: 'Prendre d’autres escales' },
    reads: { line: 'Votre droite : conteneurs =' },
    lab: { x: 'Temps à quai (h)', y: 'Conteneurs déplacés', len: 'heures', pt: '{x} h, {y} conteneurs', left: 'Poignée gauche, à {v} conteneurs', right: 'Poignée droite, à {v} conteneurs' },
    q: 'Un navire est resté 39,5 heures à quai avec une grue en panne, et seuls 40 conteneurs ont été déplacés. Que fait la meilleure droite ?',
    o: ['Elle ignore cette escale', 'Elle se penche vers cette escale', 'Elle se déplace vers le haut'],
    why: 'Le résidu de cette escale est grand, et il compte au carré. La droite peut beaucoup réduire le total en lui cédant.',
    tries: ['À l’œil, jusqu’où pouvez-vous approcher du minimum ?', 'Montrez la meilleure droite, puis déplacez un peu une poignée. Trouvez-vous une droite avec un total plus petit ?', 'Ajoutez l’escale étrange et montrez de nouveau la meilleure droite. Que devient la pente ? Et avec 20 escales au lieu de 8 ?']
  },
  '6.2': {
    params: { b1: 'Vraie pente (conteneurs par heure)', sd: 'Bruit autour de la droite (conteneurs)', n: 'Nombre d’escales' },
    acts: { again: 'Prendre d’autres escales' },
    lab: { x: 'Temps à quai (h)', y: 'Conteneurs déplacés', pt: '{x} h, {y} conteneurs', say: { slope: 'La pente : chaque heure de plus à quai va de pair avec {b} conteneurs de plus, en moyenne. C’est l’effet, avec son unité.', int: 'L’ordonnée à l’origine : la droite prédit {a} conteneurs pour un navire qui reste 0 heure. Aucun navire ne fait cela. Un nombre négatif correspond ici au temps perdu pour l’amarrage, le saisissage et les papiers avant que le premier conteneur ne bouge.', se: 'L’erreur standard de la pente est de {se}. Avec d’autres escales, la pente serait un peu différente, quelque part entre {lo} et {hi} (intervalle à 95%).', s: 'La distance typique entre une escale et la droite : {s} conteneurs. La bande montre une erreur standard résiduelle de chaque côté.', r2: 'R² vaut {r} : la part de la variation du nombre de conteneurs qui disparaît quand vous remplacez la moyenne (tirets) par la droite.' } },
    why: 'La pente appartient à la grue, le bruit à la dispersion autour de la droite. Plus de bruit agrandit l’erreur standard, pas la pente elle-même.',
    tries: ['Appuyez une fois sur chaque nombre du tableau. Lequel mettriez-vous dans votre rapport au bureau ?', 'Portez le bruit de 40 à 150. Quels nombres changent, et lesquels restent à peu près les mêmes ?', 'Mettez la vraie pente à 0 et prenez quelques fois d’autres escales. Quelle grandeur la pente atteint-elle par hasard ?', 'Passez de 20 à 250 escales. Que devient l’erreur standard, et que devient R² ?'],
    find: 'De tous ces nombres, la pente avec son intervalle compte le plus : elle dit de combien y change avec x, en unités réelles. L’erreur standard vous dit avec quelle précision vous la connaissez, et t et p disent si vous pouvez la distinguer de zéro. R² dit à quel point les points suivent la droite : il dépend donc du bruit et à peine du nombre d’escales. L’ordonnée à l’origine n’a de sens que si x = 0 est possible, comme dans l’expérience suivante.'
  },
  '6.3': {
    tab: 'Étalonnage',
    title: 'Au-dessus du niveau étalonné, le silence',
    lead: 'Un capteur de niveau dans une citerne transforme la hauteur du liquide en un courant, à partir de 4 mA. Vous avez rempli la citerne à sept niveaux connus, deux fois chacun, et vous lisez maintenant un niveau inconnu sur la droite. La partie colorée est la plage de votre étalonnage. (Un capteur inventé.)',
    params: { c: 'Vrai niveau dans la citerne (m)', world: 'Ce que fait le capteur au-dessus de 12 m', sd: 'Erreur de mesure (mA)' },
    opts: { world: { flat: 'Il sature' } },
    reads: { a: 'Courant au niveau inconnu', true: 'Vrai niveau', in: 'Par rapport à l’étalonnage' },
    lab: { x: 'Niveau (m)', y: 'Courant (mA)', std: 'Étalonnage à {c} m : {a} mA', kstd: 'étalonnage', kest: 'votre niveau inconnu', ktrue: 'le niveau, en réalité', kcurve: 'ce que fait vraiment le capteur' },
    q: 'Le capteur donne plus de courant qu’à votre niveau étalonné le plus élevé. Que faites-vous ?',
    o: ['Prolonger la droite et lire le niveau', 'Mesurer le niveau autrement, par exemple par un sondage', 'Donner le niveau étalonné le plus élevé'],
    why: 'Votre étalonnage ne dit rien sur cette zone. Une seconde méthode ne dépend pas de la droite.',
    tries: ['Lisez quelques niveaux sous 12 m. De combien manquez-vous la vérité ?', 'Prenez maintenant un niveau de 25 m, pour les deux types de capteur. Les données vous disent-elles auquel des deux vous avez affaire ?', 'Quelle est ici l’ordonnée à l’origine ? Ce nombre est-il vide de sens, comme pour les conteneurs ?'],
    find: 'Dans la plage de l’étalonnage, la droite transforme sans peine un courant en niveau. Au-dessus, deux mondes différents vous donnent le même étalonnage et des réponses tout à fait différentes, et rien dans vos données ne vous dit dans lequel vous vivez. Mesurez donc autrement, ou étendez l’étalonnage. L’ordonnée à l’origine a bien un sens ici : 4 mA est le signal d’une citerne vide. Et comme un capteur en bon état ne donne jamais 0 mA, un fil rompu se trahit aussitôt.'
  },
  '6.5': {
    tab: 'Taille et puissance',
    title: 'De la chaloupe au vraquier, sur une seule droite',
    lead: 'La puissance dont 60 navires simulés ont besoin pour la même vitesse de 12 nœuds, de 10 à 100 000 tonnes de déplacement. Sur l’échelle brute, ils se serrent presque tous dans un coin.',
    acts: { again: 'Mesurer d’autres navires' },
    reads: { dbl: 'Déplacement doublé : puissance', neg: 'Puissance prédite pour un navire de 0 t' },
    lab: { x: 'Déplacement (t)', xl: 'Déplacement (t, échelle logarithmique)', y: 'Puissance à 12 nœuds (kW)', yl: 'Puissance à 12 nœuds (kW, échelle logarithmique)', pt: '{m} t : {r} kW', neg: 'sous zéro pour certains navires' },
    q: 'Un navire devient deux fois plus lourd et garde sa vitesse. Avec un exposant de 0,65, que devient la puissance nécessaire ?',
    o: ['Il double', 'Elle augmente d’environ 57%', 'Elle augmente de 65%'],
    why: 'Deux à la puissance 0,65 vaut environ 1,57. Les grands navires demandent plus de puissance, mais moins par tonne.',
    tries: ['Regardez les résidus à l’échelle brute. Quels deux problèmes de l’expérience précédente reconnaissez-vous ?', 'Passez aux axes log-log. Que devient la courbe, et que devient le cône ?', 'Mettez le vrai exposant à 1. Y aurait-il encore une raison de construire de grands navires ?'],
    find: 'Sur l’échelle brute, une droite est le mauvais modèle : la relation se courbe, et la dispersion croît avec la taille du navire. Après passage aux logarithmes sur les deux axes, les deux problèmes disparaissent d’un coup. La pente de la nouvelle droite est l’exposant. Les architectes navals utilisent depuis longtemps un exposant de deux tiers pour cette relation, dans la formule de l’Amirauté, car la surface mouillée d’une coque croît plus lentement que son volume. Un exposant inférieur à 1 signifie qu’une tonne voyage à moindre coût sur un grand navire que sur un petit. La loi de l’hélice, avec son exposant d’environ 3 pour la vitesse, se trouve de la même façon.'
  },
  '6.6': {
    title: 'Tenir le navire immobile',
    lead: 'Les vagues coûtent de la puissance, et la taille aussi. Malheureusement, dans vos données, les grands navires ont aussi traversé les vagues les plus hautes. Quel est l’effet des vagues elles-mêmes ?',
    params: { r: 'Corrélation entre vagues et déplacement', b: 'Vrai effet des vagues', z: 'Vrai effet du déplacement', inc: 'Déplacement dans le modèle', n: 'Nombre de voyages' },
    acts: { again: 'Prendre d’autres voyages' },
    reads: { true: 'Vrai effet des vagues', one: 'Estimation sans le déplacement', two: 'Estimation avec le déplacement', size: 'Effet estimé du déplacement' },
    lab: { x: 'Hauteur des vagues (standardisée)', y: 'Puissance (× 100 kW)', yadj: 'Puissance, à déplacement constant de 50 000 t', bx: 'Effet estimé des vagues', without: 'sans déplacement', with: 'avec déplacement', small: 'petits navires', large: 'grands navires' },
    q: 'Les grands navires ont rencontré des vagues plus hautes et demandent aussi plus de puissance. Vous laissez le déplacement hors du modèle. Que devient l’effet des vagues ?',
    why: 'Une partie de ce que fait le déplacement est attribuée aux vagues, parce que les deux vont de pair.',
    tries: ['Regardez les couleurs du graphique de gauche, puis mettez le déplacement dans le modèle. Que voyez-vous se passer ?', 'Mettez le vrai effet des vagues à 0. Qu’auriez-vous rapporté sans le déplacement ?', 'Mettez la corrélation à 0. Le modèle simple est-il faux maintenant ? Comparez les deux intervalles.', 'Portez la corrélation à 0,9. Quel prix paie l’intervalle du meilleur modèle ?'],
    find: 'Dans un modèle à plusieurs prédicteurs, un coefficient est l’effet de l’un d’eux pendant que les autres restent constants. Cela corrige un facteur de confusion (module 3), pourvu que vous l’ayez mesuré et mis dans le modèle. Même sans aucune corrélation, il est payant d’inclure le déplacement : il explique une partie du bruit, et l’intervalle se resserre. Quand les prédicteurs sont fortement corrélés, les données les distinguent à peine et les intervalles s’élargissent. Seule une expérience, où le hasard décide qui reçoit quoi, vous protège des facteurs de confusion auxquels vous n’avez pas pensé, et personne ne peut attribuer les vagues par tirage au sort.'
  },
  '6.7': {
    title: 'Du bateau de pêche au superpétrolier en une ligne de code',
    lead: 'Vous ajustez un modèle à des navires de 1 000 tonnes au plus. Puis vous demandez à R quelle puissance il faut à un superpétrolier de 400 000 tonnes pour 12 nœuds. R n’hésite pas un instant. (Les deux axes sont logarithmiques : une droite sur l’échelle brute apparaît donc comme une courbe. Les chiffres sont inventés.)',
    params: { top: 'Plus grand navire de vos données (t)', at: 'Déplacement pour lequel vous prédisez (t)', world: 'La vraie loi, au-dessus de 1 000 t' },
    acts: { again: 'Mesurer d’autres navires' },
    reads: { in: 'Ce déplacement est' },
    lab: { x: 'Déplacement (échelle logarithmique)', y: 'Puissance à 12 nœuds (kW, échelle logarithmique)', outside: '{k} fois votre plus grand navire' },
    q: 'Votre modèle a un R² de 0,95. Que vous dit-il de sa prédiction pour un superpétrolier ?',
    why: 'R² décrit l’ajustement dans vos données. Aucun navire de vos données n’approche d’un superpétrolier.',
    tries: ['Prédisez pour 500 t, puis pour 1 000 t, et ainsi de suite. Où la droite se trompe-t-elle ?', 'Prenez le meilleur modèle, la droite sur échelle logarithmique. Et si la vraie loi se courbe au-dessus de 1 000 t ? Vos données auraient-elles pu vous avertir ?', 'Ajustez votre modèle à des navires de 50 t au plus. Que vaut-il à 500 t ?']
  }
});
