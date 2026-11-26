function my_spaceship(param_1){
    let x = 0;
    let y = 0;
    let directions = ["up", "right", "down", "left"];
    let d = 0;

    for (let i = 0; i < param_1.length; i++) {
        let c = param_1[i];
        if (c === "R") {
            d = (d + 1) % 4;
        }
        else if (c === "L") {
            d = (d + 3) % 4;
        }
        else if (c === "A") {
            if (directions[d] === "up"){
                y = y - 1;
            }
            else if (directions[d] === "down"){
                y = y + 1;
            }
            else if (directions[d] === "right"){
                x = x + 1;
            }
            else if (directions[d] === "left"){
                x = x - 1;
            }
        }
    }
    return "{x: " + x + ", y: " + y + ", direction: '" + directions[d] + "'}";
};
// console.log(my_spaceship("RAALALL"));  // {x: 2, y: -1, direction: 'down'}
// console.log(my_spaceship("AAAA"));     // {x: 0, y: -4, direction: 'up'}
// console.log(my_spaceship(""));         // {x: 0, y: 0, direction: 'up'}
// console.log(my_spaceship("RAARA"));    // {x: 2, y: 1, direction: 'down'}