// An object type written inline.
const book: { title: string; pages: number } = {
  title: "The TS Book",
  pages: 300,
};
console.log(book.title, book.pages);

// Optional (?) and readonly properties.
const car: { readonly id: number; brand: string; color?: string } = {
  id: 1,
  brand: "Toyota",
};
car.brand = "Honda";      // OK
// car.id = 2;            // ERROR: Cannot assign to 'id' because it is a read-only property.
console.log(car, "color:", car.color); // color is undefined

// Extra properties are caught when you write an object literal directly.
// const bad: { x: number } = { x: 1, y: 2 }; // ERROR: 'y' does not exist in type

// Destructuring with renaming and defaults.
const { title, pages: pageCount, author = "unknown" } = { ...book, author: undefined };
console.log(title, pageCount, author);

// Spread: copy an object and override some fields.
const updated = { ...book, pages: 350 };
console.log("original:", book.pages, "updated:", updated.pages);

// Shorthand properties and computed keys.
const name = "Ann";
const key = "level";
const player = { name, [key]: 5 }; // { name: "Ann", level: 5 }
console.log(player);

// Methods inside objects.
const counter = {
  value: 0,
  increment() {
    this.value++;
    return this.value;
  },
};
counter.increment();
console.log("counter:", counter.increment());

// Index signature: an object used like a dictionary.
const prices: { [item: string]: number } = {};
prices["apple"] = 1.2;
prices["bread"] = 2.5;
console.log(prices);

// Useful built-ins.
console.log("keys:", Object.keys(prices));
console.log("values:", Object.values(prices));
console.log("entries:", Object.entries(prices));
console.log("has apple?", "apple" in prices);
