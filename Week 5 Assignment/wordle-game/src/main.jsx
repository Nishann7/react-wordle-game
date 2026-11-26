
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Import the main game component
import App from "./App.jsx";

// Import our game styling
import "./styles.css";

// Render the Wordle game inside the HTML root element
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
