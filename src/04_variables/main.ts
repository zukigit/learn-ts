// `const`: cannot be reassigned. Use this by default.
const MAX_USERS = 100;
// MAX_USERS = 200; // ERROR: Cannot assign to 'MAX_USERS' because it is a constant.

// `let`: can be reassigned.
let count = 0;
count = count + 1;
count += 1;
count++;
console.log("count =", count);

// const does NOT make objects immutable - only the binding.
const user = { name: "Ann", age: 30 };
user.age = 31; // OK, we change a property, not the variable
console.log(user);

// Block scope: let/const only exist inside their { } block.
{
  const inner = "I live in this block";
  console.log(inner);
}
// console.log(inner); // ERROR: Cannot find name 'inner'.

// Literal types: a `const` string gets the most specific type.
const direction = "left"; // type is "left", not string
let direction2 = "left";  // type is string
console.log(direction, direction2, MAX_USERS);

// `var` is the old way. It ignores block scope - avoid it.
if (true) {
  var oldStyle = "visible outside the block!";
}
console.log(oldStyle);
