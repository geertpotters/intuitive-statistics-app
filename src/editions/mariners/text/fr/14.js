'use strict';
merge(LANG.fr.exp, {
  '14.1': {
    lead: 'Huit navires jumeaux, dont certains ont envoyé 20 rapports de midi et d’autres un seul. Quelle est votre meilleure estimation de la consommation de chaque navire ? (Chiffres inventés.)',
    params: { sa: 'Écart-type entre navires', sw: 'Écart-type entre rapports d’un même navire' },
    acts: { again: 'Prendre d’autres navires' },
    reads: { one: 'Tirés vers la moyenne, navires avec 1 rapport', many: 'Tirés vers la moyenne, navires avec 20 rapports' },
    lab: { x: 'Nombre de rapports de midi de chaque navire', y: 'Carburant (kg par mille marin)', true: 'vraie consommation' },
    q: 'Le navire avec un seul rapport a une valeur très élevée. Qu’en fait le modèle mixte ?',
    o: ['Il prend la valeur telle quelle', 'Il estime une valeur plus proche de la moyenne générale', 'Il laisse ce navire de côté'],
    why: 'Un seul rapport peut facilement être élevé par hasard, après une journée de vent debout. Les autres navires disent au modèle à quoi ressemble une consommation normale, et il utilise ce savoir.',
    tries: ['Comparez le premier navire avec le dernier. Quel point orange s’est le plus écarté de son point bleu ?', 'Faites différer beaucoup les navires (12) et très peu les rapports (1). Combien emprunte-t-on maintenant ?', 'Mettez les différences entre les navires à 0. Où finissent les points orange, et est-ce sage ?'],
    find: 'Un modèle mixte choisit la voie moyenne entre deux extrêmes : traiter chaque navire à part, et faire comme si tous les navires étaient pareils. Un navire avec beaucoup de rapports parle pour lui-même, un navire avec peu de rapports s’appuie sur les autres. Les estimations se resserrent vers la moyenne générale, et en moyenne elles se rapprochent de la vérité. L’ampleur de ce resserrement dépend des deux sources de variation, et le modèle estime les deux à partir des données.'
  },
  '14.2': {
    title: 'Les navires revêtus, cette fois comme il faut',
    lead: 'Douze navires, dont six reçoivent un nouveau revêtement de coque, avec plusieurs rapports de midi par navire. Un modèle linéaire ordinaire compte tous les rapports comme indépendants. Un modèle mixte sait quels rapports appartiennent à quel navire.',
    params: { sa: 'Écart-type entre navires', k: 'Rapports de midi par navire', eff: 'Vrai effet du revêtement' },
    reads: { sd: 'Écart-type estimé, entre / au sein des navires' },
    lab: { x: 'Navire', y: 'Carburant (kg par mille marin)', c: 'ancien revêtement', d: 'nouveau revêtement', dx: 'Effet du nouveau revêtement, avec intervalle à 95%' },
    q: 'Vous passez de 10 à 50 rapports de midi par navire, toujours avec 12 navires. Que devient l’erreur standard du modèle mixte ?',
    why: 'Plus de rapports vous disent seulement avec plus de précision comment se portent ces 12 navires. La différence entre navires demeure, et ils ne sont toujours que 12.',
    tries: ['Comparez les deux intervalles. Combien de fois l’intervalle honnête est-il plus grand ?', 'Passez de 2 à 50 rapports, et surveillez les fausses alertes du modèle ordinaire.', 'Mettez l’écart-type entre les navires à 0. Les deux modèles sont-ils encore en désaccord ?'],
    find: 'Les deux modèles donnent la même estimation, mais l’ordinaire croit avoir vu 120 observations indépendantes. Son erreur standard est bien trop petite, et même sans aucun effet il crie au loup dans une grande partie des essais. Le modèle mixte sépare la variation en deux parts, entre navires et au sein des navires, et juge le revêtement par rapport à la variation entre navires. Vous pouvez garder tous les rapports, et la réponse est honnête. (Les fausses alertes ont été comptées dans 200 essais simulés sans aucun effet : elles oscillent donc un peu autour de 5%.)'
  },
  '14.3': {
    lead: 'Chaque navire est maintenant suivi deux fois : avant et après le nouveau revêtement. Chaque ligne est un navire. Les niveaux diffèrent, mais les réactions diffèrent-elles aussi ?',
    params: { k: 'Rapports de midi par navire et par revêtement' },
    acts: { again: 'Prendre d’autres navires' },
    lab: { y: 'Carburant (kg par mille marin)', c: 'avant', d: 'après', down: 'consomme moins de carburant', up: 'consomme plus de carburant' },
    why: 'Les navires diffèrent par leur niveau, pas par leur réaction. Une ordonnée à l’origine aléatoire par navire suffit.',
    tries: ['Mettez l’écart-type des réactions à 0, puis à 12. Que font les lignes ?', 'Lequel des deux modèles devient moins sûr quand les réactions diffèrent ?', 'Prenez beaucoup de rapports et des réactions très différentes. À quelle fréquence le modèle sans pente aléatoire donne-t-il une fausse alerte ?'],
    find: 'Une ordonnée à l’origine aléatoire donne à chaque navire son propre niveau, une pente aléatoire lui donne sa propre réaction. Si les réactions diffèrent et que vous l’ignorez, le modèle est trop sûr de l’effet moyen : il n’a vu que dix réactions, quel que soit le nombre de rapports. La dispersion des réactions est un résultat en soi, car un revêtement qui économise du carburant en moyenne peut être un mauvais choix pour certains navires, par exemple ceux qui restent souvent immobiles (expérience 10.4). Une condition : vous ne pouvez estimer une réaction par navire que si chaque navire a été suivi dans les deux conditions.'
  },
  '14.4': {
    title: 'Dix officiers, cinquante réponses',
    lead: 'Chacun de dix officiers fait cinq fois le même exercice de simulateur, et le réussit ou non. Cinq d’entre eux ont reçu une formation supplémentaire. Est-ce 50 observations, ou 10 ?',
    params: { su: 'Variation entre officiers (log des cotes)', eff: 'Vrai effet de la formation (log des cotes)' },
    acts: { again: 'Prendre d’autres officiers', many: 'Simuler 100 études' },
    reads: { su: 'Variation estimée entre officiers' },
    lab: { pic: 'Cinq résultats pour chacun de dix officiers', c: 'sans formation en plus', t: 'avec formation', yes: 'réussi', no: 'échoué', glmm: 'glmer(), 10 officiers', fail: 'Un groupe n’a que des succès ou que des échecs, ou presque. Le rapport de cotes ne peut alors pas être estimé. Prenez d’autres officiers.' },
    q: 'Les officiers diffèrent fortement, et la formation ne fait rien. Que fera glm(), qui compte 50 résultats indépendants ?',
    o: ['Trouver un effet dans 5% des études', 'Trouver un effet bien plus souvent que dans 5%', 'Ne jamais trouver d’effet'],
    why: 'Un officier qui réussit tout donne cinq succès d’un coup. De telles grappes ressemblent à un effet si vous les prenez pour cinq témoins distincts.',
    tries: ['Mettez l’effet à 0 et la variation entre officiers à 3, et simulez quelques centaines d’études. Combien de fausses alertes chaque modèle donne-t-il ?', 'Mettez maintenant la variation entre officiers à 0. glmer() diffère-t-il encore de glm() ?', 'Observez la surdispersion pendant que vous changez la variation entre officiers. La reconnaissez-vous du module 9 ?'],
    find: 'Un modèle mixte généralisé combine le module 9 avec un effet aléatoire : des données oui ou non, en grappes. Les résultats d’un même officier se ressemblent : la dispersion est donc plus grande qu’une distribution binomiale ne le permet. C’est la surdispersion, et ici vous savez d’où elle vient. L’effet aléatoire l’absorbe et vous donne des intervalles honnêtes. (Avec dix officiers seulement, même ce modèle est trop optimiste : environ une fausse alerte sur dix au lieu d’une sur vingt. Ne restez donc pas les yeux fixés sur une valeur p de 0,04.) Son rapport de cotes est d’ordinaire plus loin de 1, car il s’applique à un officier et non à une moyenne sur tous.'
  },
  '14.5': {
    tab: 'Navires ou mesures',
    title: 'Aucune machine ne fabrique des navires',
    lead: 'Vous avez 100 heures par groupe pour mesurer la consommation. Une mesure soignée prend 1 heure, et monter à bord d’un autre navire prend aussi des heures. Suivez-vous un navire longtemps, ou beaucoup de navires brièvement ?',
    params: { n: 'Navires par groupe', c: 'Heures pour monter à bord d’un navire', sa: 'Écart-type entre navires' },
    acts: { again: 'Prendre d’autres navires' },
    reads: { k: 'Mesures par navire', pw: 'Puissance pour un effet de 8 kg par mille' },
    lab: { x: 'Navire', y: 'Carburant (kg par mille marin)', c: 'ancien revêtement', d: 'nouveau revêtement', nx: 'Navires par groupe', over: 'Autant de navires demandent plus de 100 heures par groupe, avant même la première mesure.' },
    q: 'Un navire avec l’ancien revêtement et un avec le nouveau, avec 50 mesures chacun. Un modèle mixte peut-il vous dire si le revêtement marche ?',
    why: 'Les deux navires diffèrent de toute façon, avec ou sans revêtement. Avec un navire par groupe, vous ne pouvez pas séparer le navire du revêtement.',
    tries: ['Commencez avec un navire par groupe, et ajoutez-en un à la fois. Quelle étape aide le plus ?', 'Rendez les navires difficiles à atteindre (20 heures). Où se trouve maintenant le meilleur plan ?', 'Mettez l’écart-type entre les navires à 0. Quand est-il sensé de faire beaucoup de mesures sur peu de navires ?'],
    find: 'Un modèle mixte ne crée pas de répétitions. Avec un navire par groupe, il y a 0 degré de liberté : il ne peut donc même pas estimer son incertitude (R affiche parfois quand même un nombre, avec un avertissement), et mille mesures n’y changent rien. Au début, l’intervalle se resserre beaucoup avec chaque navire ajouté, et à peine avec des mesures supplémentaires (nous en permettons au plus 50 par navire). Dépensez donc votre budget d’abord en navires, et en mesures seulement dans la mesure où celles-ci sont bruitées. Le module 10 disait la même chose, et cela reste l’erreur la plus coûteuse du livre.'
  }
});
