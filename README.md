# Welcome to My Spaceship
***

## Task
The goal is to build a spaceship simulator. The function receives a flight path as a string made of three possible letters: `R` (turn right), `L` (turn left) and `A` (advance). It must return the final position of the ship (`x`, `y`) and its final direction (`up`, `right`, `down` or `left`).
## Description
The ship starts at `0,0` facing up.

1. The four directions are stored in an array, in clockwise order: `["up", "right", "down", "left"]`. A variable keeps the index of the current direction.
2. Turning right moves one step forward in the array: `(d + 1) % 4`. Turning left moves one step back: `(d + 3) % 4`. The modulo keeps the index between 0 and 3.
3. Advancing changes the coordinates according to the current direction: up is `y - 1`, down is `y + 1`, right is `x + 1` and left is `x - 1`.
4. Once every letter has been read, the function returns a string in the required format: `{x: X, y: Y, direction: 'DIRECTION'}`.


## Installation
No installation or external packages are required. You only need Node.js to run the file.

## Usage
```
git clone <repository-url>
cd my_spaceship/ex00
```

### The Core Team
DOUANLA FOPA Junior

<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
