# 25 - Utility Types

Built-in helpers to transform types.

## Key ideas

| Utility                    | Result                                         |
|----------------------------|------------------------------------------------|
| `Partial<T>`               | all properties optional                        |
| `Required<T>`              | all properties required                        |
| `Readonly<T>`              | all properties readonly                        |
| `Pick<T, K>`               | only keys K                                    |
| `Omit<T, K>`               | all keys except K                              |
| `Record<K, V>`             | object with keys K and values V                |
| `Exclude<U, X>`            | remove X from union U                          |
| `Extract<U, X>`            | keep only X from union U                       |
| `NonNullable<T>`           | remove `null` and `undefined`                  |
| `ReturnType<F>`            | return type of a function type                 |
| `Parameters<F>`            | parameter types as a tuple                     |
| `Awaited<P>`               | the value inside a Promise                     |
| `Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize` | change string literal case |

- They **compose**: `Partial<Omit<User, "id">> & Pick<User, "id">`.
- Next two lessons show how to build these yourself.

## Example

```ts
type NewUser = Omit<User, "id">;
type Patch = Partial<User>;
const perms: Record<"admin" | "guest", boolean> = { admin: true, guest: false };
```

## Run it

```bash
npm run lesson 25_utility_types
```

## Try it yourself

- Create `type ContactInfo = Pick<User, "name" | "email">`.
- Remove `guest` from `permissions` and read the error.
