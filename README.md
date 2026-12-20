# Bienvenue dans My Spaceship

## Tâche
SpacePro, un fabricant de fusées, veut un simulateur pour suivre ses vaisseaux. Le but est d'écrire une fonction qui reçoit un plan de vol sous forme de lettres et renvoie la position finale du vaisseau et sa direction.

Il n'y a que 3 commandes :
- R : tourner à droite
- L : tourner à gauche
- A : avancer d'une case

Le vaisseau part toujours de 0,0 en regardant vers le haut. La difficulté : suivre la direction après chaque virage, et respecter le repère de l'infographie, où monter fait diminuer y et descendre le fait augmenter.

## Description
J'ai résolu l'exercice en JavaScript :
1. Je pars de x = 0, y = 0 et d'un tableau des directions dans le sens des aiguilles d'une montre : ["up", "right", "down", "left"].
2. Un indice `d` indique la direction actuelle (0 = up au départ).
3. Je parcours le plan de vol lettre par lettre :
   - R : `d = (d + 1) % 4`, le vaisseau tourne d'un cran à droite.
   - L : `d = (d + 3) % 4`, il tourne d'un cran à gauche sans passer en négatif.
   - A : selon la direction, je modifie x ou y (up : y - 1, down : y + 1, right : x + 1, left : x - 1).
4. La fonction renvoie le résultat sous forme de texte : `{x: X, y: Y, direction: 'DIRECTION'}`.

Exemples :
- "RAALALL" → {x: 2, y: -1, direction: 'down'}
- "AAAA" → {x: 0, y: -4, direction: 'up'}
- "" → {x: 0, y: 0, direction: 'up'}
- "RAARA" → {x: 2, y: 1, direction: 'down'}

## Installation
Aucune installation nécessaire. Il suffit d'avoir Node.js.

## Utilisation
Enlevez les `//` devant les lignes `console.log` à la fin du fichier, puis lancez :

    node my_spaceship.js

### L'équipe
DOUANLA FOPA Junior
