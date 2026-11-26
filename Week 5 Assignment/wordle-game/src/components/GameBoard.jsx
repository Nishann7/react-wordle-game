
import Row from "./Row";

// Display six rows with five tiles in each row
function GameBoard({ guesses, currentGuess }) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }).map((_, index) => {
        // Check whether this row has already been submitted
        const submittedGuess = guesses[index];

        // Show the current letters in the active row
        const isCurrentRow = index === guesses.length;

        return (
          <Row
            key={index}
            guess={
              submittedGuess
                ? submittedGuess.word
                : isCurrentRow
                ? currentGuess
                : ""
            }
            result={submittedGuess ? submittedGuess.result : []}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
