const wordBank = [
  { word: "GREEN", hint: "Color of leaves & nature" },
  { word: "MINT", hint: "Fresh herb or candy flavor" },
  { word: "PEPPER", hint: "Spicy vegetable or seasoning" },
  { word: "CLOVER", hint: "Three-leaf plant, lucky if four" },
  { word: "FOREST", hint: "Large area with many trees" },
  { word: "OLIVE", hint: "Small green fruit or oil" },
  { word: "BAMBOO", hint: "Fast-growing plant, panda food" },
  { word: "SALAD", hint: "Healthy mix of greens" }
];

let currentWordObj = null;
let currentWord = "";
let guessedLetters = [];
let wrongLetters = [];
let maxAttempts = 6;

const wordDisplay = document.getElementById("wordDisplay");
const wrongLettersList = document.getElementById("wrongLettersList");
const attemptsLeftSpan = document.getElementById("attemptsLeft");
const messageDiv = document.getElementById("message");
const letterInput = document.getElementById("letterInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");
const hintTextSpan = document.getElementById("hintText");

function pickRandomWord() {
  const randomIndex = Math.floor(Math.random() * wordBank.length);
  currentWordObj = wordBank[randomIndex];
  currentWord = currentWordObj.word.toUpperCase();
  hintTextSpan.textContent = currentWordObj.hint;
}

function updateWordDisplay() {
  let displayHtml = "";
  for (let letter of currentWord) {
    if (guessedLetters.includes(letter)) {
      displayHtml += `<span style="color:#2e7d32;">${letter}</span> `;
    } else {
      displayHtml += `_ `;
    }
  }
  wordDisplay.innerHTML = displayHtml.trim();
}

function updateWrongLetters() {
  wrongLettersList.textContent = wrongLetters.join(", ");
  attemptsLeftSpan.textContent = maxAttempts - wrongLetters.length;
}

function checkWinLose() {
  const allGuessed = currentWord.split("").every(letter => guessedLetters.includes(letter));
  if (allGuessed) {
    messageDiv.innerHTML = "🎉 YOU WIN! Perfect guess! 🌿";
    messageDiv.style.color = "#1b5e20";
    guessBtn.disabled = true;
    letterInput.disabled = true;
    return true;
  }
  if (wrongLetters.length >= maxAttempts) {
    messageDiv.innerHTML = `💀 GAME OVER! The word was "${currentWord}". Start a new game.`;
    messageDiv.style.color = "#b71c1c";
    guessBtn.disabled = true;
    letterInput.disabled = true;
    return true;
  }
  return false;
}

function handleGuess() {
  let guess = letterInput.value.trim().toUpperCase();
  if (!guess || guess.length !== 1 || !/[A-Z]/i.test(guess)) {
    messageDiv.innerHTML = "⚠️ Please enter a single letter (A-Z)";
    return;
  }
  
  if (guessedLetters.includes(guess) || wrongLetters.includes(guess)) {
    messageDiv.innerHTML = "⏳ You already guessed that letter!";
    return;
  }
  
  if (currentWord.includes(guess)) {
    guessedLetters.push(guess);
    messageDiv.innerHTML = "✅ Correct! Nice one.";
    messageDiv.style.color = "#2e7d32";
  } else {
    wrongLetters.push(guess);
    messageDiv.innerHTML = "❌ Wrong letter! Try again.";
    messageDiv.style.color = "#c62828";
  }
  
  updateWordDisplay();
  updateWrongLetters();
  
  const gameEnded = checkWinLose();
  if (!gameEnded) {
    letterInput.value = "";
    letterInput.focus();
  } else {
    letterInput.disabled = true;
    guessBtn.disabled = true;
  }
}

function resetGame() {
  pickRandomWord();
  guessedLetters = [];
  wrongLetters = [];
  messageDiv.innerHTML = "✨ New game! Guess the green-themed word ✨";
  messageDiv.style.color = "#2e7d32";
  letterInput.disabled = false;
  guessBtn.disabled = false;
  letterInput.value = "";
  updateWordDisplay();
  updateWrongLetters();
  letterInput.focus();
}

// Event listeners
guessBtn.addEventListener("click", handleGuess);
resetBtn.addEventListener("click", resetGame);
letterInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleGuess();
});

// Initialize game
resetGame();