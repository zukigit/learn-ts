# 02 - Type Annotations

Telling TypeScript what type a value is.

## Key ideas

- An **annotation** looks like `name: type`.
- **Type inference**: if you give a value, TypeScript guesses the type for you.
  You usually do **not** need to write the type.
- When do you write types?
  - Function parameters - always.
  - Variables with no starting value.
  - When you want to be explicit about a return type.
- A type error does not stop `tsx` from running the code. Use `npm run check`
  (or your editor) to see errors.

## Example

```ts
const city: string = "Tokyo";  // explicit
let country = "Japan";         // inferred as string

function area(width: number, height: number): number {
  return width * height;
}
```

## Run it

```bash
npm run lesson 02_type_annotations
```

## Try it yourself

- Uncomment `country = 5;` and run `npm run check`.
- Remove `: number` from the return type of `area`. Hover the function - is the type still known?
