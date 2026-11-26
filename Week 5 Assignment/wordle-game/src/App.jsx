
import { useState, useEffect, useCallback } from "react";

import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";

import { WORDS, getRandomWord } from "./data/words";

// Main Wordle game component
function App() {
  // Random five-letter answer
  const [solutionWord, setSolutionWord] = useState(getRandomWord);

  // Letters currently being typed
  const [currentGuess, setCurrentGuess] = useState("");

  // Previously submitted guesses and their results
  const [pastGuesses, setPastGuesses] = useState([]);

  // Current game status: playing, won or lost
  const [gameStatus, setGameStatus] = useState("playing");

  // Stores colors for letters on the keyboard
  const [keyStatuses, setKeyStatuses] = useState({});

  // Check each letter and decide its color
  function checkGuess(guess) {
    const result = Array(5).fill("absent");
    const answerLetters = solutionWord.split("");
    const guessLetters = guess.split("");

    // First, identify letters in the correct position
    guessLetters.forEach((letter, index) => {
      if (letter === answerLetters[index]) {
        result[index] = "correct";
        answerLetters[index] = null;
      }
    });

    // Then, identify correct letters in the wrong position
    guessLetters.forEach((letter, index) => {
      if (result[index] !== "correct") {
        const foundIndex = answerLetters.indexOf(letter);

        if (foundIndex !== -1) {
          result[index] = "present";
          answerLetters[foundIndex] = null;
        }
      }
    });

    return result;
  }

  // Handle letter typing, Enter and Backspace
  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== "playing") return;

    if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      return;
    }

    if (key === "ENTER") {
      // A guess must contain exactly five letters
      if (currentGuess.length !== 5) {
        alert("Please enter five letters!");
        return;
      }

      // Check whether the word exists in our word list
      if (!WORDS.includes(currentGuess)) {
        alert("Word not found in the word list!");
        return;
      }

      const result = checkGuess(currentGuess);

      // Save the submitted guess and its colors
      setPastGuesses((previous) => [
        ...previous,
        { word: currentGuess, result }
      ]);

      // Update keyboard colors
      setKeyStatuses((previous) => {
        const updated = { ...previous };

        currentGuess.split("").forEach((letter, index) => {
          const newStatus = result[index];
          const oldStatus = updated[letter];

          // Keep the strongest color already earned
          if (
            !oldStatus ||
            newStatus === "correct" ||
            (newStatus === "present" && oldStatus === "absent")
          ) {
            updated[letter] = newStatus;
          }
        });

        return updated;
      });

      // Check if the player has guessed correctly
      if (currentGuess === solutionWord) {
        setGameStatus("won");
      } else if (pastGuesses.length === 5) {
        // Six incorrect guesses means game over
        setGameStatus("lost");
      }

      // Clear the current guess for the next row
      setCurrentGuess("");
      return;
    }

    // Accept only English letters and a maximum of five
    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key);
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  // Listen to physical keyboard presses
  useEffect(() => {
    function handleKeyboard(event) {
      if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handleKeyboard);

    // Remove the listener when the component is cleaned up
    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [handleKeyPress]);

  // Start a new game
  function restartGame() {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("playing");
    setKeyStatuses({});
  }

  return (
    <div className="app">
      <header>
        <h1>WORDLE</h1>
        <p>Guess the five-letter word!</p>
      </header>

      {/* Display the six-row game board */}
      <GameBoard
        guesses={pastGuesses}
        currentGuess={currentGuess}
      />

      {/* Display the on-screen keyboard */}
      <Keyboard
        onKeyPress={handleKeyPress}
        keyStatuses={keyStatuses}
      />

      {/* Display the win or loss message */}
      <GameModal
        status={gameStatus}
        solution={solutionWord}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
