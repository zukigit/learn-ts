// Iterables: anything you can use with for...of (arrays, strings, Map, Set...)

// A generator function (function*) can pause with `yield`.
function* countTo(n: number): Generator<number> {
  for (let i = 1; i <= n; i++) {
    yield i;
  }
}

for (const x of countTo(3)) console.log("gen:", x);
console.log("spread:", [...countTo(5)]);

// Calling next() manually.
const it = countTo(2);
console.log(it.next(), it.next(), it.next());

// Infinite generators are fine - values are produced lazily.
function* fibonacci(): Generator<number> {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

// Lazy helpers built from generators.
function* take<T>(iter: Iterable<T>, n: number): Generator<T> {
  if (n <= 0) return;
  for (const x of iter) {
    yield x;
    if (--n <= 0) return;
  }
}
function* mapIter<T, U>(iter: Iterable<T>, fn: (x: T) => U): Generator<U> {
  for (const x of iter) yield fn(x);
}
console.log("fib:", [...take(fibonacci(), 10)]);
console.log("squares:", [...take(mapIter(fibonacci(), (x) => x * x), 6)]);

// Iterator helpers (ES2025) - built-in lazy map/filter/take on iterators.
const evens = fibonacci()
  .filter((n) => n % 2 === 0)
  .take(5)
  .toArray();
console.log("iterator helpers:", evens);

// Make your own class iterable with [Symbol.iterator].
class Range implements Iterable<number> {
  constructor(
    private start: number,
    private end: number,
    private step = 1,
  ) {}

  *[Symbol.iterator](): Iterator<number> {
    for (let i = this.start; i < this.end; i += this.step) yield i;
  }
}
console.log("range:", [...new Range(0, 10, 3)]);

// Manual iterator object (what generators do for you).
const countdown: Iterable<number> = {
  [Symbol.iterator]() {
    let n = 3;
    return {
      next: () => (n > 0 ? { value: n--, done: false } : { value: undefined, done: true }),
    };
  },
};
console.log("countdown:", [...countdown]);

// Async generators: yield values over time, consume with for await.
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function* ticker(count: number): AsyncGenerator<string> {
  for (let i = 1; i <= count; i++) {
    await sleep(50);
    yield `tick ${i}`;
  }
}
for await (const t of ticker(3)) console.log(t);

// entries / keys / values give iterators too.
for (const [i, letter] of ["a", "b"].entries()) console.log(i, letter);
