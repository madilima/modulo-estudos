// Number Guessing Game

const minNumber = 1;
const maxNumber = 100;
const answer = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;

let attempts = 0;
let guess;
let running = true;

while (running) {
    guess = parseInt(prompt(`Guess a number between ${minNumber} and ${maxNumber}:`));
    attempts++;

    if (guess === answer) {
        window.alert(`Congratulations! You've guessed the number ${answer} in ${attempts} attempts.`);
        running = false;
    } else if (attempts >= 10) {
        window.alert(`Game Over! The correct number was ${answer}.`);
        running = false;
    } else {
        if (guess < answer) {
            window.alert(`Too low! You have ${10 - attempts} attempts left.`);
        } else if (guess > answer) {
            window.alert(`Too high! You have ${10 - attempts} attempts left.`);
        }
    }
}