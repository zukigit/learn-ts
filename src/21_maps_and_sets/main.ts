// Map<K, V>: a real key -> value dictionary.
const stock = new Map<string, number>();
stock.set("apple", 5);
stock.set("banana", 0);
stock.set("cherry", 12);

console.log("size:", stock.size);
console.log("apple:", stock.get("apple"));
console.log("grape:", stock.get("grape")); // undefined
console.log("has banana?", stock.has("banana"));

stock.delete("banana");

// Iterate in insertion order.
for (const [fruit, qty] of stock) {
  console.log(`  ${fruit}: ${qty}`);
}
console.log("keys:", [...stock.keys()], "values:", [...stock.values()]);

// Update a value (get + set).
stock.set("apple", (stock.get("apple") ?? 0) + 1);

// Counting words is a classic Map job.
const text = "the cat and the hat and the bat";
const counts = new Map<string, number>();
for (const w of text.split(" ")) {
  counts.set(w, (counts.get(w) ?? 0) + 1);
}
console.log("counts:", counts);

// Map keys can be ANY type - even objects.
const userA = { name: "Ann" };
const visits = new Map<object, number>([[userA, 3]]);
console.log("visits of userA:", visits.get(userA));

// Convert between Map and object.
const obj = Object.fromEntries(stock);
const back = new Map(Object.entries(obj));
console.log("obj:", obj, "back:", back);

// Map.groupBy
const nums = [1, 2, 3, 4, 5, 6];
console.log(Map.groupBy(nums, (n) => (n % 2 === 0 ? "even" : "odd")));

// Set<T>: unique values only.
const tags = new Set<string>(["ts", "js", "ts", "node"]);
console.log("set:", tags, "size:", tags.size);
tags.add("deno");
tags.add("js"); // already there, ignored
console.log("has ts?", tags.has("ts"));

// Remove duplicates from an array.
const unique = [...new Set([3, 1, 3, 2, 1])];
console.log("unique:", unique);

// Set operations (ES2025)
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5]);
console.log("union:", a.union(b));
console.log("intersection:", a.intersection(b));
console.log("difference:", a.difference(b));
