'use strict';
merge(LANG.fr.exp, {
  '10.1': {
    title: 'Le revêtement qui était un calendrier',
    lead: 'Vingt-quatre panneaux d’acier, dont douze avec un nouveau revêtement, passent dans l’enceinte à brouillard salin en deux séries. La seconde série donne d’autres valeurs que la première, comme souvent avec ces enceintes. Décidez quels panneaux vont dans quelle série, ou touchez un panneau pour le déplacer.',
    params: { eff: 'Vrai effet du nouveau revêtement' },
    acts: { again: 'Prendre d’autres panneaux' },
    lab: { at: 'Panneau {n} avec le nouveau revêtement, passer à l’autre série', ac: 'Panneau {n} avec l’ancien revêtement, passer à l’autre série', hint: 'Touchez un panneau pour le passer à l’autre série.', y: 'Progression de la rouille (mm)', c: 'ancien revêtement', t: 'nouveau revêtement' },
    q: 'Tous les panneaux au nouveau revêtement étaient dans la série 1 et tous les autres dans la série 2. Comment corriger après coup l’effet de la série ?',
    why: 'Le nouveau revêtement et la « série 1 » sont les mêmes panneaux. Toute différence peut venir de l’un ou de l’autre, et rien dans les données ne permet de les distinguer.',
    tries: ['Commencez avec les panneaux dans l’ordre d’arrivée, et comparez l’estimation à la vérité. Inversez ensuite la différence entre les séries.', 'Passez un seul panneau au nouveau revêtement dans l’autre série. Qu’est-ce qui devient possible ?', 'Choisissez la moitié de chaque groupe par série. L’ampleur de la différence entre les séries compte-t-elle encore ?', 'Laissez le sort décider quelques fois. La répartition est-elle toujours équilibrée ?'],
    find: 'Si la série et le revêtement coïncident, aucune analyse ne peut les séparer, et l’essai est perdu, si précises que soient vos mesures. Si les deux groupes figurent dans les deux séries, la différence entre les séries devient une nuisance que vous pouvez mettre dans le modèle. Un tirage au sort y suffit d’ordinaire, et des blocs (la moitié de chaque groupe dans chaque série) le garantissent. Les deux ne vous coûtent qu’un peu de réflexion avant de commencer. Le même piège attend à bord : un nouveau réglage à l’aller, et l’ancien au retour.'
  },
  '10.2': {
    title: 'Vingt-quatre flacons, combien de moteurs ?',
    lead: 'Vous avez de l’argent pour 24 analyses de la teneur en fer de l’huile de graissage. Prélevez-vous une fois sur 24 moteurs, ou 8 fois sur chacun de 3 moteurs ? Chaque nuage du graphique de gauche est un moteur.',
    params: { wells: 'Flacons par moteur', sa: 'Écart-type entre moteurs', sw: 'Écart-type entre flacons d’un même moteur' },
    reads: { a: 'Nombre de moteurs', claim: 'Erreur standard si vous comptez les flacons' },
    lab: { x: 'Moteur', y: 'Fer dans l’huile (ppm)', wx: 'Flacons par moteur', kclaim: 'ce que vous croyez si chaque flacon compte' },
    q: 'Vous payez toujours 24 analyses. Quel plan donne la moyenne la plus précise pour ce type de moteur ?',
    o: ['1 moteur, 24 flacons', '3 moteurs, 8 flacons chacun', '24 moteurs, 1 flacon chacun'],
    why: 'Les moteurs diffèrent entre eux, et seul un plus grand nombre de moteurs peut compenser cela. Plus de flacons par moteur ne compensent que le bruit du prélèvement et du laboratoire.',
    tries: ['Passez de 1 à 24 flacons par moteur, et suivez les deux lignes du graphique de droite.', 'Mettez la variation entre moteurs à 0. Les deux types de répétitions diffèrent-ils encore ?', 'Rendez les flacons très bruités (4) et les moteurs presque égaux (0,5). Quand des flacons supplémentaires sont-ils payants ?'],
    find: 'Les flacons sont des répétitions techniques : ils vous en disent plus sur le même moteur. Les moteurs sont les vraies répétitions, et votre conclusion porte sur des moteurs. Si vous comptez les flacons, vous obtenez une petite erreur standard que vous n’avez pas méritée. Des flacons supplémentaires sont utiles quand le prélèvement lui-même est bruité, mais faites-en la moyenne par moteur avant toute autre chose. (En pratique, atteindre un moteur de plus coûte plus cher que remplir un flacon de plus : le meilleur plan est donc souvent un compromis.)'
  },
  '10.3': {
    lead: 'Dans le simulateur de passerelle, vous comparez un nouvel écran avec l’ancien. Vous pouvez tester huit officiers par jour : 24 officiers demandent donc trois jours. Et aucun jour ne ressemble à l’autre : un autre instructeur, un autre scénario. Comment garder les jours hors de votre résultat ?',
    params: { eff: 'Vrai effet du nouvel écran' },
    reads: { n: 'Officiers avec le nouvel écran, par jour' },
    lab: { y: 'Score à l’exercice', yadj: 'Score, corrigé pour le jour', c: 'ancien écran', t: 'nouvel écran', bx: 'Effet du nouvel écran, avec intervalle à 95%' },
    q: 'Chaque jour, quatre officiers utilisent le nouvel écran et quatre l’ancien. Vous oubliez de mettre le jour dans le modèle. Que se passe-t-il ?',
    tries: ['Avec quatre de chaque par jour, activez et désactivez le jour dans le modèle. Que devient l’estimation, et que devient l’intervalle ?', 'Répartissez maintenant tous les officiers par tirage au sort. Comment le nouvel écran se répartit-il sur les jours ?', 'Mettez la différence entre les jours à 0. Est-ce nuisible d’avoir le jour dans le modèle ?'],
    find: 'Un bloc est un groupe d’unités qui se ressemblent : un jour, un navire, un quart. Si chaque traitement figure dans chaque bloc, vous comparez ce qui est comparable, et le modèle peut retirer du bruit la différence entre les blocs. Vous trouvez alors des effets qui se noieraient sinon. La règle d’or : faites des blocs avec ce que vous connaissez, et laissez le reste au tirage au sort.'
  },
  '10.4': {
    lead: 'Un nouveau revêtement antisalissure réduit le surplus de carburant que coûte une coque encrassée, sur des navires qui naviguent presque tout le temps. Fait-il la même chose sur des navires souvent immobiles au mouillage ? Vous testez les quatre combinaisons d’usage et de revêtement. (Chiffres inventés.)',
    params: { ge: 'Effet de l’immobilité', dr: 'Effet du nouveau revêtement sur les navires actifs', ix: 'Interaction : effet supplémentaire du revêtement sur les navires immobiles', n: 'Navires par combinaison' },
    reads: { e0: 'Effet du revêtement, navires actifs', e1: 'Effet du revêtement, navires immobiles', avg: 'Effet moyen du revêtement' },
    lab: { y: 'Surplus de carburant dû aux salissures (%)', b0: 'ancien revêtement', b1: 'nouveau revêtement', a0: 'navires actifs', a1: 'navires immobiles' },
    o: ['Le revêtement n’a pas d’effet', 'Le revêtement a le même effet sur les deux types de navires', 'Les deux types de navires ne diffèrent pas'],
    why: 'Des lignes parallèles montent ou descendent d’autant. L’effet du revêtement ne dépend pas de l’usage du navire : il n’y a donc pas d’interaction.',
    tries: ['Mettez l’interaction à 0. Que font les lignes, et que fait sa valeur p ?', 'Mettez l’effet du revêtement à −3 et l’interaction à 5. Que devient l’effet moyen du revêtement, et à quel armateur ce nombre servirait-il ?', 'Réduisez le nombre de navires à 3. Pouvez-vous encore vous fier à l’image ?'],
    find: 'Des lignes qui ne sont pas parallèles montrent une interaction : l’effet d’un facteur dépend de l’autre. L’effet moyen est alors un mauvais résumé, comme dans la situation de départ, où le revêtement économise du carburant sur les navires actifs et ne fait rien sur les navires immobiles. (Beaucoup de revêtements ont besoin du courant de l’eau pour rester propres.) Rapportez donc d’abord l’interaction. Vous ne la voyez que parce que vous avez testé toutes les combinaisons. Si vous aviez testé le revêtement sur les seuls navires actifs, vous seriez passé à côté de l’histoire. Le module 13 va plus loin sur ce point.'
  }
});
