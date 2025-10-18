//Summative lab//
// Requirements:
// - Start and answer questions
// - Give feedback (correct/incorrect)
// - Timer (basic)
// - Use functions, arrays, objects

const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

//Store questions in array of objects
const questions = [
{ question: "What does JS stand for?", answer: "javascript" },
{ question: "Which keyword declares a variable?", answer: "let" },
{ question: "What symbol ends most lines in JS?", answer: ";"},
];

//Setting up the timer
let timeLimit = 30; // seconds
let score = 0;

//Function to start the game 
function startGame() {
    console.log("Welcome to the JS Trivia Game!!");
console.log("You have 30 seconds to finish.\n");
let startTime = Date.now();
askQuestion(0, startTime);
}

//Function to ask the questions 
function askQuestion(index, startTime) {
    if (index >= questions.length) {
        endGame();
        return;
}
//Check if the time is up
const elapsed = (Date.now() - startTime) / 1000;
if (elapsed >= timeLimit) {
    console.log("\n Time's up!");
    endGame();
    return;
}

const remaining = Math.max(0, Math.ceil(timeLimit - elapsed));
console.log("(Time left: " + remaining + "s)");
const q = questions[index];
rl.question(q.question + " ", function (userAnswer) { 
if ((userAnswer || "").trim().toLowerCase() === q.answer) { 
    console.log("Correct!\n");
    score++;
} else {
    console.log("Incorrect. The correct answer was " + q.answer + ".\n");
}
askQuestion(index + 1, startTime);
});
}
//Function to end the trivia game
function endGame() {
    const total = questions.reduce((n) => n + 1, 0);
    console.log("Game over! Your score: " + score + "/" + total);
    rl.close();
}


//Start game 
startGame();