const temp = 22;

// if / else if / else
if (temp > 30) {
  console.log("hot");
} else if (temp > 15) {
  console.log("nice");
} else {
  console.log("cold");
}

// Ternary: condition ? a : b
const label = temp > 20 ? "warm" : "cool";
console.log("label:", label);

// Always use === (strict equality). == does weird conversions.
// In plain JS: 0 == "0" is true, "" == 0 is true, null == undefined is true...
// TypeScript even refuses to compare a number with a string using ===.
const a: number = 0;
console.log("a === 0:", a === 0);

// switch
const day: string = "sat";
switch (day) {
  case "sat":
  case "sun":
    console.log("weekend");
    break; // don't forget break!
  default:
    console.log("weekday");
}

// Classic for loop
for (let i = 0; i < 3; i++) {
  console.log("for i =", i);
}

// for...of: loop over VALUES of an array (or string, Map, Set...)
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log("fruit:", fruit);
}

// for...in: loop over KEYS of an object
const scores = { ann: 90, bob: 75 };
for (const name in scores) {
  console.log("key:", name);
}

// while + break + continue
let n = 0;
while (true) {
  n++;
  if (n % 2 === 0) continue; // skip even numbers
  if (n > 7) break;          // stop the loop
  console.log("odd:", n);
}

// do...while runs at least once
let tries = 0;
do {
  tries++;
} while (tries < 3);
console.log("tries:", tries);

// Truthy / falsy: these are all "falsy"
for (const v of [false, 0, "", null, undefined, NaN]) {
  if (!v) console.log("falsy:", v);
}
