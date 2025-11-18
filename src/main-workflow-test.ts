import { WorkflowResult } from "@mastra/core";
import readline from "node:readline";
import { mastra } from "./mastra";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
const run = await mastra.getWorkflow("guessWhoWorkflow").createRunAsync();

const handleResume = async (workflowResult: WorkflowResult<any, any, any, any>, response: string) => {
    if (workflowResult.status !== "suspended") return workflowResult;

    return await run.resume({
        step: workflowResult.suspended[0],
        resumeData: { userGuess: response.trim() },
    });
};

let result = await run.start({});
do {
    if (result.status === "failed") {
        console.log("Failed to start workflow:", result.error);
        break;
    }
    // console.log(result);
    const userResponse = await new Promise<string>((resolve) => {
        rl.question(`Enter your question or guess the figure: `, (resp) => {
            resolve(resp);
        });
    });
    result = await handleResume(result, userResponse);
    // console.log("result", result);
} while (result.status === "suspended" || result.status === "failed");
console.log("exit", result.result);
