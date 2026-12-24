'use strict';
merge(LANG.fr.exp, {
  '3.1': {
    find: 'Le coefficient va de −1 à +1. Le signe donne la direction, la grandeur dit à quel point les points suivent une droite. Il n’a pas d’unité : peu importe que vous mesuriez en mètres ou en milles marins. Il ne vous dit pas de combien y change quand x change : c’est la pente, le sujet du module 6. Et dans un petit échantillon, un seul point éloigné peut créer ou détruire une corrélation.'
  },
  '3.2': {
    title: 'Le moteur qui casse le coefficient',
    lead: 'Un moteur diesel consomme le moins de carburant par kilowattheure vers 75% de charge. S’il tourne plus lentement, il gaspille du carburant, et si vous le poussez vers la pleine charge, il en gaspille de nouveau. Choisissez la plage de charges dans laquelle vous mesurez. (Les chiffres sont inventés : la courbe de votre propre moteur figure dans son rapport d’essai.)',
    params: { lo: 'Charge la plus basse (%)', hi: 'Charge la plus élevée (%)' },
    lab: { x: 'Charge du moteur (% de la puissance max. continue)', y: 'Consommation spécifique de carburant (g/kWh)', pt: '{t}% de charge : {a} g/kWh' },
    q: 'Vous mesurez de 50 à 100% de charge et trouvez un creux bien net. Que vaudra r, à peu près ?',
    why: 'La baisse et la hausse s’annulent : aucune droite ne fait donc mieux qu’une droite plate. Le coefficient répond honnêtement à sa propre question : il n’y a pas de tendance linéaire.',
    tries: ['Trouvez une plage où r dépasse 0,9, et une autre où il est inférieur à −0,9.', 'Ramenez la charge la plus élevée à 85%. Que suit maintenant le signe de r ?', 'Revenez à 50 à 100% et comparez r avec ρ. Les rangs aident-ils ?', 'Passez à la courbe quadratique. Que devient R² ?'],
    find: 'Une corrélation proche de zéro signifie qu’il n’y a pas de lien linéaire. Elle ne signifie pas qu’il n’y a pas de lien. Le même moteur donne un r proche de +1, de 0 ou de −1, selon la plage de charges que vous étudiez. Les rangs ne réparent qu’une relation qui ne cesse de monter ou de descendre : ils n’aident donc pas pour un creux. Ce qui aide, c’est un modèle qui a la bonne forme. Et cette forme, vous ne la connaissez qu’après avoir regardé le graphique.'
  },
  '3.3': {
    lead: 'Quittons un instant le navire, pour l’exemple le plus connu de tous. Dans vingt régions, le nombre de cigognes va de pair avec le nombre de naissances à domicile. Quatre mondes différents peuvent produire ce graphique. Comment savoir dans lequel vous vivez ?',
    find: 'Quatre mondes, un seul graphique : le coefficient voit deux colonnes de nombres et jamais l’histoire derrière. De nouvelles données démasquent une coïncidence. Maintenir constante la troisième variable démasque un facteur de confusion, mais seulement celui auquel vous avez pensé et que vous avez mesuré. Une expérience fait plus : si vous attribuez les cigognes par tirage au sort, vous coupez toutes les flèches qui pointent vers elles, même celles que vous ne connaissez pas. À bord, la troisième variable est souvent quelque chose d’ordinaire, comme la taille du navire, son âge ou la météo. Laquelle relie le nombre d’inspections d’un navire à son nombre d’anomalies ?'
  },
  '3.4': {
    title: 'Les remorqueurs sont-ils dangereux ?',
    lead: 'Des navires accostent avec l’aide de remorqueurs, et le pilote note ensuite la marge de sécurité qui restait. Certaines manœuvres ont eu lieu par temps calme, d’autres par vent fort. Regardez d’abord toutes les manœuvres ensemble.',
    params: { gap: 'De combien la marge est plus petite par vent fort', dose: 'Puissance de remorquage en plus par vent fort (× 10 t)', slope: 'Vrai effet de 10 t de traction en plus' },
    opts: { view: { pool: 'Toutes les manœuvres ensemble' } },
    acts: { again: 'Noter d’autres manœuvres' },
    reads: { all: 'Corrélation, toutes les manœuvres', mild: 'Corrélation, temps calme', severe: 'Corrélation, vent fort' },
    lab: { x: 'Traction totale des remorqueurs (t)', y: 'Marge de sécurité (score)', mild: 'temps calme', severe: 'vent fort' },
    q: 'Par les deux temps, plus de puissance de remorquage va de pair avec une plus grande marge. La tendance sur toutes les manœuvres peut-elle descendre ?',
    why: 'Si les manœuvres par vent fort reçoivent le plus de puissance et finissent malgré tout avec une marge plus petite, leur nuage se trouve plus bas et plus à droite. Une droite à travers les deux nuages descend alors.',
    tries: ['Regardez toutes les manœuvres ensemble. Renverriez-vous les remorqueurs ? Séparez maintenant les groupes.', 'Ramenez la différence de puissance à 0. Que devient le paradoxe ?', 'Construisez l’image inverse : des remorqueurs qui aggravent les choses par les deux temps et semblent aider dans l’ensemble.'],
    find: 'C’est le paradoxe de Simpson : une tendance valable dans chaque groupe s’inverse quand on réunit les groupes. Ici, la météo est un facteur de confusion, car elle détermine à la fois le nombre de remorqueurs et la marge. Le calcul est correct dans les deux cas. La question est de savoir quelle comparaison est équitable, et seule la connaissance des manœuvres peut y répondre. Donc avant de regrouper : quels groupes pourraient se cacher dans ces données ?'
  }
});
