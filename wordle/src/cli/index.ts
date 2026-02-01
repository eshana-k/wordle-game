import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output, exit } from 'node:process';

function assignWord(): string {
    return "special";
}

function validateInput(input: string): boolean {

    if (!/^[A-Za-z]+$/.test(input)) {
        console.log("Invalid Input: Input is not a word");
        return false;
    }
    if (input.length != 7) {
        console.log("Invalid Input: Word is not 7 letters long");
        return false;
    } 
    
    return true;
}

async function getUserGuess(prompt: string): Promise<string> {
    const rl = readline.createInterface({ input, output });
    let guess: string = "";
    let validInput: boolean = false;
    while (!validInput) {
        const answer = await rl.question(prompt);
        if (validateInput(answer)) {
            guess = answer;
            validInput = true;
        }
    }
    rl.close();
    return guess;
}

function scoreGuess(guess: string, targetWord: string): string {
    let score: string = ""
    for (let i = 0; i < targetWord.length; i++) {
        if (guess[i] == targetWord[i]) {
            score += "🟩"
        } else if (targetWord.includes(guess[i])) {
            score += "🟨"
        } else {
            score += "⬜️"
        }
    }
    return score
}

function printGuesses(guesses: string[], scores: string[]) {
    console.log("Your Guesses: \n")
    for (let i = 0; i < guesses.length; i++) {
        console.log(`Guess ${i + 1}: ${guesses[i]}   ${scores[i]}`);
    }
}

function checkWinGame(guess: string, targetWord: string): boolean {
    if (guess == targetWord) {
        console.log("\nCongrats! You have guessed the word correctly!")
        return true;
    }
    return false;
}

async function main() {
    console.log("Eshana's 7-letter Wordle");

    let targetWord: string = assignWord();

    let guesses: string[] = []
    let scores: string[] = []

    let round: number = 1

    while (round < 7) {
        const guess = await getUserGuess("Guess a 7-letter word: ");
        guesses.push(guess);


        const score = scoreGuess(guess, targetWord);
        scores.push(score);

        printGuesses(guesses, scores);
        if (checkWinGame(guess, targetWord)) {
            process.exit(0);
        }

        round +=1;
    }
    console.log("\nUnfortunately you did not guess the word...")
}

main();