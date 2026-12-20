# 09 - Arrays and Tuples

Lists of values.

## Key ideas

- Array type: `number[]` or `Array<number>` (same thing).
- Common methods: `push`, `pop`, `length`, `at(-1)`, `includes`, `indexOf`.
  More methods in lesson 20.
- Reading past the end gives `undefined` - no error.
- `readonly number[]` - an array you cannot change.
- **Spread** `[...a, ...b]` copies/combines arrays.
- **Destructuring** `const [a, b, ...rest] = arr;`
- **Tuple**: fixed length, a type for each position: `[string, number]`.
  Great for returning multiple values from a function.

## Example

```ts
const nums: number[] = [1, 2, 3];
const point: [x: number, y: number] = [10, 20];
const [x, y] = point;
```

## Run it

```bash
npm run lesson 09_arrays_and_tuples
```

## Try it yourself

- Try `point.push(30)`. Surprise - tuples allow `push`! Make it `readonly [number, number]`.
- Write a function that returns `[quotient, remainder]`.
