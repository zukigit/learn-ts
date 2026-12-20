# 21 - Maps and Sets

Built-in collections for lookups and unique values.

## Key ideas

- `Map<K, V>` - key/value store.
  - `set`, `get`, `has`, `delete`, `size`, `clear`
  - `get` returns `V | undefined` - handle the missing case (`??`).
  - Keeps **insertion order**. Keys can be any type (even objects).
  - Loop with `for (const [key, value] of map)`.
- `Set<T>` - a collection of **unique** values.
  - `add`, `has`, `delete`, `size`
  - `[...new Set(arr)]` removes duplicates.
  - `union`, `intersection`, `difference` (ES2025).
- `Object.fromEntries(map)` / `new Map(Object.entries(obj))` convert between them.

## Map vs plain object

| Map                          | Object `{}`                       |
|------------------------------|-----------------------------------|
| any key type                 | string/symbol keys only           |
| `.size`                      | `Object.keys(o).length`           |
| made for frequent add/remove | made for fixed shapes / JSON      |

## Example

```ts
const counts = new Map<string, number>();
for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1);
```

## Run it

```bash
npm run lesson 21_maps_and_sets
```

## Try it yourself

- Find the most common word in `counts`.
- Given two arrays of friends, find mutual friends with a `Set`.
