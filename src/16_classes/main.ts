class BankAccount {
  // Fields with types. `readonly` can only be set in the constructor.
  readonly owner: string;
  private balance: number; // only code inside this class can use it
  #pin: string;            // JavaScript private field (truly hidden at runtime)

  // static: belongs to the class itself, not to each object.
  static bankName = "TS Bank";
  static accountCount = 0;

  constructor(owner: string, initial: number = 0, pin: string = "0000") {
    this.owner = owner;
    this.balance = initial;
    this.#pin = pin;
    BankAccount.accountCount++;
  }

  // Methods
  deposit(amount: number): void {
    if (amount <= 0) throw new Error("amount must be positive");
    this.balance += amount;
  }

  withdraw(amount: number, pin: string): boolean {
    if (pin !== this.#pin || amount > this.balance) return false;
    this.balance -= amount;
    return true;
  }

  // Getter: used like a property, `account.summary`
  get summary(): string {
    return `${this.owner}: $${this.balance}`;
  }
}

const acc = new BankAccount("Ann", 100, "1234");
acc.deposit(50);
console.log(acc.summary);
console.log("withdraw wrong pin:", acc.withdraw(10, "0000"));
console.log("withdraw right pin:", acc.withdraw(10, "1234"));
console.log(acc.summary);
// acc.balance = 1_000_000; // ERROR: 'balance' is private
// acc.owner = "Eve";      // ERROR: 'owner' is read-only

new BankAccount("Bob");
console.log(BankAccount.bankName, "accounts:", BankAccount.accountCount);

// Getter + setter pair with validation.
class Temperature {
  private celsius = 0;

  get fahrenheit(): number {
    return this.celsius * 1.8 + 32;
  }
  set fahrenheit(f: number) {
    this.celsius = (f - 32) / 1.8;
  }
}
const t = new Temperature();
t.fahrenheit = 212;
console.log("212F in F:", t.fahrenheit);

// Classes are also types.
function printOwner(a: BankAccount) {
  console.log("owner is", a.owner);
}
printOwner(acc);
console.log("instanceof:", acc instanceof BankAccount);
