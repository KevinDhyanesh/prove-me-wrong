// Runs before `npm run dev`. Prints plain fixes for the usual setup problems.
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";

const major = Number(process.versions.node.split(".")[0]);
if (major < 22) {
  console.error(`\n[setup] Node ${process.versions.node} is too old. Install Node 22 or newer from https://nodejs.org, close this window, open a new one, and try again.\n`);
  process.exit(1);
}
if (!existsSync("node_modules/next")) {
  console.error("\n[setup] Packages are not installed. Run:  npm install   (on Windows PowerShell: npm.cmd install)\n");
  process.exit(1);
}
// Next.js needs a native compiler file for this computer. A broken or interrupted install
// leaves one that won't load ("is not a valid Win32 application").
const require = createRequire(import.meta.url);
const variants = { win32: ["msvc"], linux: ["gnu", "musl"], darwin: [""] }[process.platform] ?? [""];
const names = variants.map((v) => `@next/swc-${process.platform}-${process.arch}${v ? "-" + v : ""}`);
const present = names.filter((n) => existsSync(`node_modules/${n}`));
if (present.length) {
  const errors = [];
  for (const n of present) { try { require(n); errors.length = 0; break; } catch (e) { errors.push(`${n}: ${e.message.split("\n")[0]}`); } }
  if (errors.length) {
    const win = process.platform === "win32";
    console.error(`\n[setup] The Next.js compiler file is damaged or doesn't match this computer:\n        ${errors[0]}`);
    console.error(`        Fix: delete the installed packages and install again, from the prove-me-wrong folder:`);
    console.error(win ? "          Remove-Item -Recurse -Force app\\node_modules\n          npm.cmd cache clean --force\n          npm.cmd run setup\n" : "          rm -rf app/node_modules && npm cache clean --force && npm run setup\n");
    console.error(`        Node here is ${process.version} for ${process.platform}/${process.arch}. On Windows it must be the x64 (64-bit) installer from nodejs.org.\n`);
    process.exit(1);
  }
}
const env = existsSync(".env.local") ? readFileSync(".env.local", "utf8") : "";
if (!/^[ \t]*(GEMINI|ANTHROPIC)_API_KEY[ \t]*=[ \t]*\S+/m.test(env)) {
  console.warn("\n[setup] No GEMINI_API_KEY in .env.local. The page will open, but 'Make the case against it' will fail.");
  console.warn("        Fix: copy .env.example to .env.local and paste your key after GEMINI_API_KEY=\n");
}
