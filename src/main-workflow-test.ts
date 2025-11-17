import { WorkflowResult } from "@mastra/core";
import readline from "node:readline";
import { mastra } from "./mastra";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
const run = await mastra.getWorkflow("testWorkflow").createRunAsync();

const handleResume = async (workflowResult: WorkflowResult<any, any, any, any>, response: string) => {
    if (workflowResult.status !== "suspended") return workflowResult;

    return await run.resume({
        step: workflowResult.suspended[0],
        resumeData: { approved: response.toLowerCase().trim() === "yes" },
    });
};

let result = await run.start({ inputData: { number: 1 } });
do {
    // console.log(result);
    const userResponse = await new Promise<string>((resolve) => {
        rl.question(`Would you like to approve? `, (resp) => {
            console.log(`You entered:${resp}`);
            resolve(resp);
        });
    });
    result = await handleResume(result, userResponse);
    // console.log("result", result);
} while (result.status === "suspended" || result.status === "failed");
console.log("exit", result.result);
