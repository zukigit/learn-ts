# 04 - Variables

How to store values.

## Key ideas

- `const` - cannot be reassigned. **Use it by default.**
- `let` - can be reassigned. Use it only when the value must change.
- `var` - old JavaScript. Function-scoped, confusing. **Avoid.**
- `let` and `const` are **block scoped**: they exist only inside `{ }`.
- `const` protects the *variable*, not the *object*. You can still change
  an object's properties.
- A `const` with a simple value gets a **literal type**: `const d = "left"`
  has type `"left"`, but `let d = "left"` has type `string`.

## Example

```ts
const MAX = 100;   // never changes
let count = 0;     // changes
count++;

const user = { name: "Ann" };
user.name = "Bob"; // OK
```

## Run it

```bash
npm run lesson 04_variables
```

## Try it yourself

- Try reassigning a `const` and read the error.
- Hover `direction` and `direction2` in your editor to see the different types.
