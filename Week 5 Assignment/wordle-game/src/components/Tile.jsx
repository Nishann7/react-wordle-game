
function Tile({ letter, status }) {
  // Choose the tile color based on the letter's status
  // correct = green, present = yellow, absent = gray
  let tileClass = "";

  if (status === "correct") {
    tileClass = "correct";
  } else if (status === "present") {
    tileClass = "present";
  } else if (status === "absent") {
    tileClass = "absent";
  }

  return (
    // This div displays one letter inside a square
    <div className={`tile ${tileClass}`}>
      {letter}
    </div>
  );
}

// Allow other components to use this Tile component
export default Tile;
