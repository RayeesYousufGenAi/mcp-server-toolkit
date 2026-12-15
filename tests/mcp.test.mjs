import test from "node:test";
import assert from "node:assert/strict";
import { McpToolRegistry } from "../src/mcp.mjs";

test("MCP registry lists tools, validates required params, and dispatches calls", async () => {
  const reg = new McpToolRegistry();
  reg.register("sum_numbers", {
    description: "Add two numbers",
    requiredParams: ["a", "b"],
    handler: ({ a, b }) => a + b,
  });

  const listRes = await reg.handleRpc({ jsonrpc: "2.0", id: 1, method: "tools/list" });
  assert.equal(listRes.result.tools.length, 1);

  const callRes = await reg.handleRpc({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name: "sum_numbers", arguments: { a: 4, b: 6 } },
  });
  assert.equal(callRes.result.content, 10);

  const badRes = await reg.handleRpc({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "sum_numbers", arguments: { a: 4 } },
  });
  assert.equal(badRes.error.code, -32602);
});
