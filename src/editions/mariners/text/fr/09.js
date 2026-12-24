'use strict';
merge(LANG.fr.exp, {
  '9.1': {
    tab: 'Transfert du pilote',
    lead: 'À chaque hauteur de vague, de 0 à 5 mètres, un certain nombre de navires demandent un pilote. Vous comptez combien de fois le transfert a lieu. Déplacez les deux curseurs jusqu’à ce que la courbe passe par les données. Laissez ensuite essayer l’ordinateur. (Les chiffres sont inventés et n’appartiennent à aucune station de pilotage.)',
    params: { n: 'Demandes par hauteur de vague' },
    acts: { again: 'Refaire le comptage' },
    reads: { ld: 'H50 de votre courbe (m)', or: 'Rapport de cotes par mètre', ldb: 'H50 du meilleur ajustement (m)' },
    lab: { x: 'Hauteur significative des vagues (m)', y: 'Proportion de transferts', pt: 'Vagues de {d} m : {a} transferts sur {n} ont eu lieu', out: '{v}, hors des hauteurs de vagues observées' },
    q: 'H50 est la hauteur de vague à laquelle la moitié des transferts ont lieu. Quelle grandeur la donne ?',
    why: 'À H50, la probabilité est d’un demi : la cote vaut donc 1 et le log de la cote 0. Résoudre β₀ + β₁ × hauteur = 0 donne −β₀/β₁.',
    tries: ['Cherchez la courbe dont l’écart est le plus petit, et ne montrez qu’ensuite le meilleur ajustement.', 'Mettez β₀ à 6 et β₁ à −2, les valeurs avec lesquelles ces données ont été simulées. Montez ensuite β₀ à 8, pour une pilotine qui supporte mieux les vagues. Dans quel sens H50 se déplace-t-il ?', 'Doublez β₀ et β₁. Que devient H50, et que devient la forme ?', 'Prenez 5 demandes par hauteur de vague et refaites le comptage quelques fois. Comparez combien le meilleur ajustement bouge avec 200 demandes par hauteur de vague.'],
    find: 'La régression logistique cherche la courbe en S dont l’écart est le plus petit, exactement comme vous l’avez fait à la main. La courbe ne peut jamais sortir de l’intervalle de 0 à 1, ce que ferait une droite. La pente dit avec quelle rapidité la probabilité d’un transfert chute : son exponentielle est le rapport de cotes, le facteur qui multiplie la cote pour chaque mètre de plus. H50 découle des deux coefficients ensemble : −β₀/β₁. (Les toxicologues appellent la même grandeur la LD50.) C’est une description et pas une limite de sécurité, car personne n’envoie un collègue sur une échelle de pilote à pile ou face.'
  },
  '9.2': {
    lead: 'Un moteur démarre du premier coup avec une certaine probabilité. Vous pouvez exprimer cette chance comme une probabilité, une cote ou un log de cote. Choisissez une probabilité, puis faites un pas sur l’échelle du log de la cote.'
  },
  '9.3': {
    opts: { fam: { normal: 'Une vitesse' } },
    words: { binomial: 'la réponse est oui dans {m}% des cas' },
    q: 'Vous passez d’une vitesse à un comptage. Laquelle des trois parties reste la même ?'
  },
  '9.4': {
    lead: 'Vous comptez les anomalies que le contrôle par l’État du port trouve à chaque inspection, sur des navires récents et sur des navires plus vieux. Les barres montrent les inspections, la ligne ce qu’attend le modèle ajusté.',
    params: { l0: 'Vraie moyenne, navires récents', l1: 'Vraie moyenne, vieux navires', n: 'Inspections par groupe' },
    acts: { again: 'Inspecter d’autres navires' },
    reads: { lo: 'Récents, moyenne et variance', hi: 'Vieux, moyenne et variance' },
    lab: { x: 'Anomalies par inspection', c: 'navires récents', m: 'vieux navires', pt: '{y} anomalies : {k} inspections' },
    q: 'Les navires récents ont en moyenne 3 anomalies, et le rapport de taux est de 2. Combien en attendez-vous sur un vieux navire ?',
    tries: ['Passez à des erreurs normales. Quels nombres impossibles d’anomalies ce modèle attend-il sur les navires récents ?', 'Comparez la moyenne et la variance dans les deux groupes. Quelle hypothèse de la régression linéaire est en danger ?', 'Répétez quelques fois avec 30 inspections par groupe, puis avec 10. De combien le rapport de taux estimé s’écarte-t-il du vrai ?', 'Rendez les deux vraies moyennes égales. À quelle fréquence l’intervalle du rapport de taux contient-il 1 ?'],
    find: 'En régression de Poisson, les effets se multiplient. L’exponentielle du coefficient est un rapport de taux : le facteur par lequel le nombre attendu change. La dispersion croît avec la moyenne, car la variance d’un comptage de Poisson est égale à sa moyenne. Un modèle linéaire suppose une seule dispersion pour les deux groupes : il est donc trop large pour les petits nombres et trop étroit pour les grands, et il réserve de la place à des nombres négatifs d’anomalies.'
  },
  '9.5': {
    title: 'Quand les alarmes arrivent en rafales',
    lead: 'Vous comptez les alarmes par quart dans la salle des machines, avant et après une mise à jour du système d’alarme. Une seule pompe qui déclenche en provoque toute une série : les nombres varient donc plus qu’un modèle de Poisson ne le permet. Quel effet sur votre conclusion ?',
    params: { n: 'Quarts par groupe' },
    acts: { again: 'Refaire le comptage' },
    lab: { c: 'avant', t: 'après', y: 'Alarmes par quart', pt: '{y} alarmes' },
    q: 'La mise à jour ne change rien, mais les nombres varient bien plus que Poisson ne le permet. Que fait le modèle de Poisson ?',
    o: ['Il ne trouve rien', 'Il annonce souvent une différence significative', 'Il refuse de s’ajuster'],
    tries: ['Comparez les deux erreurs standard pour θ = 2, puis pour θ = 20. Que devient la déviance divisée par ses degrés de liberté ?', 'Mettez le rapport de taux à 1 et menez 500 études avec θ = 1, puis avec θ = 100. Quand pouvez-vous vous fier au modèle de Poisson ?', 'Revenez à θ = 2 et à un rapport de taux de 1,5. De combien de quarts le modèle binomial négatif a-t-il besoin pour trouver la différence dans la plupart des études ?'],
    find: 'Le modèle de Poisson suppose que la variance est égale à la moyenne. La vérification ne coûte pas cher : la déviance résiduelle divisée par ses degrés de liberté doit être proche de 1, et une valeur bien plus grande est un avertissement. Le modèle binomial négatif ajoute un paramètre, θ, et la variance devient λ + λ²/θ (avec λ pour la moyenne). Quand θ est petit, le modèle de Poisson donne des erreurs standard bien trop petites et trouve des différences qui n’existent pas. Quand θ est grand, le terme supplémentaire disparaît et les deux modèles sont d’accord. Avec peu de quarts, le modèle binomial négatif dépasse lui aussi un peu 5%, puisque θ lui-même doit être estimé à partir des données.'
  },
  '9.6': {
    tab: 'Exposition',
    title: 'Le navire le plus dangereux',
    lead: 'Ce sont de vraies données : le nombre d’avaries pour cinq types de navires, A à E, et le nombre de mois pendant lesquels ces navires étaient en service. Commencez par les avaries.',
    params: { see: 'Que comparez-vous ?' },
    opts: { see: { count: 'Avaries', service: 'Mois de service', rate: 'Avaries par 1000 mois' } },
    reads: { most: 'Le plus d’avaries', sea: 'Le plus de mois de service', worst: 'Taux le plus élevé', ratio: 'Taux du type E par rapport au type B' },
    lab: { x: 'Type de navire', y: { count: 'Avaries', service: 'Mois de service (milliers)', rate: 'Avaries par 1000 mois' }, most: 'valeur la plus élevée', ci: 'Intervalle à 95% (Poisson)', pt: 'Type {k} : {y} avaries en {t} mois, soit {r} par 1000 mois', look: 'comparez d’abord les taux' },
    q: 'Le type B a 253 avaries, plus que les quatre autres types réunis. Que cela vous dit-il du type B ?',
    o: ['C’est le type le plus dangereux', 'Il est mené par les plus mauvais équipages', 'Rien encore'],
    why: 'Un nombre ne veut rien dire sans son exposition. Tant que vous ne savez pas combien de temps ces navires ont été en service, vous ne pouvez pas les comparer.',
    tries: ['Regardez les mois de service. Pourquoi le type B a-t-il tant d’avaries ?', 'Regardez maintenant les taux. Quel type éviteriez-vous, et contre lequel un journal vous aurait-il mis en garde ?', 'Le type C a un taux bas et seulement 12 avaries. Quelle est la largeur de son intervalle, comparée à celle du type B ?', 'Supposez que vous puissiez aussi compter les avaries par mille marin. Pour quels navires cela changerait-il l’image ?'],
    find: 'Le type B a le plus d’avaries et le taux le plus bas des cinq, parce qu’il a été en service bien plus longtemps que les autres. Dans un modèle de Poisson, l’exposition entre comme offset : le logarithme des mois de service, avec un coefficient fixé à 1. Le modèle compare alors des taux et non des nombres, et il peut tenir compte en même temps de l’année de construction et de la période d’exploitation. Les intervalles supposent ici des comptages de Poisson. Ces données varient un peu plus que cela : l’incertitude réelle est donc plus grande. (Source : McCullagh et Nelder, Generalized Linear Models, 1983 ; dans R sous MASS::ships.)'
  }
});
