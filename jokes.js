// jokes.js - Data source and generation algorithms for Lukas's Dad Jokes

// Base placeholders for standard and Lukas-ified modes
export const defaultPlaceholders = {
  subject: "a programmer",
  subjectPlural: "programmers",
  pronoun: "they",
  pronounCapital: "They",
  possessive: "their",
  toBe: "are",
  heShe: "they",
  manWoman: "programmer"
};

export const lukasPlaceholders = {
  subject: "Lukas",
  subjectPlural: "Lukas and his clones",
  pronoun: "he",
  pronounCapital: "He",
  possessive: "his",
  toBe: "is",
  heShe: "he",
  manWoman: "Lukas"
};

// 1. Curated Classic Dad Jokes (with developer & Lukas twists)
export const classicJokes = [
  {
    setup: "Why did {subject} get fired from {possessive} keyboard factory?",
    punchline: "Because {pronoun} wasn't putting in enough shifts!",
    tags: ["work", "keyboard"]
  },
  {
    setup: "Why do {subjectPlural} prefer dark mode?",
    punchline: "Because light attracts bugs!",
    tags: ["ui", "programming"]
  },
  {
    setup: "How many programmers does it take to change a light bulb?",
    punchline: "None. That's a hardware problem!",
    tags: ["classic", "hardware"]
  },
  {
    setup: "Why did {subject} get kicked out of the coffee shop?",
    punchline: "For trying to Java-script {possessive} order!",
    tags: ["coffee", "javascript"]
  },
  {
    setup: "Why does {subject} wear glasses?",
    punchline: "Because {pronoun} can't C#!",
    tags: ["programming", "csharp"]
  },
  {
    setup: "What is {subject}'s favorite hangout place?",
    punchline: "The Foo Bar!",
    tags: ["classic", "foobar"]
  },
  {
    setup: "Why did {subject} leave {possessive} job as a developer?",
    punchline: "Because {pronoun} didn't get arrays!",
    tags: ["salary", "arrays"]
  },
  {
    setup: "What is a server's favorite food group?",
    punchline: "Micro-chips!",
    tags: ["hardware"]
  },
  {
    setup: "Why did {subject} go broke?",
    punchline: "Because {pronoun} used up all {possessive} cache!",
    tags: ["finance", "performance"]
  },
  {
    setup: "Why was the database administrator sad?",
    punchline: "Because {pronoun} had too many relations, but no index!",
    tags: ["database"]
  },
  {
    setup: "What do you call a programmer who doesn't comment {possessive} code?",
    punchline: "A developer who has nothing to say!",
    tags: ["code"]
  },
  {
    setup: "Why did {subject} refuse to play hide and seek?",
    punchline: "Because good developers are hard to find, but {pronoun} {toBe} always in the git history!",
    tags: ["git"]
  },
  {
    setup: "How does {subject} make a cup of coffee?",
    punchline: "By doing a clean install of beans, then running a grind process!",
    tags: ["coffee"]
  },
  {
    setup: "Why did {subject} refuse to use the elevator?",
    punchline: "Because {pronoun} preferred to scale vertically!",
    tags: ["architecture"]
  },
  {
    setup: "What's {subject}'s favorite type of music?",
    punchline: "Algorhythm & Blues!",
    tags: ["music", "algorithms"]
  },
  {
    setup: "What do you call {subject} when {pronoun} {toBe} cold?",
    punchline: "A frozen background process!",
    tags: ["system"]
  },
  {
    setup: "Why does {subject} love git merge?",
    punchline: "Because it's the only time {pronoun} gets to resolve conflict without talking to people!",
    tags: ["git"]
  },
  {
    setup: "Where does {subject} store {possessive} digital keys?",
    punchline: "Under the Virtual Door-Mat!",
    tags: ["security"]
  },
  {
    setup: "Why did the function break up with the variable?",
    punchline: "Because it felt like it was constantly being passed around!",
    tags: ["code"]
  },
  {
    setup: "What did the HTML tag say to the CSS stylesheet?",
    punchline: "\"I like your style!\"",
    tags: ["html", "css"]
  },
  {
    setup: "Why was {subject} crying at the office?",
    punchline: "There were just too many git branches, and {pronoun} couldn't find {possessive} roots!",
    tags: ["git"]
  },
  {
    setup: "How does {subject} escape a bad conversation?",
    punchline: "Ctrl + Alt + Del!",
    tags: ["life"]
  },
  {
    setup: "Why did the Docker container get arrested?",
    punchline: "For containing too many microservices without a permit!",
    tags: ["devops"]
  },
  {
    setup: "Why did {subject} throw {possessive} watch out the window?",
    punchline: "To see time fly... synchronously!",
    tags: ["javascript"]
  },
  {
    setup: "Why did the cookie go to the hospital?",
    punchline: "Because it was feeling a bit crumbly after too many tracking requests!",
    tags: ["web"]
  }
];

