# 28 - Template Literal Types

String patterns as types.

## Key ideas

- Same backtick syntax as template strings, but for **types**:
  `` type Greeting = `Hello, ${string}` ``
- Unions inside create **every combination**:
  `` `btn-${"red" | "blue"}-${"sm" | "lg"}` `` → 4 types.
- Placeholders can be `string`, `number`, `bigint`, `boolean`, or literal unions.
- Works with `Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`.
- With **`infer`** you can **parse** strings at the type level
  (route params, splitting by `.`).
- Combine with mapped-type key remapping for things like `onLogin`, `getName`.

## Example

```ts
type Px = `${number}px`;
type Params = RouteParams<"/users/:id">; // "id"
```

## Run it

```bash
npm run lesson 28_template_literal_types
```

## Try it yourself

- Make `type HexColor = \`#${string}\``.
- Write `Join<["a", "b"], "-">` → `"a-b"`.
