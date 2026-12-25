// Background job queue demo. Run: node job-queue-demo.mjs
// The database, push, email and invoice calls are timed stand-ins, so no server is needed.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const saveOrder = () => sleep(40);
const tasks = { notification: 200, email: 600, invoice: 900 }; // ms each
const enqueue = () => sleep(5); // adding one job to a queue

async function time(handler) {
  const start = performance.now();
  await handler();
  return Math.round(performance.now() - start);
}

const inline = await time(async () => {
  await saveOrder();
  for (const ms of Object.values(tasks)) await sleep(ms);
});
const queued = await time(async () => {
  await saveOrder();
  await Promise.all(Object.keys(tasks).map(enqueue));
});
console.log(`Response time, work inside the API: ${inline} ms`);
console.log(`Response time, work in a queue:     ${queued} ms`);

// Backlog after one minute, with 10 orders (30 jobs) arriving every second.
// Each worker runs 10 jobs at once. Time is simulated, so this finishes instantly.
function backlog(workers, seconds = 60, ordersPerSecond = 10, concurrency = 10) {
  const free = Array(workers * concurrency).fill(0); // when each slot is next free
  const durations = Object.values(tasks);
  let finished = 0, arrived = 0;
  for (let i = 0; i < seconds * ordersPerSecond; i++) {
    for (const ms of durations) {
      const slot = free.indexOf(Math.min(...free));
      free[slot] = Math.max(free[slot], (i * 1000) / ordersPerSecond) + ms;
      arrived++;
      if (free[slot] <= seconds * 1000) finished++;
    }
  }
  return { workers, "jobs added": arrived, "jobs done": finished, "still pending": arrived - finished };
}
console.table([1, 2, 4].map((n) => backlog(n)));
