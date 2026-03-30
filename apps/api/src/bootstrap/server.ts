import Fastify from "fastify";

export function buildServer() {
  const server = Fastify({ logger: true });

  server.get("/health", async () => ({ status: "ok" }));
  server.get("/version", async () => ({ service: "api", version: "0.1.0" }));

  return server;
}
