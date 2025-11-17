import { Mastra } from "@mastra/core/mastra";
import { PinoLogger } from "@mastra/loggers";
import { LibSQLStore } from "@mastra/libsql";
import { guessWhoWorkflow } from "./workflows/guess-who-workflow";
import { guessWhoAgent } from "./agents/guess-who-agent";
import { testWorkflow } from "./workflows/test-workflow";

export const mastra = new Mastra({
    workflows: { guessWhoWorkflow, testWorkflow },
    agents: { guessWhoAgent },
    storage: new LibSQLStore({
        // stores observability, scores, ... into memory storage, if it needs to persist, change to file:../mastra.db
        url: ":memory:",
    }),
    logger: new PinoLogger({
        name: "Mastra",
        level: "info",
    }),
    telemetry: {
        // Telemetry is deprecated and will be removed in the Nov 4th release
        enabled: false,
    },
    observability: {
        // Enables DefaultExporter and CloudExporter for AI tracing
        default: { enabled: true },
    },
});
