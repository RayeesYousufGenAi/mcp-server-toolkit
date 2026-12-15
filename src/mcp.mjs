/**
 * Minimal JSON-RPC 2.0 MCP tool registry and request dispatcher.
 */

export class McpToolRegistry {
  constructor() {
    this.tools = new Map();
  }

  register(name, { description, requiredParams = [], handler }) {
    if (!name || typeof handler !== "function") {
      throw new Error("Tool name and handler function are required");
    }
    this.tools.set(name, { name, description, requiredParams, handler });
  }

  async handleRpc(request) {
    const id = request?.id ?? null;
    if (request?.jsonrpc !== "2.0" || typeof request?.method !== "string") {
      return { jsonrpc: "2.0", id, error: { code: -32600, message: "Invalid Request" } };
    }
    if (request.method === "tools/list") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          tools: [...this.tools.values()].map(({ name, description, requiredParams }) => ({
            name,
            description,
            requiredParams,
          })),
        },
      };
    }
    if (request.method === "tools/call") {
      const toolName = request.params?.name;
      const args = request.params?.arguments || {};
      const tool = this.tools.get(toolName);
      if (!tool) {
        return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${toolName}` } };
      }
      for (const reqParam of tool.requiredParams) {
        if (!(reqParam in args)) {
          return { jsonrpc: "2.0", id, error: { code: -32602, message: `Missing param: ${reqParam}` } };
        }
      }
      const output = await tool.handler(args);
      return { jsonrpc: "2.0", id, result: { content: output } };
    }
    return { jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } };
  }
}
