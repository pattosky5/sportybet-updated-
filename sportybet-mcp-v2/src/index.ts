import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { SportyBetClient } from "./client.js";
import { log } from "./logger.js";
import { registerTools } from "./tools.js";

async function main() {
  const server = new McpServer({
    name: "sportybet-mcp-v2",
    version: "2.1.0",
  });

  const client = new SportyBetClient();
  registerTools(server, client);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  log("info", "sportybet_mcp_v2_1_started", { transport: "stdio" });
}

main().catch((err) => {
  log("error", "fatal_startup_error", { message: err.message });
  process.exit(1);
});
