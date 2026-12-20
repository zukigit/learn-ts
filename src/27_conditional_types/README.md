# 27 - Conditional Types

`if / else` at the type level.

## Key ideas

- `T extends U ? X : Y` - if `T` is assignable to `U`, the result is `X`, else `Y`.
- **Distributive**: when `T` is a union, the condition runs on each member
  separately. `Exclude<T, U>` = `T extends U ? never : T`.
- Wrap in brackets `[T] extends [U]` to stop distribution.
- **`infer`** captures a type from inside a pattern:
  - `T extends (infer E)[] ? E : never` - array element
  - `F extends (...a: any[]) => infer R ? R : never` - return type
- Conditional types can be **recursive** (`UnwrapPromise`, `DeepReadonly`).
- Combined with generics, a function's return type can depend on its input type.

## Example

```ts
type ElementOf<T> = T extends (infer E)[] ? E : never;
type X = ElementOf<string[]>; // string
```

## Run it

```bash
npm run lesson 27_conditional_types
```

## Try it yourself

- Write `IsArray<T>` that gives `true` or `false`.
- Write `LastArg<F>` using `infer` with a rest pattern: `(...args: [...any[], infer L])`.
