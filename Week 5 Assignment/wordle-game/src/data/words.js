
 // List of possible five-letter words for our game
export const WORDS = [
  "APPLE",
  "BRAIN",
  "CHAIR",
  "DREAM",
  "EARTH",
  "FLAME",
  "GRAPE",
  "HOUSE",
  "JUICE",
  "KNIFE",
  "LEMON",
  "MONEY",
  "NIGHT",
  "OCEAN",
  "PLANT",
  "QUEEN",
  "RIVER",
  "SMILE",
  "TABLE",
  "WATER",
  "WORLD",
  "TRAIN",
  "MUSIC",
  "LIGHT",
  "CLOUD"
];

// Select one random word from the list
export const getRandomWord = () => {
  // Math.random() generates a random decimal number
  // Math.floor() removes the decimal part
  const randomIndex = Math.floor(Math.random() * WORDS.length);

  // Return the randomly selected word
  return WORDS[randomIndex];
};
