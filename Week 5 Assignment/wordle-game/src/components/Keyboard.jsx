
const keyboardRows = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

// On-screen keyboard component
function Keyboard({ onKeyPress, keyStatuses }) {
  return (
    <div className="keyboard">
      {keyboardRows.map((row, index) => (
        <div className="keyboard-row" key={index}>
          {index === 2 && (
            // Enter submits the current guess
            <button onClick={() => onKeyPress("ENTER")}>
              ENTER
            </button>
          )}

          {row.split("").map((letter) => (
            // Each button represents one keyboard letter
            <button
              key={letter}
              className={keyStatuses[letter] || ""}
              onClick={() => onKeyPress(letter)}
            >
              {letter}
            </button>
          ))}

          {index === 2 && (
            // Backspace removes the last typed letter
            <button onClick={() => onKeyPress("BACKSPACE")}>
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;
