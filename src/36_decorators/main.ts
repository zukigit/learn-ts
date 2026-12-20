// Decorators (TC39 standard, TypeScript 5+): functions that wrap classes,
// methods, fields, or accessors. Used heavily by frameworks (Angular, NestJS...).

// ---- Method decorator: log calls ----
function log<This, Args extends unknown[], Return>(
  target: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
) {
  const name = String(context.name);
  return function (this: This, ...args: Args): Return {
    console.log(`-> ${name}(${args.join(", ")})`);
    const result = target.call(this, ...args);
    console.log(`<- ${name} = ${String(result)}`);
    return result;
  };
}

// ---- Decorator factory: a function that RETURNS a decorator ----
function retry(times: number) {
  return function <This, Args extends unknown[], Return>(
    target: (this: This, ...args: Args) => Return,
    _context: ClassMethodDecoratorContext,
  ) {
    return function (this: This, ...args: Args): Return {
      let lastError: unknown;
      for (let i = 1; i <= times; i++) {
        try {
          return target.call(this, ...args);
        } catch (e) {
          lastError = e;
          console.log(`  attempt ${i} failed`);
        }
      }
      throw lastError;
    };
  };
}

// ---- Method decorator using addInitializer: auto-bind `this` ----
function bound<This, T extends (this: This, ...args: any[]) => any>(
  target: T,
  context: ClassMethodDecoratorContext<This, T>,
) {
  context.addInitializer(function (this: This) {
    (this as any)[context.name] = target.bind(this);
  });
}

// ---- Field decorator: transform the initial value ----
function uppercase<This>(_target: undefined, _context: ClassFieldDecoratorContext<This, string>) {
  return (initial: string) => initial.toUpperCase();
}

// ---- Class decorator: register classes ----
const registry: string[] = [];
function register<T extends abstract new (...args: any[]) => any>(target: T, context: ClassDecoratorContext<T>) {
  registry.push(String(context.name));
  return target;
}

@register
class Calculator {
  @uppercase brand = "casio";
  private attempts = 0;

  @log
  add(a: number, b: number): number {
    return a + b;
  }

  @retry(3)
  flaky(): string {
    this.attempts++;
    if (this.attempts < 3) throw new Error("flaky failure");
    return "success on attempt " + this.attempts;
  }

  @bound
  whoAmI(): string {
    return `I am a ${this.brand} calculator`;
  }
}

const calc = new Calculator();
calc.add(2, 3);
console.log(calc.flaky());
const detached = calc.whoAmI; // would lose `this` without @bound
console.log(detached());
console.log("brand:", calc.brand);
console.log("registered classes:", registry);
