import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";
import { weatherTool } from "../tools/weather-tool";

export const guessWhoAgent = new Agent({
    name: "Guess Who Agent",
    instructions: "",
    model: "lmstudio/ibm/granite-4-h-tiny",
    memory: new Memory({
        storage: new LibSQLStore({
            url: "file:../mastra.db", // path is relative to the .mastra/output directory
        }),
    }),
});
