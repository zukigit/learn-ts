const text = "  Hello, TypeScript World!  ";

// Trimming and case
console.log(`[${text.trim()}]`, `[${text.trimStart()}]`);
console.log(text.toUpperCase(), "|", text.toLowerCase());

const s = text.trim();
// Length and access
console.log("length:", s.length, "first:", s[0], "last:", s.at(-1));

// Searching
console.log("includes 'Type':", s.includes("Type"));
console.log("startsWith 'Hello':", s.startsWith("Hello"));
console.log("endsWith '!':", s.endsWith("!"));
console.log("indexOf 'o':", s.indexOf("o"), " lastIndexOf 'o':", s.lastIndexOf("o"));

// Extracting
console.log("slice(7, 17):", s.slice(7, 17));
console.log("slice(-6):", s.slice(-6));

// Splitting and joining
const words = s.split(" ");
console.log("split:", words);
console.log("join:", words.join("-"));

// Replacing
console.log(s.replace("o", "0"));    // first only
console.log(s.replaceAll("o", "0")); // all

// Repeat and pad
console.log("ab".repeat(3), "7".padStart(3, "0"));

// Strings are immutable: methods return NEW strings.
const original = "abc";
const upper = original.toUpperCase();
console.log(original, upper);

// Loop over characters
for (const ch of "hey") process.stdout.write(ch + " ");
console.log();

// Characters and codes
console.log("A".charCodeAt(0), String.fromCharCode(66));

// Regular expressions
const log = "user=ann id=42 user=bob id=7";
const ids = log.match(/\d+/g); // all numbers
console.log("ids:", ids);
const named = /user=(?<name>\w+)/.exec(log);
console.log("first user:", named?.groups?.["name"]);
for (const m of log.matchAll(/user=(\w+) id=(\d+)/g)) {
  console.log(`  ${m[1]} -> ${m[2]}`);
}
console.log("is email?", /^[^@\s]+@[^@\s]+\.\w+$/.test("a@b.com"));

// Comparing and sorting strings
console.log(["b", "a", "C"].sort());                                 // uppercase first
console.log(["b", "a", "C"].sort((x, y) => x.localeCompare(y)));    // natural
