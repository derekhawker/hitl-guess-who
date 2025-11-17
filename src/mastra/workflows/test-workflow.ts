import { createWorkflow, createStep } from "@mastra/core/workflows";
import { z } from "zod";

const step1 = createStep({
    id: "step-1",
    inputSchema: z.object({
        number: z.number(),
    }),
    outputSchema: z.object({
        number: z.number(),
    }),
    resumeSchema: z.object({
        approved: z.boolean(),
    }),
    suspendSchema: z.object({
        reason: z.string(),
    }),
    execute: async ({ inputData, resumeData, suspend }) => {
        const { number } = inputData;
        const { approved } = resumeData ?? {};

        if (!approved) {
            return await suspend({
                reason: "Human approval required.",
            });
        }
        console.log("execute resumed", resumeData);
        return {
            number: approved ? 10 : 0,
        };
    },
});

const step2 = createStep({
    id: "step-2",
    inputSchema: z.object({
        number: z.number(),
    }),
    outputSchema: z.object({
        string: z.string(),
    }),
    execute: async ({ inputData }) => {
        const { number } = inputData;
        console.log("execute step2", inputData);
        return {
            string: (number * 10).toString(),
        };
    },
});

export const testWorkflow = createWorkflow({
    id: "test-workflow",
    inputSchema: z.object({
        number: z.number(),
    }),
    outputSchema: z.object({
        string: z.string(),
    }),
})
    .then(step1)
    .then(step2)
    .commit();
