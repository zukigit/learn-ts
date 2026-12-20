const user = "Zuki";
const items = 3;
const price = 4.5;

// Template literals use backticks and ${...} to insert values.
console.log(`Hello, ${user}!`);
console.log(`You bought ${items} items. Total: ${items * price}`);

// Format numbers.
console.log(`Total (2 decimals): ${(items * price).toFixed(2)}`);
console.log(`Padded: [${String(items).padStart(5, "0")}]`);
console.log(`Left:   [${"hi".padEnd(6)}]  Right: [${"hi".padStart(6)}]`);

// Multi-line strings.
const receipt = `
  Receipt
  -------
  Items: ${items}
  Price: ${price}
`;
console.log(receipt);

// Other console helpers.
console.error("console.error writes to stderr");
console.table([
  { name: "apple", qty: 2 },
  { name: "bread", qty: 1 },
]);

// Objects are printed nicely too.
console.log({ user, items, price });
// %o / %s / %d format specifiers also work, like printf.
console.log("%s has %d items", user, items);
