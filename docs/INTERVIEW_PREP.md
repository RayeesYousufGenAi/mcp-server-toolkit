# Interview Preparation — `mcp-server-toolkit`

- **Category:** Agentic AI and Multi-Agent Systems
- **Target Role:** AI Agent / MCP Engineer
- **Architecture:** JSON-RPC 2.0 tools/list and tools/call dispatcher with param validation.
- **Key Design Decision:** Enforcing required parameter checks before invoking tool handlers.
- **Testing & Quality:** Automated unit/integration tests run offline without paid API keys (`1/1` passing).
- **Limitations:** Baseline deterministic heuristics are designed for reproducible benchmarking and should be paired with human expert review in production.
- **Common Interview Question:** *How would you extend `mcp-server-toolkit` for production scale?* Add persistent storage (PostgreSQL), async worker queues, configurable rubric weights, and human-in-the-loop audit logs.
