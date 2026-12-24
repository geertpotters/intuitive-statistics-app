'use strict';
merge(LANG.fr.exp, {
  '18.1': {
    title: 'Moitié moins d’effet, quatre fois plus de navires',
    params: { d: 'Économie que vous voulez détecter (t par jour)', sd: 'Écart-type entre navires (t)', n: 'Navires par groupe que vous pouvez obtenir' },
    reads: { pw: 'Puissance avec votre nombre de navires', need: 'Navires par groupe pour 80%', half: 'Idem, pour la moitié de l’économie', dbl: 'Idem, pour le double de l’économie', env: 'Sur une enveloppe : 16 × SD² / économie²', eff: 'Plus petite économie que votre nombre peut détecter' },
    lab: { x: 'Navires par groupe', d: 'économie de {d} t' },
    q: 'Il vous faut 37 navires par groupe pour détecter une économie de 2 t par jour. Combien pour détecter 1 t ?',
    why: 'Le rapport entre le bruit et l’effet est au carré. Moitié moins d’effet demande quatre fois plus de navires.',
    tries: ['Divisez l’économie par deux, et comparez le nombre de navires. Divisez ensuite plutôt l’écart-type par deux.', 'Que vaut le calcul sur l’enveloppe ? Quand est-il en défaut ?', 'Vous pouvez obtenir 10 navires par groupe. Quelle économie pouvez-vous détecter ? Vaudrait-elle la peine d’être connue ?', 'Suivez une courbe. Combien de navires faut-il pour passer de 50% à 80%, et de 80% à 95% ?'],
    find: 'Pour une économie de 2 t par jour et un écart-type de 3 t, il faut 37 navires par groupe, pour 1 t il en faut 143, et pour 4 t seulement 10. Réduisez le bruit de moitié, et il vous faut un quart des navires. Souvent, vous savez mieux combien de navires vous pouvez obtenir que quelle est la taille de l’effet. Retournez alors la question : dix navires par groupe manqueront sans doute tout ce qui est plus petit que 4 t. Si 2 t comptent pour vous, ce n’est pas l’essai à faire, et vous le savez maintenant, avant que les navires n’entrent en cale sèche.'
  },
  '18.2': {
    lead: 'Vous ne connaissez pas l’écart-type : vous faites donc un essai pilote avec quelques navires, et vous planifiez votre essai avec le résultat. La vraie valeur est de 3 t par jour, mais les compagnies de cette expérience l’ignorent.',
    params: { n0: 'Navires dans l’essai pilote', d: 'Économie que vous voulez détecter (t par jour)' },
    reads: { nr: 'Navires par groupe qu’il faudrait alors' },
    lab: { x: 'Nombre prévu de navires par groupe', y: 'Compagnies' },
    q: 'Un essai pilote avec 5 navires donne un écart-type de 3 t. Combien de navires par groupe pourrait-il vous falloir, si vous tenez compte de l’incertitude de ce 3 ?',
    why: 'Un écart-type tiré de cinq navires est lui-même une estimation très vague : tout, de 1,8 à 8,6 t, est compatible avec lui.',
    tries: ['Faites quelques pilotes un à un, et regardez le plan monter et descendre.', 'Faites 500 essais pilotes avec 5 navires. Combien de compagnies prévoient un essai trop petit ?', 'Quelle taille doit avoir le pilote pour que les plans s’approchent de la vérité ?', 'Que feriez-vous au lieu d’un plus grand pilote ?'],
    find: 'Après un essai pilote de cinq navires, les tailles prévues vont d’une poignée à plus de cent navires, et plus de la moitié des compagnies en prévoient trop peu. Il faut un essai pilote à peu près aussi grand que le vrai avant de pouvoir se fier à son écart-type. Utilisez donc un essai pilote pour voir si votre procédure marche à bord. Pour l’écart-type, combinez des essais antérieurs et les rapports de midi que vous avez déjà, et montrez toujours ce que devient la taille de l’échantillon si votre estimation se trompe d’un quart.'
  },
  '18.3': {
    lead: 'Une question, une économie, un niveau de bruit, et sept plans. Combien coûte chacun d’eux pour une puissance de 80% ?',
    params: { d: 'Économie à détecter (t par jour)', sd: 'Écart-type entre observations (t)', sh: 'Part de la variance entre routes (%)', icc: 'Part de la variance entre navires (%)', m: 'Voyages par navire' },
    reads: { two: 'Deux groupes : navires par groupe', block: 'Routes, avec deux navires chacune', nested: 'Plusieurs voyages : navires par groupe', worth: 'Ce que valent ensemble les voyages d’un navire' },
    lab: { x: 'Observations dans tout l’essai', paired: 'Paires : deux navires jumeaux qui naviguent ensemble', block: 'Blocs : les deux revêtements sur chaque route', multi: 'Deux nouveaux revêtements contre l’ancien', nested: 'Plusieurs voyages d’un même navire' },
    q: 'Deux groupes indépendants demandent 74 navires. Vous utilisez des paires de navires jumeaux qui se ressemblent (corrélation 0,7). Combien de navires vous faut-il maintenant ?',
    why: 'Ce que les deux navires jumeaux ont en commun disparaît de la comparaison. Il ne reste que la variation au sein d’une paire.',
    tries: ['Baissez la corrélation au sein des paires. À partir de quelle valeur les paires n’économisent-elles plus rien ?', 'Portez le nombre de voyages par navire de 5 à 100. Combien de navires cela économise-t-il ?', 'Mettez la part de la variance entre navires à 0, puis à 100%. Quand un voyage vaut-il autant qu’un navire ?', 'Comparez les effets principaux avec l’interaction. Combien de fois plus de navires l’interaction demande-t-elle ?'],
    find: 'La même question coûte 74 navires en deux groupes, 44 en blocs et 26 en paires, parce que les paires et les blocs retirent une variation que vous pouvez reconnaître d’avance. Un plan factoriel répond à deux questions pour le prix d’une, mais une interaction de la même taille demande environ quatre fois plus de navires. Plus de voyages du même navire aident un peu au début, et bientôt presque plus : cent d’entre eux valent moins que quatre navires indépendants quand un quart de la variance se trouve entre les navires. Donc, avant de demander plus de navires, cherchez un meilleur plan.'
  },
  '18.4': {
    tab: 'Navires ou rapports',
    title: 'Plus de rapports de midi ne font pas plus de navires',
    lead: 'Un nouveau revêtement réduit la consommation. Mettre un navire en cale sèche coûte cher et les rapports de midi sont presque gratuits : alors pourquoi ne pas suivre quelques navires très longtemps ?',
    params: { f: 'Navires par groupe', k: 'Rapports de midi par navire', d: 'Effet du revêtement (kg par mille marin)', sf: 'SD entre navires', sr: 'SD entre rapports d’un même navire' },
    acts: { sim: 'Réaliser 200 essais' },
    reads: { tot: 'Rapports au total', top: 'Puissance avec une infinité de rapports par navire', more: 'Puissance avec un navire de plus par groupe' },
    lab: { x: 'Rapports de midi par navire', you: '{f} navires par groupe (les vôtres)', others: 'autres nombres de navires', sim: 'essais simulés' },
    q: 'Trois navires par groupe, dix rapports de midi chacun. Vous passez à quarante rapports par navire. Que devient la puissance ?',
    why: 'Plus de rapports vous en disent plus sur ces six navires. Ils ne vous disent rien sur l’ampleur des différences entre navires.',
    tries: ['Augmentez le nombre de rapports pour trois navires. Où la courbe s’arrête-t-elle ?', 'Ajoutez maintenant plutôt des navires. Combien vous en faut-il pour 80% ?', 'Réalisez 200 essais, et comparez le résultat avec la courbe. Recommencez ensuite. De combien oscille-t-il ?', 'Mettez la SD entre navires à 0. Les rapports aident-ils maintenant ? Quand serait-ce réaliste ?'],
    find: 'Trois navires par groupe ont une puissance d’environ 24%, que vous preniez dix rapports ou quarante. Chaque ligne devient vite plate, et seuls plus de navires vous font passer à la ligne suivante : dix par groupe vous amènent à environ 80%. Vous pouvez trouver le même nombre par simulation : laissez l’ordinateur faire l’essai quelques centaines de fois, et comptez combien de fois il trouve l’effet. Cela marche pour n’importe quel plan, même sans formule. Et si vous ne savez pas écrire comment simuler votre essai, vous n’êtes pas prêt à le faire.'
  },
  '18.5': {
    lead: 'Cinq mille compagnies testent le même revêtement. La vraie économie est la même pour toutes, mais les essais sont petits. Comme un fournisseur qui n’imprime que les bonnes nouvelles, nous regardons les essais significatifs.',
    params: { n: 'Navires par groupe', d: 'Vraie économie (t par jour)' },
    acts: { again: 'Laisser 5 000 autres compagnies le faire' },
    reads: { pw: 'Essais significatifs', all: 'Estimation moyenne, tous les essais', sig: 'Estimation moyenne, essais significatifs', plan: 'Navires par groupe dans un nouvel essai planifié là-dessus' },
    lab: { x: 'Économie estimée (t par jour)', y: 'Essais' },
    q: 'La vraie économie est de 2 t par jour, et chaque compagnie utilise 10 navires par groupe. Que trouvent en moyenne les essais significatifs ?',
    o: ['Environ 2 t', 'Moins de 2 t', 'Environ 3,5 t'],
    why: 'Avec si peu de navires, une économie de 2 t ne suffit pas à devenir significative. Seules les compagnies qui ont de la chance passent le filtre.',
    tries: ['Comparez la moyenne de tous les essais avec celle des essais significatifs.', 'Portez le nombre de navires à 37, puis à 100. Que devient l’exagération ?', 'Avec 4 navires par groupe : certaines compagnies trouvent-elles un effet significatif dans le mauvais sens ?', 'Vous planifiez un nouvel essai sur l’estimation significative d’un petit essai. Quelle est votre vraie chance de succès ?'],
    find: 'Tous les essais ensemble ont raison en moyenne. Mais avec 10 navires par groupe, les essais significatifs annoncent environ 3,5 t là où la vérité est 2 t, et presque aucun ne donne la bonne taille. C’est la malédiction du vainqueur : à faible puissance, être significatif et être exact ne vont guère ensemble. Planifiez un nouvel essai sur une telle estimation, et vous prenez 13 navires par groupe, avec une vraie puissance d’environ 37%. Alors le revêtement « déçoit en service », bien que personne n’ait triché. Avec assez de puissance, la malédiction disparaît.'
  },
  '18.6': {
    lead: 'Votre résultat n’est pas significatif, et le directeur technique demande la « puissance observée » : la puissance, calculée à partir de l’économie et de l’écart-type que vous avez trouvés. Qu’apporte ce nombre ?',
    params: { d: 'Vraie économie (t par jour)', n: 'Navires par groupe' },
    acts: { one: 'Un essai', many: '50 essais' },
    reads: { p: 'Valeur p du dernier essai', ci: 'Intervalle à 95% de l’économie', n: 'Essais' },
    lab: { last: 'le dernier essai' },
    q: 'Un essai donne exactement p = 0,05. Quelle est sa puissance observée ?',
    tries: ['Faites 50 essais. L’un d’eux quitte-t-il la courbe ?', 'Regardez les essais avec p au-dessus de 0,05. Jusqu’où monte leur puissance observée ?', 'Comparez la puissance observée à la vraie. L’une vous apprend-elle quelque chose sur l’autre ?', 'Regardez l’intervalle d’un essai non significatif. Que peut-il exclure ?'],
    find: 'Tous les essais se trouvent sur une seule courbe. Si vous connaissez p, vous connaissez la puissance observée : elle n’ajoute donc rien. Un résultat non significatif a toujours une puissance observée sous environ 50%, quelle que soit la vraie puissance, et le calcul « expliquera » donc tout résultat négatif par un manque de puissance. Si vous voulez savoir ce qu’un essai terminé pouvait exclure, regardez l’intervalle. S’il va de −0,3 à 0,4 t par jour, il n’y a pas d’effet important. S’il va de −3 à 4 t, vous avez appris très peu.'
  }
});
