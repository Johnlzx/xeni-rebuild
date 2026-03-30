import { buildServer } from "./bootstrap/server";

const port = Number(process.env.PORT ?? 3001);
const server = buildServer();

server
  .listen({ port, host: "0.0.0.0" })
  .then(() => {
    server.log.info(`api listening on ${port}`);
  })
  .catch((error) => {
    server.log.error(error);
    process.exit(1);
  });
