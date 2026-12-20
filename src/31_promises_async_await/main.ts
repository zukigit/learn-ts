// A helper that waits `ms` milliseconds.
const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// Creating a Promise by hand.
function rollDice(): Promise<number> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const n = Math.ceil(Math.random() * 6);
      if (n > 0) resolve(n);
      else reject(new Error("impossible"));
    }, 50);
  });
}

// Fake "API" functions.
type User = { id: number; name: string };
async function fetchUser(id: number): Promise<User> {
  await sleep(100);
  if (id <= 0) throw new Error(`invalid id ${id}`);
  return { id, name: `user${id}` };
}

async function main() {
  // .then / .catch style
  await rollDice().then((n) => console.log("then: rolled", n));

  // async / await style - reads like normal code
  const user = await fetchUser(1);
  console.log("await:", user);

  // Errors: use try/catch with await.
  try {
    await fetchUser(-1);
  } catch (err) {
    console.log("caught:", (err as Error).message);
  }

  // Sequential: one after another (slow: ~300ms)
  let t = Date.now();
  for (const id of [1, 2, 3]) await fetchUser(id);
  console.log(`sequential took ~${Date.now() - t}ms`);

  // Parallel: start all, wait for all (fast: ~100ms)
  t = Date.now();
  const users = await Promise.all([fetchUser(1), fetchUser(2), fetchUser(3)]);
  console.log(`parallel took ~${Date.now() - t}ms`, users.map((u) => u.name));

  // allSettled: never rejects, tells you each result.
  const results = await Promise.allSettled([fetchUser(1), fetchUser(-1)]);
  for (const r of results) {
    if (r.status === "fulfilled") console.log("  ok:", r.value.name);
    else console.log("  failed:", (r.reason as Error).message);
  }

  // race: first one to finish wins. Useful for timeouts.
  const timeout = (ms: number) =>
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout!")), ms));
  try {
    await Promise.race([fetchUser(1), timeout(10)]);
  } catch (err) {
    console.log("race:", (err as Error).message);
  }

  // any: first SUCCESS wins.
  const firstOk = await Promise.any([fetchUser(-1), fetchUser(7)]);
  console.log("any:", firstOk.name);

  // Promise.withResolvers: get resolve/reject outside the constructor.
  const { promise, resolve } = Promise.withResolvers<string>();
  setTimeout(() => resolve("resolved from outside"), 20);
  console.log(await promise);

  // AbortController: cancel async work.
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 30);
  try {
    await new Promise((res, rej) => {
      const timer = setTimeout(res, 1000);
      controller.signal.addEventListener("abort", () => {
        clearTimeout(timer);
        rej(new Error("aborted"));
      });
    });
  } catch (err) {
    console.log("abort:", (err as Error).message);
  }
}

// Event loop order: sync code first, then microtasks (promises), then timers.
console.log("1. sync start");
setTimeout(() => console.log("3. timer"), 0);
Promise.resolve().then(() => console.log("2. microtask"));

// Top-level await works in ES modules.
await sleep(10);
await main();
console.log("done");
