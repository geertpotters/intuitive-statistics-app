'use strict';
merge(LANG.fr.exp, {
  '12.1': {
    lead: 'Vous simulez les heures à quai de 24 escales dans deux terminaux, et vous testez la différence. Puis un collègue lance votre script. Obtiendra-t-il la même valeur p ? Appuyez deux fois sur le bouton.',
    lab: { first: 'Les trois premiers temps' }
  },
  '12.2': {
    tab: 'Numéros de repère',
    title: 'Le séparateur devenu une date',
    lead: 'Vous tapez les repères de machines et de pièces dans un tableur, et le programme veut rendre service. Regardez ce qui reste dans les cellules.',
    params: { new: 'Repères' },
    opts: { new: { old: 'Anciens repères', new: 'Nouveaux repères' } },
    acts: { clear: 'Supprimer mes propres repères' },
    reads: { bad: 'Repères abîmés' },
    lab: { own: 'Essayez un repère à vous, et appuyez sur Entrée :' },
    q: 'SEP2, le repère du séparateur 2, est devenu 2-Sep. Vous passez maintenant la colonne au format texte. Que voyez-vous ?',
    o: ['SEP2', '2-Sep', 'Un nombre comme 46267'],
    tries: ['Passez au format texte après coup. Pouvez-vous encore retrouver de quelle machine il s’agissait ?', 'Tapez quelques codes de votre propre navire : numéros de pièces, repères, numéros de voyage avec un zéro devant.', 'Passez aux nouveaux repères. Qui a dû changer de comportement, le programme ou l’équipage ?'],
    find: 'Avec ses réglages habituels, un tableur remplace ce que vous avez tapé par ce qu’il croit que vous vouliez dire, et il ne vous le signale pas. Personne ne peut ensuite rétablir l’original. Les victimes les plus connues sont les biologistes : une part considérable des listes de gènes publiées avec des articles contenait de telles erreurs, et en 2020 plusieurs gènes humains ont même changé de nom pour cette raison. Un numéro de pièce qui perd ses zéros n’est pas mieux loti. (Les versions récentes de certains programmes permettent de désactiver cela.) Réglez le format avant de saisir quoi que ce soit, ou mieux : laissez un script lire le fichier d’origine, de sorte que chaque modification soit écrite et puisse être vérifiée.'
  },
  '12.3': {
    lead: 'Quatre puisards, deux à l’avant et deux à l’arrière, sondés trois jours différents. La personne qui a tapé ce tableau le comprend parfaitement. R, non. Faites les quatre réparations, dans l’ordre que vous voulez.',
    lab: { dead: 'bouché ?', height: 'Eau dans le puisard (cm)', chalk: 'avant', sand: 'arrière', fix: { fill: 'Remplir les cellules vides : chaque ligne indique avant ou arrière' } },
    q: 'Les sondages sont dans trois colonnes : jour 7, jour 14 et jour 21. Quel est le problème ?',
    tries: ['Effectuez les réparations une à une. Laquelle change la forme du tableau ?', 'Un sondage a été noté en millimètres. L’auriez-vous remarqué dans un registre de 4 000 lignes ?', 'Quelle information perdez-vous quand « bouché ? » devient NA, et où la noteriez-vous ? (Quelqu’un doit déboucher ce tuyau de sonde.)']
  }
});
