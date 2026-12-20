// Without generics you lose type information:
function firstAny(arr: any[]): any {
  return arr[0];
}
const lost = firstAny([1, 2, 3]); // any :(

// A generic function: T is a "type parameter", filled in when called.
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
const n = first([1, 2, 3]);       // number | undefined
const s = first(["a", "b"]);      // string | undefined
const explicit = first<boolean>([true]);
console.log(lost, n, s, explicit);

// Multiple type parameters
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
const p = pair("age", 30); // [string, number]
console.log(p);

// Generic types and interfaces
interface Box<T> {
  value: T;
}
const numBox: Box<number> = { value: 42 };
const strBox: Box<string> = { value: "hi" };
console.log(numBox, strBox);

type ApiResponse<T> = { data: T; status: number };
const res: ApiResponse<string[]> = { data: ["a", "b"], status: 200 };
console.log(res.data.length);

// Constraints: T must have certain properties.
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(longest("apple", "kiwi"), longest([1, 2], [1, 2, 3]));
// longest(10, 20); // ERROR: number has no 'length'

// keyof constraint: K must be a key of T.
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { name: "Ann", age: 30 };
const age = getProp(user, "age"); // number
// getProp(user, "email"); // ERROR
console.log("age:", age);

// Default type parameter
type Container<T = string> = { items: T[] };
const c: Container = { items: ["default is string"] };
console.log(c);

// Generic class
class Stack<T> {
  private items: T[] = [];
  push(item: T) {
    this.items.push(item);
  }
  pop(): T | undefined {
    return this.items.pop();
  }
  peek(): T | undefined {
    return this.items.at(-1);
  }
  get size() {
    return this.items.length;
  }
}
const stack = new Stack<number>();
stack.push(1);
stack.push(2);
// stack.push("3"); // ERROR
console.log("pop:", stack.pop(), "peek:", stack.peek(), "size:", stack.size);

// Generic functions as arguments (like Array.map)
function mapArray<T, U>(arr: T[], fn: (item: T) => U): U[] {
  const out: U[] = [];
  for (const item of arr) out.push(fn(item));
  return out;
}
console.log(mapArray([1, 2, 3], (x) => `#${x}`)); // string[]
