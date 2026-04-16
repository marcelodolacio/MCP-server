import { getMongoDBTools } from "../tools/mogodbTool.ts";
import { MultiServerMCPClient } from "@langchain/mcp-adapters";
import { z } from "zod";
import { getCSVTOJSONTool } from "../tools/csvToJSONTool.ts";
import { getFSTools } from "../tools/fsTool.ts";

export const getMCPTools = async () => {

  const client = new MultiServerMCPClient({
    mcpServers: {
      ...getMongoDBTools(),
      ...getFSTools()
    },
    onMessage: (log, source) => {
      console.log(`[${source.server}] ${log}`)
    }
  })
  const mcpTools = await client.getTools()

  // Patch MongoDB MCP 'aggregate' and 'export' tool schema bug with untyped objects
  for (const tool of mcpTools) {
    if (tool.name === "aggregate") {
      (tool as any).schema = z.object({
        pipeline: z.array(z.any()).describe("An array of aggregation stages to execute."),
        database: z.string().describe("The name of the database."),
        collection: z.string().describe("The name of the collection."),
        responseBytesLimit: z.number().optional().describe("The maximum number of bytes to return in the response.")
      });
    }
    if (tool.name === "export") {
      (tool as any).schema = z.object({
        database: z.string().describe("Database to export from"),
        collection: z.string().describe("Collection to export from"),
        exportTarget: z.any().optional().describe("Target query or aggregate for the export"),
        exportTitle: z.string().optional().describe("Title for the export"),
        jsonExportFormat: z.string().optional().describe("Format for JSON export")
      });
    }
  }

  return [
    ...mcpTools,
    getCSVTOJSONTool()
  ];
};
