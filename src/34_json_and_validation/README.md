# 34 - JSON and Runtime Validation

Types disappear at runtime. Data from outside must be **checked**.

## Key ideas

- `JSON.parse` returns `any`. Store it as `unknown` instead, so TS forces
  you to check it.
- `as User` does **not** check anything - it just tells TS to trust you.
- Ways to validate:
  1. **Type guard**: `function isUser(v: unknown): v is User`
  2. **Assertion function**: `function assertUser(v: unknown): asserts v is User`
     - throws if invalid, narrows afterwards.
  3. **Schema library**: define a schema once, derive the type from it.
     In real projects use [zod](https://zod.dev) or [valibot](https://valibot.dev).
     This lesson builds a tiny one to show how they work.
- `JSON.stringify(v, null, 2)` pretty prints. `Date` becomes a string;
  `undefined` and functions are dropped.
- A **reviver** function in `JSON.parse` can rebuild `Date`s etc.

## Example

```ts
const data: unknown = JSON.parse(text);
if (isUser(data)) {
  console.log(data.name); // safe
}
```

## Run it

```bash
npm run lesson 34_json_and_validation
```

## Try it yourself

- Add an `optional(schema)` helper to the mini schema library.
- Install zod (`npm i zod`) and rewrite `ProductSchema` with it.
