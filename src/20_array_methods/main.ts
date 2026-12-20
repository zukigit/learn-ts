type Product = { name: string; price: number; category: string; inStock: boolean };

const products: Product[] = [
  { name: "Laptop", price: 1200, category: "tech", inStock: true },
  { name: "Mouse", price: 25, category: "tech", inStock: false },
  { name: "Desk", price: 300, category: "furniture", inStock: true },
  { name: "Chair", price: 150, category: "furniture", inStock: true },
  { name: "Monitor", price: 400, category: "tech", inStock: true },
];

// map: transform each item -> new array
const names = products.map((p) => p.name);
console.log("map:", names);

// filter: keep items that pass a test
const available = products.filter((p) => p.inStock);
console.log("filter:", available.map((p) => p.name));

// reduce: combine everything into one value
const total = products.reduce((sum, p) => sum + p.price, 0);
console.log("reduce total:", total);

// find / findIndex / findLast
const desk = products.find((p) => p.name === "Desk"); // Product | undefined
console.log("find:", desk?.price, " findIndex:", products.findIndex((p) => p.price > 1000));

// some / every
console.log("some out of stock?", products.some((p) => !p.inStock));
console.log("every price > 10?", products.every((p) => p.price > 10));

// includes / indexOf for simple values
console.log("includes Desk?", names.includes("Desk"));

// sort - CHANGES the original array! Use toSorted() for a copy.
const byPrice = products.toSorted((a, b) => a.price - b.price);
console.log("cheapest first:", byPrice.map((p) => `${p.name}:${p.price}`));

// Other non-mutating copies: toReversed, toSpliced, with
console.log("reversed:", names.toReversed());
console.log("with(0, 'PC'):", names.with(0, "PC"));

// slice (copy part) vs splice (mutate)
console.log("slice(1, 3):", names.slice(1, 3));

// Chaining
const expensiveTech = products
  .filter((p) => p.category === "tech")
  .filter((p) => p.price > 100)
  .map((p) => p.name.toUpperCase());
console.log("chain:", expensiveTech);

// flat / flatMap
const nested = [[1, 2], [3], [4, 5]];
console.log("flat:", nested.flat());
console.log("flatMap:", ["a b", "c d"].flatMap((s) => s.split(" ")));

// Grouping
const byCategory = Object.groupBy(products, (p) => p.category);
console.log("groupBy:", Object.keys(byCategory), byCategory.tech?.length);

// Creating arrays
console.log("Array.from:", Array.from({ length: 5 }, (_, i) => i * i));
console.log("fill:", new Array(3).fill("x"));

// forEach - when you only want side effects
products.slice(0, 2).forEach((p, i) => console.log(`${i + 1}. ${p.name}`));
