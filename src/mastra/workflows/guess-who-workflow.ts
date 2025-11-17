import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const getUserGuess = createStep({
    id: "step-get-user-guess",
    inputSchema: z.object({}),
    outputSchema: z.object({
        correct: z.boolean(),
    }),
    resumeSchema: z.object({
        userPrompt: z.string(),
    }),
    suspendSchema: z.object({
        reason: z.string(),
    }),
    execute: async ({ resumeData, suspend, mastra }) => {
        const { userPrompt = "" } = resumeData ?? {};
        const agent = mastra.getAgent("guessWhoAgent");
        if (!agent) {
            throw new Error("Guess Who agent not found");
        }
        if (!userPrompt) {
            return { correct: false };
        }

        const response = await agent.stream([
            {
                role: "user",
                content: userPrompt,
            },
        ]);
        if ((await response.text).toLowerCase() === "yes") {
            return await suspend({
                reason: "Nope. Try again.",
            });
        }

        return {
            correct: (await response.text).toLowerCase() === "yes",
        };
    },
});

const guessWhoWorkflow = createWorkflow({
    id: "guess-who-workflow",
    inputSchema: z.object({}),
    outputSchema: z.object({
        correct: z.boolean(),
    }),
}).dountil(getUserGuess, async ({ getStepResult, iterationCount }) => iterationCount >= 3);

guessWhoWorkflow.commit();

export { guessWhoWorkflow };
