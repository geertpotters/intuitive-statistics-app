'use strict';
merge(LANG.fr.exp, {
  '11.1': {
    find: 'La première composante principale est la direction dans laquelle les données s’étalent le plus. La deuxième lui est perpendiculaire et prend ce qui reste. Tourner les axes ne fait rien perdre, puisque la variance totale reste la même. Vous ne perdez quelque chose qu’en abandonnant les composantes qui contribuent peu, et c’est une bonne affaire quand les mesures sont corrélées, comme le sont d’ordinaire les températures des cylindres d’un même moteur. Cela marche de la même façon avec 4 ou 500 dimensions, sauf que nous ne pouvons plus le dessiner.'
  },
  '11.2': {
    title: 'Personne ne lui a parlé des types de navires',
    lead: 'Quatre mesures sur chacun de 150 navires, ou 500 canaux de capteurs de 40 moteurs. L’ACP les comprime en une seule image plate, sans savoir quel navire ou quel moteur est lequel. (Les deux jeux de données sont inventés.)',
    params: { sh: 'Capteurs : décalage des moteurs défectueux', k: 'Capteurs : combien diffèrent' },
    opts: { data: { iris: 'Navires', genes: 'Capteurs' } },
    acts: { again: 'Simuler d’autres capteurs' },
    reads: { top: 'Dix premiers capteurs de PC1 qui diffèrent vraiment' },
    lab: { pic: 'Scores des navires ou des moteurs', gene: 'Capteur', t: 'défectueux', kg: 'capteur qui diffère vraiment', vars: ['Largeur', 'Tirant d’eau', 'Longueur', 'Vitesse'], kinds: ['vraquier', 'pétrolier', 'porte-conteneurs'] },
    q: 'Dans les données des capteurs, PC1 et PC2 ne montrent qu’environ 15% de la variation. L’image est-elle inutile ?',
    why: 'La plus grande partie de la variation est un bruit propre à chaque capteur. Ce que beaucoup de capteurs partagent se retrouve dans la première composante.',
    tries: ['Regardez les navires sans les groupes. Combien de groupes verriez-vous ? Affichez-les ensuite.', 'Prenez les capteurs et réduisez le décalage pas à pas. Quand les groupes se fondent-ils ?', 'Quels capteurs pèsent le plus dans PC1 ? Et si seuls 5 capteurs diffèrent ?', 'Comparez les diagrammes en barres des deux jeux de données. Où est le coude ?'],
    find: 'Les scores sont les positions de vos navires dans la nouvelle image : des navires proches se ressemblent. Les poids vous disent de quelles mesures une composante est faite. Le diagramme en barres (l’éboulis) montre la contribution de chaque composante. L’ACP a mis les porte-conteneurs à part sans qu’on le lui demande, ce qui en fait une belle façon d’explorer vos données. Vraquiers et pétroliers se chevauchent, car leurs coques se ressemblent. Mais l’ACP n’est pas un test, et un écart que vous voyez est une hypothèse pour la prochaine étude.'
  },
  '11.3': {
    lead: 'Les mêmes 150 navires, mais vous pouvez choisir l’unité d’une mesure : la longueur. Aucun navire ne s’allonge d’un centimètre.',
    params: { unit: 'Unité de la longueur (largeur et tirant d’eau restent en m)' },
    opts: { unit: { km: 'km', ft: 'pieds' } },
    reads: { w: 'Part de PC1 due à la longueur' },
    lab: { pic: 'Scores des navires' },
    q: 'Vous exprimez la longueur en centimètres au lieu de kilomètres, sans réduire les variables. Que devient PC1 ?',
    o: ['La même qu’avant', 'Presque uniquement la longueur', 'Presque uniquement les trois autres'],
    why: 'Les nombres deviennent 100 000 fois plus grands, et leur écart-type aussi. L’ACP cherche la variance, et c’est là qu’elle la trouve.',
    tries: ['Parcourez les quatre unités sans réduire les variables. Dans quelle unité la longueur disparaît-elle ?', 'En centimètres, PC1 montre 100% de la variation. Est-ce une bonne nouvelle ?', 'Activez maintenant la mise à l’échelle et parcourez à nouveau les unités.']
  },
  '11.4': {
    tab: 'Enregistreur ou défaut',
    lead: 'Quarante moteurs, sains et défectueux, ont été enregistrés avec deux types d’enregistreurs de données. L’image montre deux groupes bien nets. Mais des groupes de quoi ?',
    params: { bat: 'Décalage entre les enregistreurs (61 capteurs)', bio: 'Décalage entre sain et défectueux (50 capteurs)' },
    opts: { col: { group: 'État', batch: 'Enregistreur' }, lay: { cross: 'Les deux états sur les deux enregistreurs', same: 'Chaque état sur son propre enregistreur' } },
    acts: { again: 'Prendre d’autres moteurs' },
    reads: { g1: 'PC1 / PC2 expliquées par l’état (R²)', b1: 'PC1 / PC2 expliquées par l’enregistreur (R²)' },
    lab: { pic: 'Scores des moteurs', t: 'défectueux', r1: 'enregistreur 1', r2: 'enregistreur 2', batch: 'l’enregistreur', bio: 'l’état' },
    q: 'Les moteurs forment deux groupes nets le long de PC1. Que faites-vous d’abord ?',
    o: ['Donner l’alerte', 'Colorer les points par enregistreur, navire et date', 'Tester tous les capteurs'],
    why: 'PC1 montre la plus grande source de variation, quelle qu’elle soit. Avant de parler de défaut, écartez l’appareillage.',
    tries: ['Regardez l’image colorée par état. Colorez-la ensuite par enregistreur.', 'Où l’état apparaît-il dans l’image ?', 'Supprimez le décalage entre les enregistreurs. Que suit PC1 maintenant ?', 'Donnez à chaque état son propre enregistreur. Une couleur peut-elle encore vous aider ?'],
    find: 'L’ACP trouve le signal le plus fort et ne sait pas d’où il vient. Ici, c’est l’enregistreur, et l’état du moteur n’arrive qu’en second. Colorer l’image par tout ce que vous savez des moteurs est une vérification bon marché, et l’un des meilleurs usages de l’ACP. Si les deux états ont été enregistrés avec les deux enregistreurs, vous pouvez encore corriger l’effet de l’enregistreur. Si chaque état avait son propre enregistreur, les deux ne font qu’un, et aucune image ni aucun modèle ne peut les séparer (expérience 10.1).'
  }
});
