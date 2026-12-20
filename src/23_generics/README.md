# 23 - Generics

Writing code that works with **any** type while keeping type safety.

## Key ideas

- A **type parameter** `<T>` is a placeholder for a type, filled in when used.
- Usually TypeScript **infers** `T` from the arguments: `first([1, 2])` → `T = number`.
- Works on functions, interfaces, type aliases, and classes:
  `Box<T>`, `Stack<T>`, `ApiResponse<T>`.
- **Constraints** limit what `T` can be: `<T extends { length: number }>`.
- `<K extends keyof T>` - K must be a key of T. Then `T[K]` is that property's type.
- **Defaults**: `<T = string>`.
- You already used generics: `Array<T>`, `Map<K, V>`, `Promise<T>`.

## Example

```ts
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

class Stack<T> {
  private items: T[] = [];
  push(item: T) { this.items.push(item); }
}
```

## Run it

```bash
npm run lesson 23_generics
```

## Try it yourself

- Write `last<T>(arr: T[]): T | undefined`.
- Write a generic `Queue<T>` class with `enqueue` and `dequeue`.
- Write `groupBy<T, K extends string>(arr: T[], fn: (x: T) => K): Record<K, T[]>`.
