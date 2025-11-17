import { createWorkflow, createStep } from "@mastra/core/workflows";
import { z } from "zod";

// const step1 = createStep({
//     id: "step-1",
//     inputSchema: z.object({
//         userEmail: z.string(),
//     }),
//     outputSchema: z.object({
//         output: z.string(),
//     }),
//     resumeSchema: z.object({
//         approved: z.boolean(),
//     }),
//     suspendSchema: z.object({
//         reason: z.string(),
//     }),
//     execute: async ({ inputData, resumeData, suspend, bail }) => {
//         const { userEmail } = inputData;
//         const { approved } = resumeData ?? {};
//
//         if (approved === false) {
//             return bail({
//                 reason: "User rejected the request.",
//             });
//         }
//
//         console.log("execute1");
//         if (!approved) {
//             return await suspend({
//                 reason: "Human approval required.",
//             });
//         }
//
//         console.log("execute2");
//         return {
//             output: `Email sent to ${userEmail}`,
//         };
//     },
// });

const step2 = createStep({
    id: "step-2",
    inputSchema: z.object({
        number: z.number(),
    }),
    outputSchema: z.object({
        number: z.number(),
    }),
    execute: async ({ inputData }) => {
        const { number } = inputData;
        console.log("execute", number);
        return {
            number: number + 1,
        };
    },
});

export const testWorkflow = createWorkflow({
    id: "test-workflow",
    inputSchema: z.object({
        number: z.number(),
    }),
    outputSchema: z.object({
        number: z.number(),
    }),
})
    .dountil(step2, async ({ inputData: { number }, ...rest }) => {
        console.log("resume data");
        return number >= 10;
    })
    .commit();
