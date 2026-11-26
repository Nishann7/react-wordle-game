
import Tile from "./Tile";

// One row contains five individual tiles
function Row({ guess = "", result = [] }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }).map((_, index) => (
        // Display one tile for each letter position
        <Tile
          key={index}
          letter={guess[index] || ""}
          status={result[index] || ""}
        />
      ))}
    </div>
  );
}

export default Row;
