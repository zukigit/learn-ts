// Parameter properties: `private name: string` in the constructor
// declares AND assigns the field in one step.
class Animal {
  constructor(
    public readonly name: string,
    protected energy: number = 10,
  ) {}

  move(distance: number): void {
    this.energy -= distance;
    console.log(`${this.name} moved ${distance}m (energy ${this.energy})`);
  }

  speak(): string {
    return "...";
  }
}

// extends: Dog gets everything from Animal.
class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name, 20); // must call the parent constructor first
  }

  // override: replace a parent method.
  override speak(): string {
    return "Woof!";
  }

  fetch() {
    this.energy -= 2; // protected: OK inside a subclass
    console.log(`${this.name} fetched the ball`);
  }
}

const rex = new Dog("Rex", "Shiba");
rex.move(5);
rex.fetch();
console.log(rex.name, rex.breed, rex.speak());

// Polymorphism: treat different subclasses as the parent type.
class Cat extends Animal {
  override speak() {
    return "Meow";
  }
}
const animals: Animal[] = [rex, new Cat("Tama")];
for (const a of animals) console.log(`${a.name} says ${a.speak()}`);

// abstract: a class you can't create directly. Subclasses must fill in the blanks.
abstract class Shape {
  abstract area(): number; // no body

  describe(): string {
    return `${this.constructor.name} with area ${this.area().toFixed(2)}`;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}
class Rect extends Shape {
  constructor(private w: number, private h: number) {
    super();
  }
  area() {
    return this.w * this.h;
  }
}
// new Shape(); // ERROR: Cannot create an instance of an abstract class.
const shapes: Shape[] = [new Circle(1), new Rect(2, 3)];
shapes.forEach((s) => console.log(s.describe()));

// implements: a class promises to match an interface.
interface Printable {
  print(): void;
}
class Invoice implements Printable {
  constructor(private total: number) {}
  print() {
    console.log(`Invoice total: ${this.total}`);
  }
}
const docs: Printable[] = [new Invoice(99)];
docs.forEach((d) => d.print());
