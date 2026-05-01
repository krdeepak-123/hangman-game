// 🔥 FIXED HANGMAN GAME (Space / Capital / Invalid Character Issue Solved)

let selectedWord = "";
let guessedLetters = [];
let wrongGuesses = 0;
let maxWrong = 6;
let score = 0;

const hangmanStages = ["😃","🙂","😐","😕","😟","😢","💀"];

// 🔊 Sound
function playSound(id) {
    const sound = document.getElementById(id);
    if (sound) {
        sound.currentTime = 0;
        sound.play();
    }
}

// 🧠 Difficulty
function setDifficulty() {
    let level = document.getElementById("difficulty").value;

    if (level === "easy") maxWrong = 7;
    else if (level === "medium") maxWrong = 5;
    else maxWrong = 3;
}

// 🌍 Safe Words Only (single word, no spaces)
const words = [
    "tiger","lion","elephant","zebra","monkey","giraffe","panda","kangaroo",
    "dog","cat","horse","cow","goat","sheep","deer","bear",
    "fox","wolf","rabbit","camel","donkey","leopard","cheetah","hyena",
    "buffalo","crocodile","snake","peacock","parrot","eagle","owl","sparrow",
    "shark","whale","dolphin","octopus","crab","lobster","turtle","seal",
    "butterfly","bee","ant","spider","mosquito","dragonfly",
    "lizard","frog","toad","python",
    "tree","flower","grass","river","mountain","forest","ocean","desert",
    "book","chair","table","phone","laptop","bottle","school","garden",
    "house","car","train","bicycle","bridge"
];

// 🎲 Random Word
function getRandomWord() {
    return words[Math.floor(Math.random() * words.length)].toLowerCase();
}

// 🚀 Start Game
function startGame(customWord = null) {
    setDifficulty();

    selectedWord = customWord
        ? customWord.toLowerCase().replace(/[^a-z]/g, "")
        : getRandomWord();

    guessedLetters = [];
    wrongGuesses = 0;

    document.getElementById("wrong").innerText = "Wrong: 0";
    document.getElementById("message").innerText = "";
    document.getElementById("hangman").innerText = hangmanStages[0];

    createKeyboard();
    displayWord();
    showHighScore();
}

// 🔤 Display Word
function displayWord() {
    let display = "";

    for (let letter of selectedWord) {
        if (guessedLetters.includes(letter)) {
            display += letter + " ";
        } else {
            display += "_ ";
        }
    }

    document.getElementById("word").innerText = display.trim();
}

// ⌨️ Keyboard
function createKeyboard() {
    const keyboard = document.getElementById("keyboard");
    keyboard.innerHTML = "";

    for (let i = 97; i <= 122; i++) {
        let btn = document.createElement("button");
        let letter = String.fromCharCode(i);

        btn.innerText = letter;

        btn.onclick = function () {
            guessLetter(letter, btn);
        };

        keyboard.appendChild(btn);
    }
}

// 🎯 Guess
function guessLetter(letter, button) {
    if (button.disabled) return;

    button.disabled = true;
    playSound("clickSound");

    if (selectedWord.includes(letter)) {
        guessedLetters.push(letter);
    } else {
        wrongGuesses++;
        document.getElementById("wrong").innerText = "Wrong: " + wrongGuesses;

        if (wrongGuesses < hangmanStages.length) {
            document.getElementById("hangman").innerText = hangmanStages[wrongGuesses];
        }
    }

    displayWord();
    checkGame();
}

// 🏁 Check Game
function checkGame() {
    let won = true;

    for (let letter of selectedWord) {
        if (!guessedLetters.includes(letter)) {
            won = false;
            break;
        }
    }

    if (won) {
        score += 10;
        document.getElementById("message").innerText =
            "🎉 You Win! Score: " + score;

        playSound("winSound");
        saveHighScore();
        disableAllButtons();
    }

    if (wrongGuesses >= maxWrong) {
        document.getElementById("message").innerText =
            "💀 Game Over! Word: " + selectedWord;

        playSound("loseSound");
        disableAllButtons();
    }
}

// ❌ Disable All Buttons
function disableAllButtons() {
    document.querySelectorAll("#keyboard button").forEach(btn => {
        btn.disabled = true;
    });
}

// 💡 Hint
function giveHint() {
    let hiddenLetters = [];

    for (let letter of selectedWord) {
        if (!guessedLetters.includes(letter)) {
            hiddenLetters.push(letter);
        }
    }

    if (hiddenLetters.length > 0) {
        let randomLetter =
            hiddenLetters[Math.floor(Math.random() * hiddenLetters.length)];

        guessedLetters.push(randomLetter);

        document.querySelectorAll("#keyboard button").forEach(btn => {
            if (btn.innerText === randomLetter) {
                btn.disabled = true;
            }
        });

        displayWord();
        checkGame();
    }
}

// ✍️ Custom Game
function startCustomGame() {
    let word = prompt("Enter custom word (letters only):");

    if (word) {
        word = word.toLowerCase().replace(/[^a-z]/g, "");

        if (word.length > 0) {
            startGame(word);
        }
    }
}

// 👥 Multiplayer
function startMultiplayer() {
    let word = prompt("Player 1 Enter Word:");

    if (word) {
        word = word.toLowerCase().replace(/[^a-z]/g, "");

        if (word.length > 0) {
            startGame(word);
        }
    }
}

// 💾 High Score
function saveHighScore() {
    let high = localStorage.getItem("highScore") || 0;

    if (score > high) {
        localStorage.setItem("highScore", score);
    }
}

// 🏆 Show High Score
function showHighScore() {
    let high = localStorage.getItem("highScore") || 0;

    document.getElementById("highScore").innerText =
        "High Score: " + high;
}

// 🔄 Restart
function restartGame() {
    startGame();
}

// 🚀 Auto Start
startGame();