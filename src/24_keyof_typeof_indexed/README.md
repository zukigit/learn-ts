# 24 - keyof, typeof, and Indexed Access

Building new types from existing values and types.

## Key ideas

| Syntax                 | Gives you                                   |
|------------------------|---------------------------------------------|
| `typeof value`         | the type of a value (in a type position)    |
| `keyof T`              | union of T's keys: `"a" \| "b"`              |
| `T["key"]`             | type of one property                        |
| `T["a" \| "b"]`         | union of several property types             |
| `T[number]`            | element type of an array/tuple              |
| `T[keyof T]`           | union of **all** value types                |

- Write values first, then derive types with `typeof` - one source of truth.
- `<K extends keyof T>(obj: T, key: K): T[K]` is the classic type-safe getter.
- `Object.keys(obj)` returns `string[]` (objects may have extra keys at runtime),
  so you may need `as Array<keyof T>`.

## Example

```ts
const colors = { red: "#f00", green: "#0f0" };
type ColorName = keyof typeof colors;         // "red" | "green"
type Hex = (typeof colors)[ColorName];        // string
```

## Run it

```bash
npm run lesson 24_keyof_typeof_indexed
```

## Try it yourself

- Make a `const routes = { home: "/", about: "/about" } as const` and derive
  `type Path = (typeof routes)[keyof typeof routes]`.
