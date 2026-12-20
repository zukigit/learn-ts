// A closure is a function that "remembers" variables from where it was created.
function makeCounter() {
  let count = 0; // private to this closure
  return {
    increment: () => ++count,
    reset: () => {
      count = 0;
    },
  };
}

const c1 = makeCounter();
const c2 = makeCounter();
c1.increment();
c1.increment();
console.log("c1:", c1.increment(), " c2:", c2.increment()); // separate counts

// Function factory: returns a configured function.
function multiplier(factor: number): (n: number) => number {
  return (n) => n * factor;
}
const double = multiplier(2);
const triple = multiplier(3);
console.log("double(5):", double(5), " triple(5):", triple(5));

// Callbacks: passing a function to be called later.
function repeat(times: number, action: (i: number) => void) {
  for (let i = 0; i < times; i++) action(i);
}
repeat(3, (i) => console.log("callback call", i));

// Higher-order function: takes and/or returns functions.
function withLogging<A extends unknown[], R>(name: string, fn: (...args: A) => R) {
  return (...args: A): R => {
    console.log(`-> ${name}(${args.join(", ")})`);
    const result = fn(...args);
    console.log(`<- ${name} returned ${String(result)}`);
    return result;
  };
}
const loggedAdd = withLogging("add", (a: number, b: number) => a + b);
loggedAdd(2, 3);

// Memoize: cache results using a closure over a Map.
function memoize(fn: (n: number) => number) {
  const cache = new Map<number, number>();
  return (n: number): number => {
    if (cache.has(n)) return cache.get(n)!;
    const result = fn(n);
    cache.set(n, result);
    return result;
  };
}
let calls = 0;
const slowSquare = (n: number) => {
  calls++;
  return n * n;
};
const fastSquare = memoize(slowSquare);
fastSquare(9);
fastSquare(9);
fastSquare(9);
console.log("memoized calls:", calls); // 1

// Compose small functions into bigger ones.
const compose =
  <T>(...fns: Array<(x: T) => T>) =>
  (x: T): T =>
    fns.reduce((acc, fn) => fn(acc), x);
const addOne = (n: number) => n + 1;
console.log("compose:", compose(addOne, double, triple)(1)); // ((1+1)*2)*3 = 12

// `this` in arrow functions vs normal functions
class Timer {
  seconds = 0;
  tickArrow = () => {
    this.seconds++; // arrow functions keep `this` from the class
  };
}
const t = new Timer();
const tick = t.tickArrow; // detached from the object
tick();
tick();
console.log("timer seconds:", t.seconds);
