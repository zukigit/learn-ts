# 05 - Primitive Types

The basic building blocks.

## Key ideas

| Type        | Example              | Notes                                 |
|-------------|----------------------|---------------------------------------|
| `string`    | `"hi"`, `'hi'`, `` `hi` `` | text                            |
| `number`    | `42`, `3.14`, `0xff` | **one** type for ints and floats      |
| `bigint`    | `123n`               | huge whole numbers                    |
| `boolean`   | `true`, `false`      |                                       |
| `null`      | `null`               | "intentionally empty"                 |
| `undefined` | `undefined`          | "not set"                             |
| `symbol`    | `Symbol("id")`       | always unique                         |

- `number` is a 64-bit float, so `0.1 + 0.2` is `0.30000000000000004`.
- There is no integer division operator. Use `Math.floor(a / b)`.
- `NaN` ("not a number") and `Infinity` are also `number`s.
- Use lowercase `string`, `number`, `boolean` - not `String`, `Number`, `Boolean`.
- `typeof null` is `"object"`. This is a famous old JavaScript bug.

## Example

```ts
const age: number = 30;
const big: bigint = 2n ** 64n;
const name: string = "Ann";
const ok: boolean = age > 18;
```

## Run it

```bash
npm run lesson 05_primitive_types
```

## Try it yourself

- Compute `2 ** 64` as a `number` and as a `bigint`. Compare the output.
- What does `Number("abc")` return?
