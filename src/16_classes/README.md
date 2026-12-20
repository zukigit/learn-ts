# 16 - Classes

Blueprints for objects with data and behavior.

## Key ideas

- `class` with **fields**, a **constructor**, and **methods**.
- `new ClassName(...)` creates an instance.
- Access modifiers (checked by TypeScript only):
  - `public` (default) - usable anywhere
  - `private` - only inside this class
  - `protected` - this class and subclasses (lesson 17)
- `#field` - JavaScript private field. Hidden **at runtime** too.
- `readonly` - set once, in the declaration or constructor.
- `static` - belongs to the class, not to each instance.
- `get` / `set` - accessors that look like properties.
- A class name is also a **type**.

## Example

```ts
class Counter {
  private count = 0;
  increment() {
    this.count++;
  }
  get value() {
    return this.count;
  }
}
const c = new Counter();
c.increment();
console.log(c.value); // 1
```

## Run it

```bash
npm run lesson 16_classes
```

## Try it yourself

- Add a `transfer(to: BankAccount, amount: number)` method.
- Make the `celsius` setter throw if the value is below absolute zero (-273.15).
