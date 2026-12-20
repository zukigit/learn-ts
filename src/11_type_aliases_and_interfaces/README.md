# 11 - Type Aliases and Interfaces

Giving names to types so you can reuse them.

## Key ideas

- `type Name = ...` - a name for **any** type (objects, unions, tuples, functions).
- `interface Name { ... }` - a name for an **object shape**.
- `interface B extends A` - add more fields to an interface.
- `type C = A & B` - **intersection**: has everything from both.
- Interfaces with the same name **merge** together.
- **Structural typing**: TypeScript compares shapes, not names. If it has
  the right properties, it fits.

## type or interface?

| Use...      | When...                                          |
|-------------|--------------------------------------------------|
| `interface` | describing objects/classes, especially public APIs |
| `type`      | unions, tuples, function types, mapped/conditional types |

Both work for most objects. Pick one style and be consistent.

## Example

```ts
interface User {
  id: number;
  name: string;
}
interface Admin extends User {
  permissions: string[];
}
type Status = "active" | "banned";
```

## Run it

```bash
npm run lesson 11_type_aliases_and_interfaces
```

## Try it yourself

- Write a `Product` interface and an `ExpiringProduct` that extends it with `expires: Date`.
- Rewrite `Admin` using `type` and `&`.
