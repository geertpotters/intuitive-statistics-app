'use strict';
merge(LANG.fr.exp, {
  '13.1': {
    lead: 'Un navire navigue lentement ou vite, à assiette nulle ou sur cul, et vous notez le carburant qu’il consomme. Faites glisser les quatre moyennes et regardez le tableau. Quelle ligne lisez-vous en premier ? (Chiffres inventés.)',
    params: { n: 'Voyages par combinaison' },
    reads: { e0: 'Effet de l’assiette, lent', e1: 'Effet de l’assiette, rapide', avg: 'Effet moyen de l’assiette' },
    lab: { y: 'Carburant (t par jour)', n0: 'assiette nulle', n1: 'sur cul', w0: 'lent', w1: 'rapide', ix: 'Vitesse × assiette', w: 'Vitesse', n: 'Assiette', cap: 'ANOVA à deux facteurs des voyages du graphique (en gras : p sous 0,05)' },
    q: 'L’assiette sur cul coûte 4 t par jour à basse vitesse et économise 4 t par jour à grande vitesse. Que dit l’effet principal de l’assiette ?',
    why: 'L’effet principal est la moyenne de +4 et −4, soit 0. Le tableau est juste, et pourtant la conclusion « l’assiette ne compte pas » est absurde.'
  },
  '13.2': {
    lead: 'Quelques voyages ont été annulés : les quatre groupes n’ont donc plus la même taille. Et soudain, la valeur p dépend du facteur que vous tapez en premier.',
    params: { sizes: 'Voyages par combinaison', ew: 'Vrai effet de la vitesse', en: 'Vrai effet de l’assiette' },
    reads: { n: 'Voyages par combinaison', w: 'p pour la vitesse, sur tous les types', nu: 'p pour l’assiette, sur tous les types' },
    lab: { y: 'Carburant (t par jour)', n0: 'nulle', n1: 'cul', w0: 'lent', w1: 'rapide', w: 'p pour la vitesse', n: 'p pour l’assiette', t1: 'Type I, vitesse d’abord', t1r: 'Type I, assiette d’abord' },
    o: ['Quand les groupes ont la même taille', 'Quand il y a beaucoup de voyages', 'Jamais'],
    tries: ['Commencez avec 6 voyages partout, et comparez les quatre lignes du tableau.', 'Prenez 2, 9, 9, 2. La plupart des voyages rapides ont maintenant été faits à assiette nulle. De combien les valeurs p s’écartent-elles ?', 'Mettez l’effet de la vitesse à 0, gardez un effet de 5 pour l’assiette, et prenez les groupes les plus inégaux. Quel type accuse la vitesse sans raison ?', 'Ajoutez une interaction. Quels types changent le plus ?'],
    find: 'Dans un plan déséquilibré, les facteurs se chevauchent : si la plupart des voyages rapides ont été faits à assiette nulle, une partie de la variation appartient aux deux. Le type I donne cette partie au facteur que vous avez tapé en premier. Le type II teste chaque effet principal après l’autre, quel que soit l’ordre, et c’est un bon choix sans interaction forte. Le type III corrige pour tout, interaction comprise, et demande un codage spécial (expérience 13.4). Aucun n’est faux, mais ils répondent à des questions différentes. La fonction aov() standard de R utilise le type I, et les données du service quotidien sont rarement équilibrées : vérifiez donc d’abord la taille de vos groupes.'
  },
  '13.3': {
    lead: 'L’interaction est là. Vous voulez maintenant savoir à quelle vitesse l’assiette fait une différence. Trois assiettes, deux vitesses, et beaucoup de comparaisons possibles.',
    params: { e: 'Effet de l’assiette maximale, lent', ix: 'Effet supplémentaire de l’assiette maximale, rapide', n: 'Voyages par combinaison' },
    opts: { within: { water: 'Assiettes, à chaque vitesse', nutrient: 'Vitesses, pour chaque assiette' } },
    lab: { y: 'Carburant (t par jour)', nx: 'Assiette sur cul', w0: 'lent', w1: 'rapide', dx: 'Différence (t par jour), avec intervalle à 95%' },
    o: ['Un test t demande plus de voyages', 'Chaque test en plus est une chance en plus de fausse alerte', 'Un test t ne sait pas traiter la vitesse'],
    why: 'Trois assiettes donnent trois paires par vitesse, donc six tests. Ce sont les tests multiples du module 7, par la porte de derrière.',
    tries: ['Comparez les assiettes à chaque vitesse, avec et sans la correction. Que deviennent les intervalles ?', 'Comparez maintenant les vitesses pour chaque assiette. La correction fait-elle encore une différence ? Pourquoi (pas) ?', 'Mettez les deux effets à 0 et répétez l’expérience de nombreuses fois sans correction. À quelle fréquence quelque chose devient-il significatif ?'],
    find: 'Un effet simple est l’effet d’un facteur à un niveau donné de l’autre. Les moyennes marginales estimées (emmeans en R) les tirent du modèle entier : chaque comparaison utilise donc la variation de tous les voyages, et elles peuvent corriger pour le nombre de comparaisons. La correction agit par niveau : avec deux vitesses seulement, il y a une comparaison par assiette, et Tukey n’a alors rien à corriger. Choisissez la direction qui convient à votre question avant de regarder les résultats.'
  },
  '13.4': {
    lead: 'Un jeu de données, un modèle, une ligne du tableau : l’effet de la vitesse, type III. Changez maintenant le codage des facteurs, et regardez la valeur p. Aucun navire n’a bougé.',
    params: { base: 'Niveau de référence de l’assiette', n: 'Voyages par combinaison' },
    opts: { base: { poor: 'Assiette nulle', rich: 'Sur cul' } },
    reads: { p: 'p pour « l’effet de la vitesse »' },
    lab: { y: 'Carburant (t par jour)', n0: 'assiette nulle', n1: 'sur cul', w0: 'lent', w1: 'rapide', c1: 'Treatment, référence assiette nulle', c2: 'Treatment, référence sur cul', cap: 'Test de type III de la vitesse, mêmes données (en gras : p sous 0,05)', avg: 'vitesse, moyenne sur les deux assiettes', at0: 'vitesse, à assiette nulle seulement', at1: 'vitesse, sur cul seulement' },
    q: 'Vous changez le niveau de référence de l’assiette, d’assiette nulle à sur cul. Que devient le test de type III de la vitesse ?',
    why: 'Avec le codage treatment, « l’effet de la vitesse » signifie : l’effet au niveau de référence de l’assiette. Une autre référence est une autre question.',
    tries: ['Comparez les trois lignes du tableau. Laquelle rapporteriez-vous comme l’effet de la vitesse ?', 'Mettez l’interaction à 0. Quelle est maintenant la différence entre les trois codages ?', 'Regardez la ligne noire épaisse du graphique pendant que vous changez le codage.'],
    find: 'Avec le codage par défaut de R (contrastes de traitement) et une interaction dans le modèle, un test de type III de la vitesse ne regarde qu’une seule sorte d’assiette. La sortie ne le mentionne pas. Avec le codage à somme nulle, vous testez l’effet de la vitesse moyenné sur les assiettes, ce que la plupart des gens croient lire. C’est aussi la raison principale pour laquelle R et d’autres logiciels de statistique ne sont parfois pas d’accord sur les mêmes données. Fixez donc les contrastes avant de demander le type III, et indiquez dans votre rapport ce que vous avez utilisé.'
  }
});
