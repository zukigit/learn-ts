# 17 - Inheritance, Abstract Classes, and Interfaces

Sharing behavior between classes.

## Key ideas

- **Parameter properties**: `constructor(private name: string) {}`
  declares and assigns the field in one line.
- `class Dog extends Animal` - Dog inherits fields and methods.
- `super(...)` - call the parent constructor (must be first).
- `override` - replace a parent's method (keyword makes intent clear).
- `protected` - usable in the class **and** its subclasses.
- **Polymorphism**: an `Animal[]` can hold Dogs and Cats; each uses its own `speak()`.
- `abstract class` - cannot be created with `new`. `abstract` methods must
  be implemented by subclasses.
- `class X implements Interface` - the class promises to have those members.

> Tip: prefer **composition** (objects holding other objects) over deep inheritance trees.

## Example

```ts
abstract class Shape {
  abstract area(): number;
}
class Square extends Shape {
  constructor(private side: number) { super(); }
  area() { return this.side ** 2; }
}
```

## Run it

```bash
npm run lesson 17_inheritance_and_abstract
```

## Try it yourself

- Add a `Triangle` shape.
- Remove `area()` from `Rect` and read the error.
