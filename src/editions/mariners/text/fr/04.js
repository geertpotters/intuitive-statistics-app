'use strict';
merge(LANG.fr.exp, {
  '4.1': {
    title: 'Cent carnets, dont cinq faux',
    lead: 'Cent officiers notent chacun leur propre échantillon de remontées sur le fleuve du module 1, et chacun calcule un intervalle de confiance. La vraie moyenne est de 390 minutes. Combien d’intervalles la contiennent ?',
    params: { n: 'Remontées par étude' },
    lab: { x: 'Durée moyenne (min)' },
    q: 'Vous notez quatre fois plus de remontées par étude. Que devient la part des intervalles à 95% qui manquent la cible ?',
    tries: ['Passez de 30 à 120 remontées. Qu’est-ce qui change, et qu’est-ce qui ne change pas ?', 'Réglez le niveau sur 50%, puis sur 99%. Que payez-vous pour plus de confiance ?', 'Choisissez un intervalle du doigt et cachez la ligne de la vraie moyenne. Pourriez-vous dire s’il fait partie des ratés ?']
  },
  '4.2': {
    lead: 'Un navire reçoit un nouveau revêtement de coque, et vous comparez la consommation journalière avant et après. Le graphique du haut montre quelles différences le hasard seul donnerait si le revêtement ne changeait rien. Déplacez ensuite la différence que vous avez observée.',
    params: { d: 'Économie observée (t par jour)', sd: 'Écart-type des journées (t)', n: 'Rapports de midi par revêtement' },
    lab: { x: 'Ancien moins nouveau revêtement (t par jour)' },
    tries: ['Déplacez la différence jusqu’à ce que p passe juste sous 0,05. Qu’arrive-t-il à l’intervalle au même moment ?', 'Gardez la différence à 2 t et changez le nombre de rapports de midi. Quand la même différence devient-elle surprenante ?', 'Trouvez une grande différence avec une grande valeur p. Comment l’expliquez-vous ?']
  },
  '4.3': {
    title: 'Cent kilos, hautement significatifs',
    lead: 'Deux revêtements diffèrent en moyenne de cent kilos de carburant par jour, sur une consommation de 30 tonnes. Personne à bord ne s’en apercevrait. Rassemblez maintenant de plus en plus de rapports de midi, de toute une flotte de navires identiques.',
    params: { d: 'Vraie différence (t par jour)', n: 'Rapports de midi par revêtement' },
    acts: { again: 'Rassembler d’autres rapports de midi' },
    reads: { rel: 'Différence, en part de la consommation', over: 'Chances qu’une journée au hasard avec le revêtement B soit la plus gourmande' },
    lab: { x: 'Consommation de carburant (t par jour)', plants: 'Les journées avec les deux revêtements', a: 'revêtement A', b: 'revêtement B', dx: 'Différence de consommation moyenne (t par jour)' },
    q: 'La vraie différence est de cent kilos. Peut-elle devenir hautement significative ?',
    o: ['Non, elle est trop petite', 'Oui, avec assez de rapports de midi', 'Seulement par accident'],
    why: 'Plus de rapports de midi réduisent l’erreur standard, sans fin. Tôt ou tard, toute différence qui n’est pas exactement nulle sort du bruit.',
    tries: ['Gardez la différence à 0,1 t et passez de 10 à 100 000 rapports de midi. Regardez p, et regardez les deux courbes du haut. Laquelle des deux change ?', 'Mettez la différence à 0,02 t avec 100 000 rapports de midi. Est-ce significatif ?', 'Maintenant l’inverse : 2 t avec 10 rapports de midi par revêtement. Répétez quelques fois. Une différence importante est-elle toujours significative ?'],
    find: 'La valeur p dit si vous pouvez voir une différence à travers le bruit. Elle ne dit pas si cette différence compte. Avec un très grand échantillon, presque tout devient significatif. Avec un très petit, un effet important peut rester caché. Donnez donc la taille de l’effet, avec son unité et son intervalle, et laissez décider le prix du carburant (et celui du passage en cale sèche).'
  },
  '4.4': {
    params: { d: 'Vraie économie (t par jour)', sd: 'Écart-type des journées (t)', n: 'Rapports de midi par revêtement' },
    reads: { need: 'Rapports de midi par revêtement pour une puissance de 80%' },
    lab: { x: 'Différence observée (t par jour)' },
    q: 'Vous voulez trouver une économie deux fois plus petite. Combien de rapports de midi vous faut-il ?',
    why: 'C’est de nouveau la racine carrée. L’erreur standard doit être divisée par deux, et cela demande quatre fois plus de rapports de midi.',
    tries: ['Abaissez α de 0,05 à 0,001, par prudence. Que deviennent les effets manqués ?', 'Combien de rapports de midi par revêtement demande une économie de 2 t, avec un écart-type de 3 t ? Et une de 1 t ?', 'Mettez le nombre de rapports de midi à 5. Si c’était votre essai, le commenceriez-vous ?'],
    find: 'On peut perdre de deux façons : affirmer un effet qui n’existe pas, ou en manquer un qui existe. Avec le même nombre de journées, réduire un risque augmente l’autre. Seules plus de données (ou moins de bruit) réduisent les deux. Toute alarme à la passerelle a le même problème : un réglage sensible donne de fausses alertes, un réglage tolérant manque le vrai événement. La puissance est la probabilité de trouver un effet d’une taille donnée, et vous la calculez avant de commencer. Pour 2 t avec un écart-type de 3 t, il faut 37 rapports de midi par revêtement pour atteindre 80%.'
  },
  '4.5': {
    lead: 'L’économie est réelle, et chaque fois la même. Trente navires font le même essai, chacun avec ses propres journées. Voici leurs trente valeurs p.',
    params: { d: 'Vraie économie (t par jour)', n: 'Rapports de midi par revêtement' },
    acts: { again: 'Faire trente autres essais', many: 'Faire 1000 essais' },
    reads: { sig: 'Essais avec p sous 0,05', many: 'Sur 1000 essais, significatifs' },
    lab: { x: 'Essai', pt: 'Essai {i} : p = {p}' },
    q: 'Trente navires font le même essai sur une économie réelle de 2 t, avec 15 rapports de midi par revêtement. Leurs valeurs p se ressemblent-elles ?',
    tries: ['Prenez 60 rapports de midi par revêtement. La danse se calme-t-elle ?', 'Supprimez complètement l’effet. Combien des 30 essais annoncent encore quelque chose ?', 'Imaginez que le fournisseur ne vous montre que les essais bleus. Que croiriez-vous ?'],
    find: 'Une valeur p n’est pas une propriété fixe d’un effet. C’est un tirage dans une distribution. Avec 15 rapports de midi par revêtement, moins de la moitié des essais trouvent cette économie réelle, et les autres annoncent « rien ». Cela ne veut pas dire que les essais se contredisent. Un essai assez puissant calme la danse, et répéter un essai vous apprend plus que de fixer une seule valeur p de 0,049.'
  }
});
