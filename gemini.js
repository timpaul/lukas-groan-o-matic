// gemini.js - Direct client-side fetch integration for Google Gemini API

/**
 * Generates a dad joke using Gemini 2.5 Flash.
 * Uses structured JSON output to return setup and punchline.
 * 
 * @param {string} apiKey - The user's Gemini API key.
 * @param {string} topic - Optional topic to influence the joke (e.g. 'coffee', 'databases').
 * @param {boolean} isLukasified - Whether to include Lukas in the joke.
 * @returns {Promise<{setup: string, punchline: string}>}
 */
export async function generateGeminiDadJoke(apiKey, topic = "", isLukasified = false) {
  if (!apiKey) {
    throw new Error("API Key is required to use AI Mode.");
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  // Build the system instructions and guidelines
  const topicInstruction = topic 
    ? `The joke MUST be themed around or related to the topic: "${topic}".` 
    : "Choose a random topic, preferably related to software engineering, office life, computers, coffee, or general dad joke tropes.";

  const lukasInstruction = isLukasified
    ? "Lukas (our colleague who is leaving the company and always makes terrible jokes) MUST be the main subject of the setup or referenced in a funny way. Make sure to paint him as a developer who loves coffee, makes bad puns, or writes funny code."
    : "The subject can be a general programmer, a dad, or a generic person.";

  const promptText = `
You are a terrible Dad Joke Generator. Your specialty is generating extremely cheesy, eye-roll-inducing dad jokes, particularly using the "JonInAsia" formula:

THE JONINASIA FORMULA:
1. Select a 3-4 syllable word (e.g. "African", "Germany", "Understand", "Caffeine", "Internet").
2. Deconstruct the word into puns/homophones (e.g., "African" -> "A-Free-Can", "Germany" -> "Germ-Many", "Caffeine" -> "Caf-Feen", "Software" -> "Soft-Wear").
3. Create a convoluted setup that describes the constituent parts of the pun in order, leading the listener to answer with the pun word.
4. The punchline must be the deconstructed word with hyphens, followed by an exclamation mark.

Example 1:
Setup: "What do you call a tin of beans [a can] that was free [free] in Berlin [Germany]?"
Punchline: "A-Free-Can!"

Example 2 (Lukas-ified):
Setup: "What does Lukas call fluffy comfortable socks [soft wear] when he is building web applications [software]?"
Punchline: "Soft-Wear!"

GUIDELINES:
- ${topicInstruction}
- ${lukasInstruction}
- The joke must feel authentic to a "terrible dad joke" style (wordplay, double meanings, puns).
- If the pun word is related to software development or tech, that is even better!
- Keep the setup relatively short, but descriptive. Keep it funny!
- Do not repeat the examples. Be creative.

RESPONSE FORMAT:
You MUST respond with a single JSON object. Do not wrap it in markdown code blocks. Use this exact schema:
{
  "setup": "The setup question of the dad joke",
  "punchline": "The deconstructed punchline word with hyphens (e.g., 'Word-Play!')"
}
`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: promptText }]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData.error?.message || `HTTP ${response.status} Error`;
      throw new Error(`Gemini API Error: ${errMsg}`);
    }

    const data = await response.json();
    
    if (!data.candidates?.[0]?.content?.parts?.[0]?.text) {
      throw new Error("Invalid response format received from Gemini API.");
    }

    const textResponse = data.candidates[0].content.parts[0].text.trim();
    const jokeJson = JSON.parse(textResponse);

    if (!jokeJson.setup || !jokeJson.punchline) {
      throw new Error("Response JSON is missing setup or punchline fields.");
    }

    return jokeJson;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw error;
  }
}
