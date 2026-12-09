function rollDie() {

    let goldCoins = 0;

    for (let i = 0; i < 10; i++){

        if (i === 9) {
            alert("This is your last roll!")
        }

        const roll = Math.floor(Math.random() * 6) + 1;  // Generate a random number between 1 and 6
        alert(`You rolled a ${roll}.`);

        if (roll === 1) {
            alert("Game Over!");
            break;
        } else if (roll < 5) {
            continue;
        } else {
            alert(`Congratulations! You earned ${roll} gold coins!`);
            goldCoins += roll;
        }
        
    }

    if (goldCoins === 0) {
        alert("You did not win any gold coins.")
    } else {
        alert(`You won a total of ${goldCoins} gold coins!`);
    } 

}