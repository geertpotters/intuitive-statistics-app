'use strict';
merge(LANG.fr.exp, {
  '16.1': {
    lead: 'Vous avez un échantillon de temps d’attente (heures) à un mouillage, et vous voulez un intervalle pour leur médiane. Il n’existe pas de formule simple. Tirez alors un nouvel échantillon de votre échantillon, avec remise, et encore, et encore...'
  },
  '16.2': {
    lead: 'Un port introduit un nouveau système de réservation, et vous comparez les temps d’attente (heures) avec les deux systèmes. Si le système ne change rien, les étiquettes « ancien » et « nouveau » ne veulent rien dire non plus, et vous pouvez les mélanger. À quelle fréquence le mélange seul donne-t-il une différence aussi grande que la vôtre ?',
    params: { b: 'Vraie moyenne avec le nouveau système (ancien : 5)', n: 'Navires par groupe' },
    lab: { a: 'ancien système', b: 'nouveau système' },
    tries: ['Mélangez une fois à la fois et suivez les couleurs : elles montrent d’où vient chaque valeur.', 'Mélangez 1 000 fois et comparez les trois valeurs p.', 'Mettez la vraie moyenne du nouveau système à 5 et prenez quelques fois d’autres données. De petites valeurs p apparaissent-elles encore ?', 'Prenez 4 navires par groupe. Jusqu’où la valeur p peut-elle descendre, au mieux ?']
  },
  '16.4': {
    lead: 'Vous demandez aux navires de signaler leur temps d’attente, et seuls ceux qui ont attendu longtemps s’en donnent la peine. La partie basse de la population n’atteint donc jamais votre échantillon. Le bootstrap s’en aperçoit-il ?',
    params: { n: 'Nombre de signalements' },
    lab: { x: 'Temps d’attente (h)', in: 'peut être signalé', out: 'jamais signalé' },
    find: 'Le rééchantillonnage répète ce qui est dans l’échantillon, biais compris. L’intervalle vous dit seulement combien votre résultat oscillerait si vous répétiez la même étude avec le même formulaire. Il ne dit rien de ceux qui ne l’ont jamais rempli. C’était le message du tout premier module, et il est bon de finir avec lui : aucune méthode, si astucieuse soit-elle, ne remplace un bon échantillon. Pensez donc d’abord aux navires silencieux.'
  }
});
