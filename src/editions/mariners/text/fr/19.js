'use strict';
merge(LANG.fr.exp, {
  '19.1': {
    tab: 'L’alarme incendie',
    title: 'Un bon détecteur, une alarme, et sans doute de la vapeur',
    lead: 'Un détecteur de fumée dans la salle des machines réagit à 90% des vrais incendies. Il reste silencieux à juste titre dans 95% des cas où quelque chose d’inoffensif passe devant lui, comme de la vapeur ou de la poussière. L’alarme sonne. À quel point êtes-vous sûr qu’il y a un incendie ? Ne calculez pas, comptez. (Chiffres inventés.)',
    params: { prev: 'Cas qui sont un vrai incendie (%)', sens: 'Vrais incendies qui déclenchent l’alarme (%)', spec: 'Cas inoffensifs qui le laissent silencieux (%)' },
    acts: { next: 'Faire vérifier les alarmes par un second détecteur', first: 'Revenir au premier détecteur' },
    reads: { prior: 'Vrai incendie, avant ce détecteur', pos: 'Alarmes sur 1 000 cas', post: 'Vrai incendie, si l’alarme sonne', npv: 'Inoffensif, s’il reste silencieux', fa: 'Fausses parmi les alarmes' },
    lab: { pic: '1 000 cas', flock: '1 000 cas où quelque chose passe devant le détecteur. Parmi eux, {q} sont un vrai incendie.', again: 'Détecteur {t} : 1 000 cas où chaque détecteur jusqu’ici a donné l’alarme. Parmi eux, {q} sont un vrai incendie.', tp: 'incendie, alarme : {n}', fn: 'incendie, mais silence : {n}', fp: 'inoffensif, mais alarme : {n}', tn: 'inoffensif, silence : {n}' },
    q: 'De tous les cas, 2% sont un vrai incendie. L’alarme sonne. Quelle est la probabilité qu’il y ait un incendie ?',
    why: 'Sur 1 000 cas, 18 sont un incendie avec alarme, et 49 sont inoffensifs avec alarme. Donc 18 sur 67.',
    tries: ['Comptez les carrés colorés : combien sont orange, et combien bleus ?', 'Faites vérifier les alarmes par un second détecteur. À quel point êtes-vous sûr quand les deux sonnent ?', 'Et si 20% des cas sont un vrai incendie, comme lors de travaux à chaud sans veille incendie ? Et 0,1% ?', 'Vous pouvez améliorer une chose : manquer moins d’incendies, ou donner moins de fausses alertes. Laquelle rend l’alarme plus crédible quand les incendies sont rares ?'],
    find: 'Le détecteur est bon, mais les incendies sont rares. Il y a donc bien plus de cas inoffensifs capables de donner une fausse alerte que d’incendies capables d’en donner une vraie. « Quelle est la probabilité d’une alarme, s’il y a un incendie ? » (90%) et « Quelle est la probabilité d’un incendie, s’il y a une alarme ? » (27%) sont deux questions différentes. Pour passer de l’une à l’autre, il vous faut l’a priori : ce que vous saviez avant l’alarme. Si un second détecteur sonne aussi, le résultat est de 87%, pourvu que les deux fassent leurs erreurs indépendamment : l’a posteriori d’aujourd’hui est l’a priori de demain. Rien de tout cela n’est une raison de rester assis. L’alarme a rendu un incendie plus de treize fois plus probable qu’avant, et ce que vous faites dépend aussi de l’enjeu. Vous allez donc voir, à chaque fois.'
  },
  '19.2': {
    title: 'Deux personnes, le même groupe électrogène',
    lead: 'Vous embarquez sur un navire avec un vieux groupe électrogène de secours. En dix démarrages à froid, il part six fois du premier coup. Le mécanicien que vous relevez dit que c’est d’ordinaire environ 80%. Un sceptique ne croit rien d’avance. Que doit penser chacun d’eux maintenant ?',
    params: { c: 'Taux de réussite que vous attendez d’avance', w: 'À quel point êtes-vous sûr ? Vaut autant de démarrages antérieurs' },
    acts: { ten: 'Essayer 10 démarrages de plus', hundred: 'Essayer 100 démarrages de plus', again: 'Prendre un autre groupe électrogène' },
    reads: { data: 'Démarrages réussis jusqu’ici' },
    lab: { x: 'Taux de réussite' },
    q: 'Après 10 démarrages, les deux ne sont pas d’accord. Que se passe-t-il après quelques centaines ?',
    tries: ['Essayez quelques fois 10 démarrages de plus, puis 100 de plus. Quand les deux courbes se rejoignent-elles ?', 'Donnez à l’a priori la valeur de 200 démarrages. Combien de données faut-il maintenant pour vous faire changer d’avis ?', 'Soyez très sûr de quelque chose de faux : attendez 0,1. Que dit votre courbe après 10 démarrages, et après 300 ?', 'Déplacez le seuil. « La probabilité que le taux dépasse 50% » : une méthode précédente avait-elle le droit de dire cela ?'],
    find: 'L’a priori et les données comptent chacun selon l’information qu’ils portent. Après dix démarrages, l’a priori qui en vaut vingt mène encore. Après cent, les données ont le dessus, et les deux courbes se confondent presque. Le résultat n’est pas un nombre mais toute une distribution, et vous pouvez lui demander ce que vous voulez : le sceptique donne une probabilité d’environ 73% que le groupe démarre plus souvent qu’il n’échoue. (Pour un groupe de secours, ce n’est pas du tout une consolation. La statistique vous dit à quel point c’est probable, pas si c’est acceptable.) Seul quelqu’un de tout à fait sûr d’avance ne peut être atteint par aucune donnée.'
  },
  '19.3': {
    tab: 'Plus de 2 tonnes ?',
    title: 'La question que pose un armateur',
    lead: 'Encore une fois le revêtement de coque du module 4, cette fois avec vingt rapports de midi par revêtement. L’armateur ne demande pas une valeur p, mais la probabilité que le revêtement économise plus de 2 t par jour, puisque c’est ce qu’il faut pour récupérer son coût.',
    params: { s0: 'Largeur de l’a priori (SD, t par jour)', m0: 'Centre de l’a priori (t par jour)', n: 'Rapports de midi par revêtement', th: 'Économie dont vous avez besoin (t par jour)' },
    acts: { again: 'Refaire l’essai' },
    reads: { any: 'Probabilité d’une économie quelconque', th: 'Probabilité de l’économie dont vous avez besoin' },
    lab: { x: 'Économie avec le nouveau revêtement (t par jour)' },
    tries: ['Mettez la largeur de l’a priori à 1 t : un sceptique qui ne croit pas aux grands effets. Que devient l’estimation ?', 'Mettez-la à 50 t. Quelque chose change-t-il par rapport à 5 t ?', 'Faites passer l’économie dont vous avez besoin de 0 à 4 t, et suivez la probabilité.', 'Prenez 4 rapports de midi par revêtement, puis 100. Quand l’a priori compte-t-il ?'],
    find: 'L’a priori modéré et le très large donnent presque la même réponse qu’un test t ordinaire : environ 1,1 à 4,3 t par jour. Mais vous pouvez maintenant dire que la vraie économie s’y trouve avec une probabilité de 95%, étant donné ce modèle et cet a priori, et qu’une économie de plus de 2 t a une probabilité d’environ 81%. Le sceptique, avec un a priori de 1 t, finit à 1,6 t. « Cela marche » est donc une conclusion robuste, et « cela économise plus de 2 t » ne l’est pas. Refaites toujours l’analyse avec un autre a priori raisonnable. Si la conclusion change, les données ne sont pas assez fortes pour trancher.'
  },
  '19.4': {
    title: 'L’a priori qui a fait l’essai',
    lead: 'Un fabricant croit fermement à son additif pour carburant : il part donc d’un a priori étroit autour de 3 t par jour. L’argent manque : quatre navires par groupe. En réalité, le produit ne fait rien. Laissez mille fabricants de ce genre faire l’essai.',
    params: { m0: 'Ce qu’ils croient d’avance (t par jour)', s0: 'Avec quelle fermeté : largeur de l’a priori (SD, t)', n: 'Navires par groupe', d: 'Vraie économie (t par jour)' },
    acts: { again: '1 000 autres fabricants' },
    reads: { yes: 'Fabricants sûrs à 95% au moins que cela marche', d: 'Vraie économie' },
    lab: { x: 'Économie (t par jour)', x2: 'Estimation (t par jour)', one: 'Le premier fabricant', all: 'Les 1 000 fabricants' },
    q: 'Le produit ne fait rien. Combien des mille fabricants enthousiastes finissent sûrs à 95% au moins qu’il marche ?',
    why: 'Avec quatre navires par groupe, les données n’apportent que 10% de la réponse. Le reste, c’est l’a priori qui se parle à lui-même.',
    tries: ['Comparez l’a priori avec l’a posteriori du premier fabricant. Qu’a-t-il appris de l’essai ?', 'Donnez-leur plus de navires. Combien en faut-il avant que la vérité ait une chance ?', 'Élargissez l’a priori à 2 ou 3 t, avec quatre navires. Combien de fabricants se laissent tromper maintenant ?', 'Inversez : une vraie économie de 3 t, et un fabricant qui croit fermement à 0. Que conclut-il ?'],
    find: 'Chacun des fabricants enthousiastes est sûr d’un produit qui ne fait rien, et aucun résultat n’aurait pu le faire changer d’avis. Ce n’est pas un essai, mais une croyance avec des ornements. Avec un a priori modéré, quelques pour cent seulement se laissent tromper. Même avec 128 navires par groupe, l’a priori étroit fait encore du tort. La défense n’est pas d’éviter les a priori mais de les montrer : tracez l’a priori et l’a posteriori dans une même figure. S’ils se ressemblent, vous n’avez rien appris des données.'
  },
  '19.5': {
    lead: 'Pour la plupart des modèles, personne ne peut écrire l’a posteriori. Un ordinateur le trouve en marchant. Il propose un pas au hasard. Le nouvel endroit est-il plus plausible ? Il y va. Moins plausible ? Il y va parfois. Ici, la marche cherche le taux de réussite du groupe de secours, après 6 démarrages sur 10.',
    lab: { x: 'Taux de réussite' }
  }
});
