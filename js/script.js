//Event Listeners
document.querySelector("#guessBtn").addEventListener("click", checkGuess);
document.querySelector("#resetBtn").addEventListener("click", initializeGame);



//Global variables
let randomNumber;
let attempts = 0;
let totalWins = 0;
let totalLosses = 0;
const maxAttempts = 7; // maximum number of attempts allowed


initializeGame();

function initializeGame() {
   randomNumber = Math.floor(Math.random() * 99) + 1;
   console.log("randomNumber: " + randomNumber);
   attempts = 0; //resets attempts to 0
   updateScore(); //updates score

   //hiding the Reset button
   document.querySelector("#resetBtn").style.display = "none";

   //showing the Guess button
   document.querySelector("#guessBtn").style.display = "inline";

   let playersGuess = document.querySelector("#playerGuess");
   playersGuess.focus(); //focuses on the textbox
   playerGuess.value = ""; //clears the textbox

    let feedback = document.querySelector("#feedback");
    feedback.textContent = ""; //clears feedback div

    document.querySelector("#guesses").textContent = ""; //clears previous guesses

}

function checkGuess() {
    let feedback = document.querySelector("#feedback");
    feedback.textContent = ""; //clears feedback div
    let guess = document.querySelector("#playerGuess").value; //local variable
    console.log("Player guess: " + guess); //displays user's input of guess
    
    if (guess < 1 || guess > 99) { // if guess is lower than 1 or greater than 99, alert user that guess is out of range
        feedback.textContent = "Enter a number between 1 and 99."; // textContent to assign text to feedback div
        feedback.style.color = "red"; // style.color changes color of feedback text to red
        return;
    }

    attempts++; //increments attempts by 1
    updateScore(); //updates score
    console.log("Attempts: " + attempts); //displays number of attempts
    feedback.style.color = "orange"; // changes color of feedback text to orange

    // win section 
    if (guess == randomNumber) { // if guess is equal to random number, display "You guessed it!" and show number of attempts
        feedback.textContent = "You guessed it! You Won!";
        feedback.style.color = "limegreen"; // changes color of feedback text to green
        totalWins++; //increments totalWins by 1
        updateScore(); //updates score
        gameOver(); // calls gameOver function
    } else {
        document.querySelector("#guesses").textContent += guess + " "; // displays previous guesses in the span element

        // loss section 
        if (attempts == 7) { // if attempts is equal to 7, display "Game Over" and show the random number
            feedback.textContent = "Sorry, you lost! The number was " + randomNumber;
            feedback.style.color = "red";
            totalLosses++; //increments totalLosses by 1
            updateScore(); //updates score
            gameOver(); // calls gameOver function
            } else if ( guess > randomNumber) { // if guess is greater than random number, display "Too high! Try again."
                feedback.textContent = "Guess was high";
            } else { // if guess is less than random number, display "Too low! Try again."
                feedback.textContent = "Guess was low";
            }
    }
}

function updateScore() {
    document.querySelector("#wins").textContent = totalWins; //updates wins
    document.querySelector("#losses").textContent = totalLosses; //updates losses
    document.querySelector("#attemptsLeft").textContent = maxAttempts - attempts; //updates attempts left
}

function gameOver() {
    let guessBtn = document.querySelector("#guessBtn");
    let resetBtn = document.querySelector("#resetBtn");
    guessBtn.style.display = "none"; //hides guess button
    resetBtn.style.display = "inline"; //shows reset button
}