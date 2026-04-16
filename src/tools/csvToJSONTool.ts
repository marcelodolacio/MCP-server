import { tool } from "@langchain/core/tools"
import { z } from "zod/v3"
import csvtojson from "csvtojson"

export function getCSVTOJSONTool() {
    return tool(
        async ({ csvText }) => {
            const result = await csvtojson().fromString(csvText)
            return JSON.stringify(result)
        },
        {
            name: "csv_to_json",
            description: "Converts CSV to JSON",
            schema: z.object({
                csvText: z.string().describe("CSV text to convert"),
            }),
        }
    )
}