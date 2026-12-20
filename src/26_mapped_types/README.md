# 26 - Mapped Types

Creating a new object type by looping over keys.

## Key ideas

- Syntax: `{ [K in Keys]: ValueType }`
- `[K in keyof T]` loops over every key of `T`; `T[K]` is that key's type.
- Modifiers:
  - add: `readonly [K in ...]`, `[K in ...]?:`
  - remove: `-readonly [K in ...]`, `[K in ...]-?:`
- **Key remapping** with `as`:
  - rename: `[K in keyof T as \`get${Capitalize<string & K>}\`]`
  - filter: map unwanted keys to `never`
- `Partial`, `Readonly`, `Record`, `Pick` are all mapped types.

## Example

```ts
type MyPartial<T> = { [K in keyof T]?: T[K] };
type Getters<T> = { [K in keyof T]: () => T[K] };
```

## Run it

```bash
npm run lesson 26_mapped_types
```

## Try it yourself

- Write `Nullable<T>` that makes every property `T[K] | null`.
- Write `Setters<T>` producing `setName(v: string): void` etc.
