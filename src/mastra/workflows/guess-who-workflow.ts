import { createWorkflow, createStep } from "@mastra/core/workflows";
import { z } from "zod";
import chalk from "chalk";

// TODO: create a huge list. PIck one at random
const historicalFigures = [
    "Cleopatra VII",
    "Julius Caesar",
    "Queen Elizabeth I",
    "Napoleon Bonaparte",
    "George Washington",
    "Abraham Lincoln",
    "Mahatma Gandhi",
    "Nelson Mandela",
    "Martin Luther King Jr.",
    "Winston Churchill",
    "Adolf Hitler",
    "Marie Curie",
    "Albert Einstein",
    "Thomas Edison",
    "Leonardo da Vinci",
    "William Shakespeare",
    "Jane Austen",
    "Frida Kahlo",
    "Harriet Tubman",
    "Susan B. Anthony",
    "Rosa Parks",
    "Amelia Earhart",
    "Helen Keller",
    "Virginia Woolf",
    "Pablo Picasso",
    "Salvador Dalí",
    "Sigmund Freud",
    "Carl Jung",
    "Virginia Apgar",
    "Elizabeth Blackwell",
    "Florence Nightingale",
    "Ada Lovelace",
    "Mary Shelley",
    "Lewis Carroll",
    "J.R.R. Tolkien",
    "Agatha Christie",
    "Roald Dahl",
    "Mark Twain",
    "Ernest Hemingway",
    "Virginia Apgar",
    "Sally Ride",
    "Mae Jemison",
    "Malala Yousafzai",
    "Nelson Mandela",
    "Desmond Tutu",
    "Mother Teresa",
    "Greta Thunberg",
    "Barack Obama",
    "Michelle Obama",
    "Oprah Winfrey",
    "Beyoncé",
    "LeBron James",
    "Lionel Messi",
    "Cristiano Ronaldo",
    "Serena Williams",
    "Roger Federer",
    "Michael Jordan",
    "Usain Bolt",
    "Simone Biles",
    "Kevin Durant",
    "Stephen Curry",
    "Tom Brady",
    "Billie Jean King",
    "Arthur Ashe",
    "Wilma Rudolph",
    "Jackie Joyner-Kersee",
    "Muhammad Ali",
    "Malcolm X",
    "Marcus Garvey",
    "Booker T. Washington",
    "Frederick Douglass",
    "Sojourner Truth",
    "Harriet Jacobs",
    "Olaudah Equiano",
    "Mary Prince",
    "Phillis Wheatley",
    "David Walker",
    "Nat Turner",
    "John Brown",
    "Elizabeth Freeman",
    "Martha Washington",
    "Abigail Adams",
    "Pocahontas",
    "Squanto",
    "Sitting Bull",
    "Geronimo",
    "Tecumseh",
    "Crazy Horse",
    "Brigham Young",
    "Buffalo Bill Cody",
    "Annie Oakley",
    "Dolly Madison",
    "Hatshepsut",
    "Zenobia",
    "Shajarat al-Durr",
    "Empress Wu Zetian",
    "Bibi Khanym Mosque Architect's Wife (unknown)",
    "Asma bint Abu Bakr",
    "Hua Mulan",
    "Leizu (legendary Chinese inventor and creator of silk production)",
    "Zenobia",
    "Queen Kalka (leader of the Merkits, a Mongol tribe)",
    "Ban Zhao",
    "Sejo of Joseon",
    "Wang Zhen (Chinese politician during Yuan Dynasty)",
    "Empress Dowager Cixi",
    "Wu Zetian (Emperor of China)",
    "Hatshepsut (Pharaoh of Egypt)",
    "Shajarat al-Durr (Mamluk Sultaness in Egypt)",
    "Zenobia (Queen of Palmyra)",
    "Empress Dowager Cixi (Chinese ruler during the late Qing Dynasty)",
    "Leizu (legendary Chinese inventor and creator of silk production)",
    "Wang Zhaojun (Chinese princess and diplomat)",
    "Hua Mulan (legendary Chinese heroine who disguised herself as a man to take her father's place in the army)",
    "Asma bint Abu Bakr (Arab poet and wife of the Prophet Muhammad)",
    "Bibi Khanym Mosque Architect's Wife (unknown, but an influential figure during Timurid Empire)",
    "Zenobia (Queen of Palmyra)",
    "Queen Seondeok (King of Silla, South Korea)",
    "Zenobia (Queen of Palmyra)",
    "Cleopatra VII (Pharaoh of Egypt)",
    "Shajarat al-Durr (Mamluk Sultaness in Egypt)",
    "Zenobia (Queen of Palmyra)",
    "Empress Dowager Cixi (Chinese ruler during the late Qing Dynasty)",
    "Leizu (legendary Chinese inventor and creator of silk production)",
    "Wang Zhaojun (Chinese princess and diplomat)",
    "Hua Mulan (legendary Chinese heroine who disguised herself as a man to take her father's place in the army)",
    "Asma bint Abu Bakr (Arab poet and wife of the Prophet Muhammad)",
    "Bibi Khanym Mosque Architect's Wife (unknown, but an influential figure during Timurid Empire)",
    "Zenobia (Queen of Palmyra)",
    "Queen Seondeok (King of Silla, South Korea)",
    "Zenobia (Queen of Palmyra)",
    "Cleopatra VII (Pharaoh of Egypt)",
    "Shajarat al-Durr (Mamluk Sultaness in Egypt)",
    "Zenobia (Queen of Palmyra)",
    "Empress Dowager Cixi (Chinese ruler during the late Qing Dynasty)",
    "Leizu (legendary Chinese inventor and creator of silk production)",
    "Wang Zhaojun (Chinese princess and diplomat)",
    "Hua Mulan (legendary Chinese heroine who disguised herself as a man to take her father's place in the army)",
    "Asma bint Abu Bakr (Arab poet and wife of the Prophet Muhammad)",
    "Bibi Khanym Mosque Architect's Wife (unknown, but an influential figure during Timurid Empire)",
];

