# 22 - Closures and Callbacks

Functions that remember, and functions that take functions.

## Key ideas

- A **closure** is a function that keeps access to variables from the scope
  where it was created - even after that scope is finished.
- Closures let you make **private state** (`makeCounter`).
- **Function factories** return new, configured functions (`multiplier(2)`).
- A **callback** is a function you pass to another function to be called later.
- A **higher-order function** takes or returns functions (`map`, `filter`, `memoize`).
- Arrow functions **don't have their own `this`** - they use the surrounding one.
  This makes them safe to pass as callbacks from classes.

## Example

```ts
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
next(); // 1
next(); // 2
```

## Run it

```bash
npm run lesson 22_closures_and_callbacks
```

## Try it yourself

- Write `once(fn)` - returns a function that only runs `fn` the first time.
- Change `tickArrow` to a normal method `tick() { this.seconds++ }`. What breaks when detached?
