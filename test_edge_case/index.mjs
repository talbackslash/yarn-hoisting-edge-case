import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { readFileSync } from "fs";
import { createRequire } from "module";
import { dirname, join } from "path";

const require = createRequire(import.meta.url);
const sdkEntryPath = require.resolve("@modelcontextprotocol/sdk/server/mcp.js");
const sdkRoot = sdkEntryPath.split("node_modules/@modelcontextprotocol/sdk/")[0] + "node_modules/@modelcontextprotocol/sdk/";
const sdkPkg = JSON.parse(readFileSync(join(sdkRoot, "package.json"), "utf-8"));

console.log("package.json declares @modelcontextprotocol/sdk: ^1.20.2");
console.log("Actual resolved (hoisted) version:", sdkPkg.version);

const server = new McpServer({ name: "edge-case-test", version: "1.0.0" });

server.registerTool(
  "hello",
  { description: "A test tool" },
  async () => ({
    content: [{ type: "text", text: "Hello from MCP SDK v" + sdkPkg.version }],
  })
);

console.log("McpServer created and tool registered successfully");

if (sdkPkg.version !== "1.20.2") {
  console.log(
    "\n⚠️  EDGE CASE CONFIRMED: hoisted version",
    sdkPkg.version,
    "is higher than the ^1.20.2 range's natural resolution of 1.20.2"
  );
}
