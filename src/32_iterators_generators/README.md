# 32 - Iterators and Generators

Producing values one at a time, lazily.

## Key ideas

- An **iterable** has a `[Symbol.iterator]()` method. `for...of`, spread `[...x]`,
  and destructuring all use it. Arrays, strings, `Map`, `Set` are iterable.
- An **iterator** has `next()` returning `{ value, done }`.
- A **generator** `function*` makes iterators easily. `yield` pauses and
  hands out a value. Type: `Generator<T>`.
- Generators are **lazy**: infinite sequences are fine if you only take some.
- **Iterator helpers** (ES2025): `.map`, `.filter`, `.take`, `.drop`, `.toArray`
  directly on iterators.
- Make a class iterable with `*[Symbol.iterator]() { ... }`.
- **Async generators** `async function*` + `for await...of` - streams of async values.

## Example

```ts
function* range(n: number) {
  for (let i = 0; i < n; i++) yield i;
}
console.log([...range(3)]); // [0, 1, 2]
```

## Run it

```bash
npm run lesson 32_iterators_generators
```

## Try it yourself

- Write `function* chunk<T>(arr: T[], size: number)` that yields arrays of `size`.
- Write an async generator that reads numbers and yields running totals.
