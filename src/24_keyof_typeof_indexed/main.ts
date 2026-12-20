// typeof (in a TYPE position): get the type of a value.
const defaultConfig = {
  host: "localhost",
  port: 8080,
  debug: false,
};
type Config = typeof defaultConfig; // { host: string; port: number; debug: boolean }

const prodConfig: Config = { host: "example.com", port: 443, debug: false };
console.log(prodConfig);

// keyof: union of an object type's keys.
type ConfigKey = keyof Config; // "host" | "port" | "debug"
const key: ConfigKey = "port";
console.log("key:", key);

// Indexed access: T["prop"] gets the type of a property.
type Port = Config["port"];              // number
type HostOrPort = Config["host" | "port"]; // string | number
const p: Port = 3000;
const hp: HostOrPort = "x";
console.log(p, hp);

// Combining them: a type-safe setter.
function setConfig<K extends keyof Config>(cfg: Config, k: K, value: Config[K]) {
  cfg[k] = value;
}
setConfig(prodConfig, "port", 8443);
// setConfig(prodConfig, "port", "8443"); // ERROR: string is not number
console.log("after set:", prodConfig.port);

// Arrays: T[number] = element type.
const roles = ["admin", "editor", "viewer"] as const;
type Role = (typeof roles)[number]; // "admin" | "editor" | "viewer"
const r: Role = "editor";
console.log("role:", r);

// Get the type of a function's return / parameters (preview of lesson 25).
function createUser(name: string, age: number) {
  return { id: Math.random(), name, age };
}
type User = ReturnType<typeof createUser>;
type CreateArgs = Parameters<typeof createUser>; // [name: string, age: number]
const args: CreateArgs = ["Ann", 30];
const u: User = createUser(...args);
console.log(u.name, u.age);

// Nested indexed access
type Api = { user: { profile: { avatar: string } } };
type Avatar = Api["user"]["profile"]["avatar"]; // string
const av: Avatar = "pic.png";
console.log(av);

// keyof with Object.keys: Object.keys returns string[], not keyof T.
for (const k of Object.keys(defaultConfig) as Array<keyof Config>) {
  console.log(`  ${k} = ${defaultConfig[k]}`);
}
