import { getWorkerQueue } from "./queues/default-queue";

async function main() {
  const queue = getWorkerQueue();
  console.log(`worker ready for queue ${queue.name}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
