'use strict';
merge(LANG.fr.exp, {
  '7.1': {
    lead: 'Avec le nouveau logiciel d’arrimage, une grue traite 103 conteneurs par shift, avec l’ancien 100. Les deux nombres sont corrects, et ils le restent. Choisissez maintenant où commence l’axe.',
    params: { a: 'Ancien logiciel', b: 'Nouveau logiciel' },
    reads: { look: 'Nouvelle barre, comparée à l’ancienne' },
    lab: { c: 'ancien', t: 'nouveau' },
    tries: ['Déplacez le début de l’axe de 0 à 99. À partir de quel point diriez-vous que le graphique est trompeur ?', 'Laissez gagner l’ancien logiciel : 103 contre 100. L’astuce marche-t-elle dans les deux sens ?', 'Ouvrez le code R. Pourquoi un graphique avec des points peut-il commencer à 95 ?']
  },
  '7.2': {
    find: 'Un seuil de signification de 5% vaut pour un test. Dans une série, la probabilité d’au moins une fausse alerte croît vite : 1 − 0,95 à la puissance du nombre de tests, soit 64% pour 20 tests. Personne n’a donc commis d’erreur si l’une des 20 tendances que vous suivez est significative. C’est ce qu’il faut attendre s’il ne se passe rien du tout. L’expérience suivante montre deux façons d’en tenir compte.'
  },
  '7.3': {
    title: 'Dix mille capteurs et une liste honnête',
    lead: 'Une flotte envoie au bureau les relevés de 10 000 canaux de capteurs. Vous comparez des moteurs avec un défaut naissant à des moteurs sains. Seuls quelques canaux changent vraiment (orange). Chaque point est un canal : plus il est sur le côté, plus le changement est grand, et plus il est haut, plus sa valeur p est petite.',
    params: { real: 'Canaux qui changent vraiment', n: 'Moteurs par groupe' },
    reads: { found: 'Canaux sur votre liste' },
    lab: { kreal: 'canal qui change vraiment' },
    q: 'Sans aucune correction, combien des 9 800 canaux qui ne changent pas finiront à peu près sur votre liste ?',
    tries: ['Comparez les trois lignes du tableau. Quelle liste enverriez-vous à un mécanicien qui doit aller vérifier chaque canal à bord ?', 'Mettez le nombre de vrais canaux à 0. Quelles méthodes vous donnent encore une liste ?', 'Prenez 4 moteurs par groupe. Quelle méthode en souffre le plus ?', 'Et avec 20 moteurs par groupe ?'],
    find: 'Sans correction, la plus grande partie de la liste est fausse. Bonferroni divise le seuil par le nombre de tests : presque aucune fausse alerte ne passe, mais beaucoup de vrais canaux se perdent aussi. Benjamini–Hochberg promet autre chose : en moyenne, au plus 5% environ de la liste est faux. Cette méthode trouve donc bien plus de vrais canaux, au prix de quelques faux. Pour une liste que quelqu’un vérifiera à bord, c’est d’ordinaire le meilleur marché. Un équipage qui reçoit des centaines de fausses alertes cesse vite de les regarder.'
  },
  '7.4': {
    lead: 'Un additif pour carburant ne fait absolument rien. Mais le premier test vous déçoit, alors vous cherchez un peu plus loin : une autre mesure, un seul type de moteur, une seule route… Chaque étape semble raisonnable.',
    params: { n: 'Navires par groupe' },
    acts: { again: 'Prendre d’autres navires' },
    lab: { y0: 'consommation', y1: 'température d’échappement', y2: 'suie', name: { all: 'consommation, tous les navires', var: '{a}, tous les navires', sp: '{b}, type de moteur {a} seulement', plot: '{b}, route {a} seulement' }, paper: 'Votre brochure : « L’additif a un effet significatif ({t}, {p}). » Personne ne saura qu’il y a eu d’autres tests, sauf si vous le dites.' },
    q: 'L’additif ne fait rien. Vous essayez trois mesures, deux types de moteurs, trois routes et trois mois. À quelle fréquence trouvez-vous quelque chose avec p < 0,05 ?',
    tries: ['Franchissez les étapes une à une. À quelle étape trouvez-vous votre premier résultat significatif ?', 'Répétez 500 fois à l’étape 0, puis à l’étape 5.', 'Plus de navires doivent aider. Ou pas ? Essayez 60 par groupe.'],
    find: 'Les étapes sont : (1) deux mesures de plus, (2) chaque type de moteur, (3) chaque route, (4) chaque mois, (5) l’exclusion des valeurs aberrantes. Aucune n’est une fraude, et chaque nombre est réel. Mais qui cherche jusqu’à ce que quelque chose apparaisse trouve presque toujours, et plus de navires n’y changent rien. Ne rapporter que le gagnant, c’est du « cherry-picking ». Prétendre l’avoir prédit, c’est du HARKing : hypothesizing after the results are known. Explorer est permis, pourvu que vous disiez combien de tests vous avez faits et que vous testiez de nouveau la trouvaille sur de nouvelles données. Quand un fournisseur vous montre un graphique splendide, demandez donc combien de graphiques ont été faits.'
  },
  '7.5': {
    lead: 'Un nouveau réglage du refroidissement abaisse la température des chemises, et vous savez de combien, puisque vous l’avez réglé vous-même. Un petit essai avec 4 moteurs par groupe ne trouve « aucun effet significatif ». Que pouvez-vous en conclure ? (Chiffres inventés, et aucune limite d’exploitation.)',
    params: { d: 'Vrai effet (°C)', n: 'Moteurs par groupe', need: 'Plus petit effet qui compte (°C)' },
    acts: { again: 'Prendre d’autres moteurs', many: 'À quelle fréquence cet essai le trouverait-il ?' },
    reads: { pw: 'Essais qui atteindraient p < 0,05' },
    lab: { y: 'Température de la chemise (°C)', c: 'ancien réglage', t: 'nouveau réglage', x: 'Baisse de la température de la chemise (°C)' },
    q: 'Huit moteurs, p = 0,30. Que concluez-vous ?',
    o: ['Le nouveau réglage ne marche pas', 'Cet essai ne peut pas dire si le réglage marche', 'Le réglage marche, mais un peu seulement'],
    why: 'Avec si peu de moteurs, même un effet considérable se noie d’ordinaire dans le bruit. Regardez l’intervalle : il contient zéro, mais il contient aussi des effets qui comptent.',
    tries: ['Prenez quelques fois d’autres moteurs. À quelle fréquence trouvez-vous l’effet ?', 'Combien de moteurs par groupe faut-il pour le trouver presque toujours ?', 'Mettez le vrai effet à 0. Combien de moteurs faut-il avant de pouvoir dire qu’il n’y a pas d’effet qui compte ?'],
    find: 'Non significatif veut dire que vous n’avez pas détecté de différence. C’est une affirmation sur votre essai, pas sur le refroidissement. Regardez plutôt l’intervalle. S’il est large et atteint des effets qui comptent, la conclusion honnête est que vous ne savez pas. Seul un intervalle étroit, qui reste sous tout ce qui compte, vous permet de dire qu’il n’y a pas d’effet pertinent, et cela demande d’ordinaire un grand essai. Un rapport d’accident qui n’a trouvé aucune cause n’a pas montré qu’il n’y en avait pas.'
  }
});