const stepInitializeGuessWho = createStep({
    outputSchema: z.object({
        historicalFigure: z.string(),
        description: z.string(),
    }),
    execute: async ({ mastra, bail }) => {
        const agent = mastra.getAgent("guessWhoAgent");
        if (!agent) bail("unable to connect to agent");

        // colorize output with chalk

        console.log(chalk.cyan("Give me a sec. Picking a random historical figure"));
        const response = await agent.generate(
            `
            Random Seed:${Math.random()}
            Generate a random historical figure. they should be somewhat well-known. Start by deciding on a random time period. Then pick a random location. Find your historical figure using those parameters. `,
            {
                modelSettings: { temperature: 2 },
                structuredOutput: {
                    schema: z.object({ historicalFigure: z.string(), description: z.string() }),
                },
            },
        );
        if (!(await response.object.historicalFigure)) bail("Unable to create a historical figure");

        console.log(chalk.cyan("Got it! OK, I'm thinking of a historical figure. Try and guess who"));
        console.debug("execute", await response.text);
        console.debug("The user will try to guess: ", response.object);
        return {
            historicalFigure: response.object.historicalFigure,
            description: response.object.description,
        };
    },
});

const stepUserGuessLoop = createStep({
    id: "step-user-guess-loop",
    inputSchema: z.object({
        historicalFigure: z.string(),
        description: z.string(),

        isCorrect: z.boolean(),
        numberOfGuesses: z.number(),
        previousGuesses: z.array(z.string()),
    }),
    outputSchema: z.object({
        historicalFigure: z.string(),
        description: z.string(),
        isCorrect: z.boolean(),
        numberOfGuesses: z.number(),
        previousGuesses: z.array(z.string()),
    }),
    resumeSchema: z.object({
        userGuess: z.string(),
    }),
    suspendSchema: z.object({
        reason: z.string(),
    }),
    execute: async ({ inputData, resumeData, suspend, mastra }) => {
        const { numberOfGuesses = 0, previousGuesses = [], historicalFigure, description } = inputData;
        const { userGuess = "" } = resumeData ?? {};

        if (!userGuess.trim()) {
            return await suspend({
                reason: "Enter a guess.",
            });
        }

        const agent = mastra.getAgent("guessWhoAgent");
        if (!agent) throw new Error("Agent not found");
        const response = await agent.generate(
            { role: "user", content: `${userGuess}.` },
            {
                system: `
  You are a part of a game where the user tries to guess a historical figure.
  Number of user guesses: ${numberOfGuesses}
  Historical Figure: ${historicalFigure}
  Description: ${description}
  The user is going to try to figure out the historical figure. They win if they guess the name. Otherwise they will try to find it out by asking information about the historical figure like where they lived, or what they looked like or their interests. If it it a guess you need to confirm the guess was correct by setting the 'isUserCorrect' flag to true.
  
  Be brief and to the point. You want to make it challenging. If a question is too general, ask them to ask a more specific question. Never reveal the chosen historical figure's name unless the user guessed it correctly!
  it's ok to provide a subtle hint when the user is getting close. Like if the user asks if they're british, or lived in within a century it's ok to confirm. They need to put in some work. Like if the user asks you when they lived, you can tell them you can only answer specific questions. But if they ask you if they lived in Asia, it's ok to confirm, but don't provide any extra hints like the exact country or city.
   
   If the user says they give up, you should return the correct answer in the response and a flag indicating that they gave up.
  They might not always know the full name. Like Ludwig van Beethoven. Guessing Beethoven is fine. Use your judgement. NEVER REVEAL THE HISTORICAL FIGURE in your responses except t confirm they guessed correctly.
  
      `,
                structuredOutput: {
                    schema: z.object({
                        isUserCorrect: z.boolean().describe("True if the user guessed correctly."),
                        response: z.string().optional(),
                        userHasGivenUp: z.boolean().describe("Set to true if the user gave up"),
                    }),
                },
            },
        );
        console.debug("execute", response.object);

        if (!response.object.isUserCorrect && !response.object.userHasGivenUp) {
            console.log(chalk.cyan(response.object.response || "Nope. Try again"));
        }

        return {
            historicalFigure,
            description,
            isCorrect: response.object.isUserCorrect,
            userGaveUp: response.object.userHasGivenUp,
            numberOfGuesses: numberOfGuesses + 1,
            previousGuesses: [...previousGuesses, userGuess],
        };
    },
});

export const guessWhoWorkflow = createWorkflow({
    id: "test-workflow",
    inputSchema: z.object({
        isCorrect: z.boolean(),
        numberOfGuesses: z.number(),
        previousGuesses: z.array(z.string()),
    }),
    outputSchema: z.object({
        numberOfGuesses: z.number(),
        previousGuesses: z.array(z.string()),
    }),
})
    .then(stepInitializeGuessWho)
    .dountil(stepUserGuessLoop, async ({ iterationCount, inputData, ...rest }) => {
        return inputData.isCorrect || inputData.userGaveUp;
    })
    .commit();
