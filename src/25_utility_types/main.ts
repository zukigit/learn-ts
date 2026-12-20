interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
}

// Partial<T>: all properties optional. Great for "update" objects.
function updateUser(user: User, changes: Partial<User>): User {
  return { ...user, ...changes };
}
const ann: User = { id: 1, name: "Ann", email: "ann@x.com" };
console.log(updateUser(ann, { name: "Annie" }));

// Required<T>: all properties required.
const full: Required<User> = { id: 2, name: "Bob", email: "b@x.com", age: 40 };

// Readonly<T>: nothing can be changed.
const frozen: Readonly<User> = ann;
// frozen.name = "x"; // ERROR

// Pick<T, Keys>: keep only some properties.
type UserPreview = Pick<User, "id" | "name">;
const preview: UserPreview = { id: 1, name: "Ann" };

// Omit<T, Keys>: remove some properties.
type NewUser = Omit<User, "id">;
const draft: NewUser = { name: "Cy", email: "c@x.com" };
console.log(full, frozen.name, preview, draft);

// Record<Keys, Value>: object with these keys, all with this value type.
type Role = "admin" | "user" | "guest";
const permissions: Record<Role, string[]> = {
  admin: ["read", "write", "delete"],
  user: ["read", "write"],
  guest: ["read"],
};
console.log(permissions.guest);

// Exclude / Extract: filter union members.
type Status = "active" | "pending" | "banned" | "deleted";
type Visible = Exclude<Status, "banned" | "deleted">; // "active" | "pending"
type Bad = Extract<Status, "banned" | "deleted" | "other">; // "banned" | "deleted"
const v: Visible = "pending";
const b: Bad = "banned";

// NonNullable: remove null and undefined.
type MaybeName = string | null | undefined;
const name: NonNullable<MaybeName> = "definitely a string";
console.log(v, b, name);

// Function helpers
function makeOrder(item: string, qty: number) {
  return { item, qty, createdAt: new Date() };
}
type Order = ReturnType<typeof makeOrder>;
type OrderArgs = Parameters<typeof makeOrder>;
const args: OrderArgs = ["pen", 3];
const order: Order = makeOrder(...args);
console.log(order.item, order.qty);

// Awaited: unwrap a Promise type.
type Data = Awaited<Promise<Promise<number>>>; // number
const d: Data = 5;

// Case helpers for string literal types.
type Shout = Uppercase<"hello">; // "HELLO"
type Cap = Capitalize<"world">;  // "World"
const sh: Shout = "HELLO";
const cp: Cap = "World";
console.log(d, sh, cp);

// Combining utilities
type UserUpdate = Partial<Omit<User, "id">> & Pick<User, "id">;
const upd: UserUpdate = { id: 1, email: "new@x.com" };
console.log(upd);