// Lukas-Specific Leaving/Farewell Jokes (Bakes in special inside jokes)
export const farewellJokes = [
  {
    setup: "Why is Lukas leaving us?",
    punchline: "Because he wanted to check out a new branch, and git commit to a different repository!",
    tags: ["lukas", "farewell"]
  },
  {
    setup: "What is Lukas's plan for his first day at his new job?",
    punchline: "Run `git clone` on the coffee machine and `npm install` some new office friends!",
    tags: ["lukas", "coffee"]
  },
  {
    setup: "Why is the office temperature dropping today?",
    punchline: "Because our coolest hot-fix deployment guy (Lukas) is packing up his local storage!",
    tags: ["lukas"]
  },
  {
    setup: "How do we know Lukas will do great in his next role?",
    punchline: "He's already fully optimized for high-performance dad jokes and low-latency code!",
    tags: ["lukas"]
  },
  {
    setup: "What is the team's biggest merge conflict today?",
    punchline: "Trying to pull Lukas out of our daily standup meeting configuration!",
    tags: ["lukas", "farewell"]
  },
  {
    setup: "Why did Lukas create a backup of his coffee mug?",
    punchline: "In case his new workspace doesn't support the 'caffeine' dependency!",
    tags: ["lukas", "coffee"]
  },
  {
    setup: "How does Lukas say goodbye?",
    punchline: "return 0; // Exit with no errors!",
    tags: ["lukas", "code"]
  }
];

// 2. JonInAsia Formula Generator Data
// Formula: Select word -> Deconstruct -> Build setup by describing clues -> Punchline is deconstructed word
export const formulaWords = [
  {
    word: "African",
    breakdown: "A-Free-Can",
    clues: [
      "a single letter 'A'",
      "something that costs absolutely zero dollars",
      "a metal container of baked beans"
    ],
    location: "in the continent of Africa"
  },
  {
    word: "Amsterdam",
    breakdown: "Ham-Stir-Dam",
    clues: [
      "a slice of cured pork",
      "the act of mixing tea with a spoon",
      "a giant wall blocking a river"
    ],
    location: "in the capital of the Netherlands"
  },
  {
    word: "Germany",
    breakdown: "Germ-Many",
    clues: [
      "a microscopic bacteria that makes you sick",
      "an absolute ton of items"
    ],
    location: "in Berlin"
  },
  {
    word: "Intense",
    breakdown: "In-Tents",
    clues: [
      "located inside",
      "several triangular canvas camping shelters"
    ],
    location: "when camping in the forest"
  },
  {
    word: "Decide",
    breakdown: "Dee-Side",
    clues: [
      "the fourth letter of the alphabet",
      "the outer edge of a coin"
    ],
    location: "when making a difficult choice"
  },
  {
    word: "Syndrome",
    breakdown: "Sin-Drome",
    clues: [
      "a bad deed or immoral act",
      "a large sports dome or stadium"
    ],
    location: "when diagnosing a medical condition"
  },
  {
    word: "Understand",
    breakdown: "Under-Stand",
    clues: [
      "directly beneath the floorboards",
      "to rise to your feet"
    ],
    location: "when you finally get the concept"
  },
  {
    word: "Lukas",
    breakdown: "Loo-Kiss",
    clues: [
      "a British public restroom",
      "a sweet, romantic peck on the cheek"
    ],
    location: "when bidding farewell to our favorite colleague"
  },
  {
    word: "Software",
    breakdown: "Soft-Wear",
    clues: [
      "extremely fluffy and squishy",
      "the act of putting on a coat"
    ],
    location: "when writing code for a living"
  },
  {
    word: "Hardware",
    breakdown: "Hard-Wear",
    clues: [
      "stiff and solid as a rock",
      "to show off some clothes on your body"
    ],
    location: "when building physical computers"
  },
  {
    word: "Keyboard",
    breakdown: "Key-Board",
    clues: [
      "a small metal tool that unlocks a door",
      "a flat piece of wooden plank"
    ],
    location: "when typing out long emails"
  },
  {
    word: "Internet",
    breakdown: "Inner-Net",
    clues: [
      "deep inside the center of your body",
      "a mesh fabric used for catching fish"
    ],
    location: "when surfing the world wide web"
  },
  {
    word: "Computer",
    breakdown: "Come-Pewter",
    clues: [
      "to travel and arrive here",
      "a gray alloy metal used for old mugs"
    ],
    location: "when running a compiler"
  },
  {
    word: "Outstanding",
    breakdown: "Out-Standing",
    clues: [
      "located outside in the rain",
      "remaining upright on your feet"
    ],
    location: "when you do an incredibly good job"
  },
  {
    word: "Understandable",
    breakdown: "Under-Stand-A-Bull",
    clues: [
      "beneath the surface of the earth",
      "to get up from a chair",
      "the first letter of the alphabet",
      "an aggressive male cow"
    ],
    location: "when a situation makes total sense"
  },
  {
    word: "Parameter",
    breakdown: "Pear-Ah-Meter",
    clues: [
      "a sweet green orchard fruit",
      "an exclamation of surprise like 'Aha!'",
      "a ticking parking device or measuring stick"
    ],
    location: "when defining a function's arguments"
  },
  {
    word: "Database",
    breakdown: "Data-Base",
    clues: [
      "a set of facts and statistics",
      "the heavy bottom foundation of a column"
    ],
    location: "when storing user accounts"
  },
  {
    word: "Developer",
    breakdown: "Dee-Velope-Her",
    clues: [
      "the musical note or letter D",
      "to wrap a gift in paper",
      "that female person over there"
    ],
    location: "when building a web application"
  },
  {
    word: "Microphone",
    breakdown: "My-Crow-Phone",
    clues: [
      "belonging to me personally",
      "a noisy black scavenger bird",
      "a handheld device for calling people"
    ],
    location: "when giving a speech at a leaving party"
  },
  {
    word: "Monitor",
    breakdown: "Mon-It-Or",
    clues: [
      "short for Monday",
      "the pronoun for a random object",
      "a conjunction representing a choice"
    ],
    location: "when staring at a glowing screen"
  }
];

