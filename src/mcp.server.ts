// src/mcp/mcp-server.standalone.ts
import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

console.error("MCP Script started.");

// Create an MCP server
const server = new McpServer({
  name: "demo-server",
  version: "1.0.0"
});

console.error("MCP server object created."); 

// Add an addition tool
server.registerTool("add",
  {
    title: "Addition Tool",
    description: "Add two numbers",
    inputSchema: { a: z.number(), b: z.number() }
  },
  async ({ a, b }) => {
    // LOG 4: This is the most important one!
    console.error(`Tool 'add' invoked with inputs: a=${a}, b=${b}`);
    const result = String(a + b);
    console.error(`Tool 'add' computed result: ${result}`);
    return {
      content: [{ type: "text", text: result }]
    };
  }
);

server.registerResource(
  "greeting",
  new ResourceTemplate("greeting://{name}", { list: undefined }),
  { 
    title: "Greeting Resource",
    description: "Dynamic greeting generator"
  },
  async (uri, { name }) => ({
    contents: [{
      uri: uri.href,
      text: `Hello, ${name}!`
    }]
  })
);

// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();

(async () => {
  console.error("Connecting to transport...");
  await server.connect(transport);
  console.error("MCP server connected successfully");
})();