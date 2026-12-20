// `type` gives a name to any type.
type UserId = number;
type Point = { x: number; y: number };

// `interface` describes the shape of an object.
interface User {
  id: UserId;
  name: string;
  email?: string;
}

const origin: Point = { x: 0, y: 0 };
const ann: User = { id: 1, name: "Ann" };
console.log(origin, ann);

// Extending an interface.
interface Admin extends User {
  permissions: string[];
}
const boss: Admin = { id: 2, name: "Boss", permissions: ["all"] };
console.log(boss);

// Combining types with & (intersection).
type Timestamps = { createdAt: Date; updatedAt: Date };
type Post = { title: string } & Timestamps;
const post: Post = { title: "Hi", createdAt: new Date(0), updatedAt: new Date(0) };
console.log(post.title, post.createdAt.toISOString());

// Interfaces can describe methods too.
interface Shape {
  name: string;
  area(): number;
}
const square: Shape = {
  name: "square",
  area() {
    return 4 * 4;
  },
};
console.log(square.name, square.area());

// Interface merging: declaring the same interface twice adds fields.
interface Settings {
  theme: string;
}
interface Settings {
  fontSize: number;
}
const settings: Settings = { theme: "dark", fontSize: 14 };
console.log(settings);

// Only `type` can do these:
type Status = "active" | "banned";            // unions
type Pair = [string, number];                // tuples
type Callback = (data: string) => void;      // function types (interface can too, but less nice)

const s: Status = "active";
const p: Pair = ["a", 1];
const cb: Callback = (d) => console.log("callback got", d);
console.log(s, p);
cb("data");

// Structural typing: the NAME doesn't matter, only the shape.
interface Point2D {
  x: number;
  y: number;
}
const pt: Point2D = origin; // Point and Point2D are compatible!
console.log("structural:", pt);
