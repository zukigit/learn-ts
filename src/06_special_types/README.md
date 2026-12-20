# 06 - Special Types

`any`, `unknown`, `void`, and `never`.

## Key ideas

| Type      | Meaning                                         |
|-----------|-------------------------------------------------|
| `any`     | "turn off type checking". Anything goes. **Avoid.** |
| `unknown` | "some value, type not known yet". You must **check** it before using it. |
| `void`    | function returns nothing useful                 |
| `never`   | a value that can never exist (function throws, or impossible branch) |

- Prefer `unknown` over `any` for data from outside (JSON, user input, APIs).
- You turn `unknown` into a real type by **narrowing** (`typeof`, `instanceof`, ...).
  More in lesson 13.

## Example

```ts
let value: unknown = JSON.parse(text);
if (typeof value === "string") {
  value.toUpperCase(); // OK here
}

function fail(msg: string): never {
  throw new Error(msg);
}
```

## Run it

```bash
npm run lesson 06_special_types
```

## Try it yourself

- Uncomment `anything.foo.bar;` and run it. The compiler said nothing, but it crashes.
- Change `describe` to accept `string | number | boolean` and watch the `never` line error.
