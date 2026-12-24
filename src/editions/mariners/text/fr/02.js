'use strict';
merge(LANG.fr.exp, {
  '2.1': {
    lead: 'Chaque point est la consommation d’une journée, telle qu’elle figure dans un rapport de midi, placée sur une règle. Déplacez une journée (ou sélectionnez-la et utilisez les flèches) et observez ce que font la moyenne et la médiane.',
    params: { sp: 'Navire', n: 'Nombre de rapports de midi' },
    opts: { sp: { sym: 'Un navire de ligne, même vitesse chaque jour', tail: 'Un navire de tramping, parfois pressé' } },
    acts: { twig: 'Faire ou corriger une faute de frappe', again: 'Prendre d’autres rapports de midi' },
    lab: { x: 'Consommation de carburant (t par jour)', leaf: 'Une journée à {v} t' },
    q: 'Quelqu’un tape 320 au lieu de 32 dans un rapport de midi. Quelle mesure du centre bouge le plus ?',
    why: 'La moyenne est le point d’équilibre de la règle : un poids loin du centre tire donc fort. La médiane demande seulement quelle journée se trouve au milieu de la file.',
    tries: ['Déplacez la journée la plus gourmande encore plus à droite. Quand la médiane s’en aperçoit-elle ?', 'Comparez les deux navires avec 41 rapports de midi. Pour lequel la moyenne et la médiane se séparent-elles ?', 'Faites la faute de frappe et comparez les quatre nombres avant et après. Lesquels ne bougent presque pas ?'],
    find: 'La moyenne utilise la grandeur de chaque valeur, la médiane seulement leur ordre. La médiane (comme l’écart interquartile) est donc robuste, et la moyenne (comme l’écart-type) sensible aux valeurs extrêmes. L’écart entre moyenne et médiane est utile en soi : une moyenne bien au-dessus de la médiane signale une queue à droite, une moyenne bien en dessous une queue à gauche. Pour une variable asymétrique, comme un retard ou une durée de réparation, donnez la médiane avec l’écart interquartile.'
  },
  '2.2': {
    title: 'Des tonnes au carré',
    lead: 'À quelle distance de leur moyenne se trouvent ces journées ? Chaque distance est dessinée comme un vrai carré. Déplacez une journée et voyez quels carrés grandissent.',
    params: { n: 'Nombre de rapports de midi' },
    acts: { again: 'Prendre d’autres rapports de midi' },
    reads: { dev: 'Écarts à la moyenne (t)' },
    lab: { x: 'Consommation de carburant (t par jour)', mean: 'moyenne {m} t', leaf: 'Une journée à {v} t', sq: 'écart au carré d’une journée' },
    q: 'Une journée est deux fois plus loin de la moyenne qu’une autre. Combien ajoute-t-elle de plus à la variance ?',
    tries: ['Essayez d’obtenir une somme des écarts différente de zéro.', 'Rapprochez toutes les journées, puis éloignez-en une. Quelle part de la surface totale appartient à cette seule journée ?', 'Quelle est l’unité de la variance ? Quelqu’un a-t-il jamais souté une telle unité ?'],
    find: 'Les écarts au-dessus et en dessous de la moyenne s’annulent toujours, car la moyenne est le point d’équilibre. Les carrés ne s’annulent pas, et ils font peser lourd les journées éloignées. La variance est le carré moyen (avec n − 1 au dénominateur, voir l’expérience suivante), en tonnes carrées. Sa racine vous ramène aux tonnes : l’écart-type, à peu près la distance typique entre une journée et la moyenne.'
  },
  '2.3': {
    title: 'La journée manquante',
    lead: 'La vraie variance de la consommation journalière de ce navire est de 16 t². Prenez beaucoup de petits échantillons de rapports de midi, calculez la variance de chacun de deux façons, et voyez où aboutissent les moyennes.',
    params: { n: 'Rapports de midi par échantillon, n' },
    lab: { y: 'Estimation moyenne de la variance (t²)' },
    why: 'Vous mesurez les distances à la moyenne de l’échantillon lui-même, et aucun autre point n’est plus proche de ces journées. Les distances à la vraie moyenne seraient un peu plus grandes.',
    tries: ['Prenez 1000 échantillons de 2 journées, puis de 30. Où la correction compte-t-elle ?', 'Comparez le manque pour n = 5 avec la valeur affichée. Devinez-vous la règle ?'],
    find: 'Diviser par n donne une variance trop petite, d’une fraction 1/n en moyenne. La raison est que la moyenne de l’échantillon est ajustée à l’échantillon. Diviser par n − 1 répare exactement cela. Avec 2 rapports de midi, la correction double le résultat, avec 50 vous la remarquerez à peine. R divise toujours par n − 1.'
  },
  '2.4': {
    lead: 'Trois mesures de dispersion pour le même navire : l’étendue, l’écart-type et l’écart interquartile. Vous rassemblez de plus en plus de rapports de midi, alors que le navire et son service ne changent pas.',
    params: { n: 'Nombre de rapports de midi', out: 'Fautes de frappe de 320 t' },
    acts: { again: 'Prendre d’autres rapports de midi' },
    lab: { x: 'Nombre de rapports de midi (échelle logarithmique)', y: 'Dispersion (t)' },
    q: 'Vous lisez 1000 rapports de midi au lieu de 10, du même navire. Que devient l’étendue ?',
    why: 'L’étendue repose sur les deux journées les plus extrêmes. Plus vous rassemblez de journées, plus vous avez de chances de rencontrer une tempête ou un calme exceptionnels.',
    tries: ['Répétez le tirage plusieurs fois. Laquelle des trois lignes est la plus calme dès que vous avez 100 journées ?', 'Ajoutez une faute de frappe à 50 rapports de midi, puis à 1000. Quelle mesure en souffre le plus, et laquelle l’ignore ?', 'Avec 10 rapports de midi, combien de fautes de frappe faut-il pour que l’écart interquartile cède ?'],
    find: 'L’étendue ne dépend que de deux valeurs, et elle grimpe avec la taille de l’échantillon alors que le navire reste le même. L’écart-type se stabilise, mais quelques valeurs extrêmes le gonflent. L’écart interquartile décrit la moitié centrale des données et remarque à peine les extrêmes, tant qu’ils ne forment pas environ un quart de l’échantillon.'
  },
  '2.5': {
    find: 'Une boîte à moustaches est excellente pour comparer des groupes, mais elle montre cinq nombres et aucune forme. Avec deux pics, sa médiane peut même marquer un endroit sans données. L’histogramme et le diagramme en violon montrent bien les pics. Le nombre de classes compte : trop peu cachent la structure, trop en créent à partir du hasard. Essayez-en donc plusieurs. Deux pics signifient souvent que votre échantillon contient deux populations, comme des journées en mer et des journées au mouillage.'
  },
  '2.7': {
    title: 'Quelques très grands déversements',
    lead: 'La taille de 500 déversements de pétrole simulés dans une même région. La plupart sont petits, comme un flexible qui a fui pendant le soutage, et quelques-uns sont énormes. Qu’est-ce qu’un déversement typique ici ?',
    opts: { scale: { raw: 'Volume brut' } },
    acts: { again: 'Tirer d’autres déversements' },
    reads: { below: 'Déversements sous la moyenne', top: 'Part de tout le pétrole qui vient des 25 plus grands déversements' },
    lab: { x: 'Volume du déversement (litres)', xlog: 'log10 du volume' },
    q: 'Sur l’échelle brute, combien de déversements se trouvent sous la moyenne ?',
    why: 'Une poignée de très grands déversements tire la moyenne vers le haut, loin des cas ordinaires. La moitié des déversements se trouve sous la médiane, par définition, mais bien plus de la moitié se trouve sous la moyenne.',
    tries: ['Passez à l’échelle logarithmique. Que devient la distance entre moyenne et médiane ?', 'Raccourcissez la queue à 0,1. Avez-vous encore besoin d’un logarithme ?', 'Allongez la queue autant que possible. Quelle part de tout le pétrole vient de 25 déversements ?'],
    find: 'La taille des déversements, des accidents et des sinistres a d’ordinaire une longue queue à droite, et la moyenne brute ne décrit alors presque aucun cas réel. Le logarithme ramène la queue. La distribution devient à peu près symétrique et la moyenne retombe sur le déversement typique. Cela ne rend pas les grands déversements négligeables : l’essentiel du pétrole vient d’eux. L’échelle se choisit selon la forme des données, et la question décide du nombre que vous donnez.'
  }
});
