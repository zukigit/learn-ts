# 14 - Enums

A named set of constants.

## Key ideas

- **Numeric enum**: values are `0, 1, 2, ...` by default.
  You can look up the name from the number: `Direction[0]` → `"Up"`.
- **String enum**: you give each member a string. Clearer in logs.
- Enums are one of the few TS features that **produce JavaScript code**
  (an object). Most TS features are erased.
- Many projects instead use an **`as const` object + union type**.
  It is plain JS and plain strings are accepted.

## Example

```ts
enum LogLevel {
  Info = "INFO",
  Error = "ERROR",
}

// Alternative
const Color = { Red: "red", Blue: "blue" } as const;
type Color = (typeof Color)[keyof typeof Color]; // "red" | "blue"
```

## Run it

```bash
npm run lesson 14_enums
```

## Try it yourself

- Add `Direction.None` and look at the error in `arrow` (missing return).
- Convert `LogLevel` to the `as const` style.
