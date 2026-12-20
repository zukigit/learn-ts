// string
const greeting: string = 'single' + " double " + `backtick`;
console.log(greeting);

// number: ONE type for integers and decimals (64-bit float).
const int: number = 42;
const float: number = 3.14;
const hex: number = 0xff;
const binary: number = 0b1010;
console.log(int, float, hex, binary);
console.log("0.1 + 0.2 =", 0.1 + 0.2); // floating point surprise!
console.log("10 / 3 =", 10 / 3, "  integer division:", Math.floor(10 / 3));
console.log("1 / 0 =", 1 / 0, "  0 / 0 =", 0 / 0); // Infinity, NaN
console.log("max safe integer:", Number.MAX_SAFE_INTEGER);

// bigint: whole numbers of any size. Ends with `n`.
const huge: bigint = 9_007_199_254_740_993n;
console.log("bigint:", huge * 2n);
// const mix = huge + 1; // ERROR: cannot mix bigint and number

// boolean
const isReady: boolean = 5 > 3;
console.log("isReady:", isReady);

// null and undefined
const nothing: null = null;           // "empty on purpose"
let notSetYet: undefined = undefined; // "not assigned yet"
console.log(nothing, notSetYet);

// symbol: a unique value, mostly used as special object keys.
const id1: symbol = Symbol("id");
const id2: symbol = Symbol("id");
console.log("symbols equal?", id1 === id2); // false

// typeof tells you the runtime type.
console.log(typeof "hi", typeof 1, typeof 1n, typeof true, typeof undefined, typeof null);

// Converting between types.
console.log(Number("42") + 1, String(42) + 1, Boolean(""), parseInt("12px"), parseFloat("3.5kg"));
