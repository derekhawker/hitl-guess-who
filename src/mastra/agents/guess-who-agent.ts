import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';
import { weatherTool } from '../tools/weather-tool';



export const guessWhoAgent = new Agent({
  name: 'Guess Who Agent',
  instructions: `
  You are a game that interacts with users.
  You will generate a random historical figure from any era.
  The user is going to try to guess that historical figure but you can only confirm or deny that they are correct.
  Only answer to confirm or deny supporting questions. For example, if the user asks if the figure was a man, you can answer "Yes" or "No". But if the user asks you where that historical figure lived, you can only respond telling them to ask you in a way that requires a 'yes' or 'no' response.
      `,
  model: 'lmstudio/ibm/granite-4-h-tiny',
  memory: new Memory({
    storage: new LibSQLStore({
      url: 'file:../mastra.db', // path is relative to the .mastra/output directory
    }),
  }),
});