// Helper to replace template brackets with appropriate placeholders
export function formatJokeText(joke, isLukasified) {
  const p = isLukasified ? lukasPlaceholders : defaultPlaceholders;
  
  let setup = joke.setup;
  let punchline = joke.punchline;

  const replaceMap = {
    "{subject}": p.subject,
    "{subjectPlural}": p.subjectPlural,
    "{pronoun}": p.pronoun,
    "{pronounCapital}": p.pronounCapital,
    "{possessive}": p.possessive,
    "{toBe}": p.toBe,
    "{heShe}": p.heShe,
    "{manWoman}": p.manWoman
  };

  for (const [key, value] of Object.entries(replaceMap)) {
    setup = setup.replaceAll(key, value);
    punchline = punchline.replaceAll(key, value);
  }

  return { setup, punchline };
}

// Algoritmically generates a joke based on the JonInAsia deconstructive formula
export function generateFormulaJoke(isLukasified) {
  const item = formulaWords[Math.floor(Math.random() * formulaWords.length)];
  
  // Format the clues together in a ridiculous sentence
  // E.g., "What do you call a tin of peas (clue 1) that is won in a contest (clue 2) in The Congo (location)?"
  let setup = "";
  const sub = isLukasified ? "Lukas" : "you";
  const verb = isLukasified ? "finds" : "find";
  
  if (item.clues.length === 2) {
    setup = `What do ${isLukasified ? 'does Lukas' : 'you'} call ${item.clues[0]} that merges with ${item.clues[1]} ${item.location}?`;
  } else if (item.clues.length === 3) {
    setup = `What do ${isLukasified ? 'does Lukas' : 'you'} call ${item.clues[0]} that is ${item.clues[1]} while next to ${item.clues[2]} ${item.location}?`;
  } else if (item.clues.length === 4) {
    setup = `What do ${isLukasified ? 'does Lukas' : 'you'} call ${item.clues[0]} that wants to ${item.clues[1]} with ${item.clues[2]} and ${item.clues[3]} ${item.location}?`;
  } else {
    setup = `What do ${isLukasified ? 'does Lukas' : 'you'} call ${item.clues[0]} ${item.location}?`;
  }

  const punchline = `${item.breakdown}!`;

  return { setup, punchline, isFormula: true, word: item.word };
}
