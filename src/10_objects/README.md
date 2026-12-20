# 10 - Objects

Grouping related values together.

## Key ideas

- An object type lists property names and types: `{ title: string; pages: number }`.
- `prop?: type` - optional property (may be missing / `undefined`).
- `readonly prop: type` - cannot be changed after creation.
- TypeScript catches **extra properties** in object literals (typos!).
- **Destructuring**: `const { title, pages: count, author = "?" } = book;`
- **Spread**: `{ ...obj, pages: 350 }` makes a copy with changes.
- **Index signature** `{ [key: string]: number }` - a dictionary-like object.
  (For real dictionaries, `Map` is often better - lesson 21.)
- `Object.keys`, `Object.values`, `Object.entries`, and the `in` operator.

## Example

```ts
const car: { readonly id: number; brand: string; color?: string } = {
  id: 1,
  brand: "Toyota",
};
const repainted = { ...car, color: "red" };
```

## Run it

```bash
npm run lesson 10_objects
```

## Try it yourself

- Uncomment the `bad` line and read the error.
- Loop over `Object.entries(prices)` and print `item: price`.
