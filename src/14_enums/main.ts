// Numeric enum: members get numbers 0, 1, 2...
enum Direction {
  Up,
  Down,
  Left,
  Right,
}
console.log("Direction.Up =", Direction.Up, " Direction.Left =", Direction.Left);
console.log("reverse mapping:", Direction[2]); // "Left"

// String enum: you choose each value. Easier to debug.
enum LogLevel {
  Info = "INFO",
  Warn = "WARN",
  Error = "ERROR",
}

function log(level: LogLevel, msg: string) {
  console.log(`[${level}] ${msg}`);
}
log(LogLevel.Warn, "disk almost full");
// log("WARN", "x"); // ERROR: string is not assignable to LogLevel

// Enums work well with switch.
function arrow(d: Direction): string {
  switch (d) {
    case Direction.Up:
      return "↑";
    case Direction.Down:
      return "↓";
    case Direction.Left:
      return "←";
    case Direction.Right:
      return "→";
  }
}
console.log(arrow(Direction.Up), arrow(Direction.Right));

// ---- The modern alternative: `as const` object + union type ----
// Many TS projects prefer this. It is plain JavaScript, no special syntax.
const Color = {
  Red: "red",
  Green: "green",
  Blue: "blue",
} as const;

type Color = (typeof Color)[keyof typeof Color]; // "red" | "green" | "blue"

function paint(c: Color) {
  console.log("painting", c);
}
paint(Color.Red);
paint("blue"); // plain strings also work here
