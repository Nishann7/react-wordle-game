
function GameModal({ status, solution, onRestart }) {
  // Do not display the modal while the game is running
  if (status === "playing") return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>
          {status === "won" ? "You Won! 🎉" : "Game Over!"}
        </h2>

        <p>The correct word was: {solution}</p>

        {/* Restart the game when the button is clicked */}
        <button onClick={onRestart}>Play Again</button>
      </div>
    </div>
  );
}

export default GameModal;
