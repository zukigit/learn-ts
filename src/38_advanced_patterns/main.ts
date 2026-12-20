// ===== 1. Branded types: different meanings, same underlying type =====
type Brand<T, B extends string> = T & { readonly __brand: B };
type UserId = Brand<number, "UserId">;
type OrderId = Brand<number, "OrderId">;

const UserId = (n: number) => n as UserId;
const OrderId = (n: number) => n as OrderId;

function getUser(id: UserId) {
  return `user #${id}`;
}
const uid = UserId(7);
const oid = OrderId(7);
console.log(getUser(uid));
// getUser(oid); // ERROR: OrderId is not UserId
// getUser(7);   // ERROR: plain number is not UserId
void oid;

// Brands + validation = "parse, don't validate"
type Email = Brand<string, "Email">;
function parseEmail(s: string): Email | null {
  return /^[^@\s]+@[^@\s]+$/.test(s) ? (s as Email) : null;
}
function sendMail(to: Email) {
  console.log("sending to", to);
}
const email = parseEmail("ann@example.com");
if (email) sendMail(email); // only validated emails get through

// ===== 2. Type-safe event emitter =====
class Emitter<Events extends Record<string, unknown>> {
  private handlers: { [E in keyof Events]?: Array<(payload: Events[E]) => void> } = {};

  on<E extends keyof Events>(event: E, fn: (payload: Events[E]) => void): () => void {
    (this.handlers[event] ??= []).push(fn);
    return () => {
      this.handlers[event] = this.handlers[event]?.filter((h) => h !== fn);
    };
  }

  emit<E extends keyof Events>(event: E, payload: Events[E]): void {
    this.handlers[event]?.forEach((fn) => fn(payload));
  }
}

const bus = new Emitter<{ login: { user: string }; tick: number }>();
const off = bus.on("login", (p) => console.log("login event:", p.user));
bus.on("tick", (n) => console.log("tick", n.toFixed(1)));
bus.emit("login", { user: "ann" });
bus.emit("tick", 1);
// bus.emit("tick", "1");   // ERROR
// bus.emit("logout", {});  // ERROR: unknown event
off();
bus.emit("login", { user: "nobody hears this" });

// ===== 3. Builder with types that track progress =====
type Req = { url?: string; method?: "GET" | "POST" };

class RequestBuilder<T extends Req = {}> {
  constructor(private req: T) {}
  url(url: string) {
    return new RequestBuilder({ ...this.req, url });
  }
  method(method: "GET" | "POST") {
    return new RequestBuilder({ ...this.req, method });
  }
  // build() only exists once url AND method are set.
  build(this: RequestBuilder<{ url: string; method: "GET" | "POST" }>) {
    return `${this.req.method} ${this.req.url}`;
  }
}
const request = new RequestBuilder({}).url("/api").method("POST").build();
// new RequestBuilder({}).url("/api").build(); // ERROR: method missing
console.log("builder:", request);

// ===== 4. Exhaustive object maps with Record + satisfies =====
type Status = "draft" | "published" | "archived";
const statusLabel = {
  draft: "📝 Draft",
  published: "✅ Live",
  archived: "📦 Archived",
} satisfies Record<Status, string>; // forget one -> compile error
console.log(Object.values(statusLabel).join(" | "));

// ===== 5. Deep types: paths into an object =====
type Paths<T> = T extends object
  ? { [K in keyof T & string]: K | `${K}.${Paths<T[K]>}` }[keyof T & string]
  : never;

const settings = { ui: { theme: "dark", font: { size: 14 } }, lang: "en" };
type SettingPath = Paths<typeof settings>;
// "ui" | "ui.theme" | "ui.font" | "ui.font.size" | "lang"

function get(obj: object, path: SettingPath): unknown {
  return path.split(".").reduce<any>((o, k) => o?.[k], obj);
}
console.log("deep get:", get(settings, "ui.font.size"));
// get(settings, "ui.colour"); // ERROR

// ===== 6. readonly parameters for safer APIs =====
function sumAll(nums: readonly number[]): number {
  // nums.push(1); // ERROR: the function promises not to modify input
  return nums.reduce((a, b) => a + b, 0);
}
console.log("sumAll:", sumAll([1, 2, 3]));

// ===== 7. `using` - automatic cleanup (explicit resource management) =====
function openResource(name: string) {
  console.log(`open ${name}`);
  return {
    name,
    [Symbol.dispose]() {
      console.log(`close ${name}`);
    },
  };
}
{
  using r = openResource("db-connection");
  console.log(`working with ${r.name}`);
} // automatically closed here, even if an error is thrown
