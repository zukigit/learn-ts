// throw + try / catch / finally
function divide(a: number, b: number): number {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

try {
  console.log(divide(10, 2));
  console.log(divide(1, 0)); // throws
  console.log("never printed");
} catch (err) {
  // `err` is `unknown` - anything can be thrown in JS!
  if (err instanceof Error) {
    console.log("Caught:", err.message);
  }
} finally {
  console.log("finally always runs");
}

// Custom error classes
class ValidationError extends Error {
  constructor(
    public field: string,
    message: string,
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

class NotFoundError extends Error {
  override name = "NotFoundError";
}

function findUser(id: number): string {
  if (id < 0) throw new ValidationError("id", "id must be positive");
  if (id > 10) throw new NotFoundError(`user ${id} not found`);
  return `user-${id}`;
}

for (const id of [1, -5, 99]) {
  try {
    console.log("found:", findUser(id));
  } catch (err) {
    if (err instanceof ValidationError) {
      console.log(`Invalid ${err.field}: ${err.message}`);
    } else if (err instanceof NotFoundError) {
      console.log(`${err.name}: ${err.message}`);
    } else {
      throw err; // unknown error: re-throw it
    }
  }
}

// Error cause: wrap an error with more context.
try {
  try {
    JSON.parse("{bad json");
  } catch (e) {
    throw new Error("Failed to load config", { cause: e });
  }
} catch (e) {
  const err = e as Error;
  console.log(err.message, "<- caused by:", (err.cause as Error).name);
}

// ---- The "Result" pattern: return errors instead of throwing ----
// The function's type tells the caller it can fail.
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

function parseAge(text: string): Result<number> {
  const n = Number(text);
  if (Number.isNaN(n)) return { ok: false, error: `"${text}" is not a number` };
  if (n < 0) return { ok: false, error: "age cannot be negative" };
  return { ok: true, value: n };
}

for (const input of ["30", "abc", "-1"]) {
  const r = parseAge(input);
  if (r.ok) console.log("age:", r.value);
  else console.log("error:", r.error);
}
