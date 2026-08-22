// Profanity & Offensive Words Filter for GGCoach Peru

const OFFENSIVE_WORDS = [
  "ctm",
  "conchatumadre",
  "concha de tu madre",
  "tmr",
  "puta",
  "puto",
  "pendejo",
  "mierda",
  "maricon",
  "cabron",
  "maldito",
  "estupido",
  "imbecil",
  "tarao",
  "tarado",
  "basura",
  "crap",
  "fuck",
  "bitch",
  "asshole",
  "bastard",
  "idiota",
  "malparido",
  "hijo de puta",
];

/**
 * Checks if a given text contains offensive or inappropriate words.
 * @param {string} text 
 * @returns {boolean} true if offensive words are found
 */
export function containsOffensiveWords(text) {
  if (!text || typeof text !== "string") return false;
  const lowerText = text.toLowerCase();
  
  return OFFENSIVE_WORDS.some((word) => {
    // Regex to match whole words or common gaming slurs
    const regex = new RegExp(`\\b${word}\\b`, "i");
    return regex.test(lowerText) || lowerText.includes(word);
  });
}
