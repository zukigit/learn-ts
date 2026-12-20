# 20 - Array Methods

Transforming lists the functional way.

## Key ideas

| Method              | Returns              | Use to...                       |
|---------------------|----------------------|---------------------------------|
| `map(fn)`           | new array            | transform every item            |
| `filter(fn)`        | new array            | keep matching items             |
| `reduce(fn, init)`  | one value            | sum, count, build an object     |
| `find(fn)`          | item or `undefined`  | get the first match             |
| `findIndex(fn)`     | index or `-1`        | position of first match         |
| `some(fn)` / `every(fn)` | boolean         | "any?" / "all?"                 |
| `flat()` / `flatMap(fn)` | new array       | flatten nested arrays           |
| `forEach(fn)`       | nothing              | side effects only               |
| `Object.groupBy(arr, fn)` | object         | group by key                    |

- **Mutating** methods change the original: `sort`, `reverse`, `splice`, `push`, `pop`.
- Non-mutating copies: `toSorted`, `toReversed`, `toSpliced`, `with`.
- Sort numbers with a compare function: `(a, b) => a - b`.
- Methods can be **chained**: `.filter(...).map(...)`.

## Example

```ts
const total = cart
  .filter((item) => item.inStock)
  .reduce((sum, item) => sum + item.price, 0);
```

## Run it

```bash
npm run lesson 20_array_methods
```

## Try it yourself

- Get the average price of furniture.
- Use `reduce` to build `{ [name]: price }` from `products`.
- Call `[10, 9, 1].sort()` with no compare function. Surprised?
