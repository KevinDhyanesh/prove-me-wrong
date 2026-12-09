// Runs before `npm run dev`. Prints plain fixes for the usual setup problems.
import { existsSync, readFileSync } from "node:fs";

const major = Number(process.versions.node.split(".")[0]);
if (major < 22) {
  console.error(`\n[setup] Node ${process.versions.node} is too old. Install Node 22 or newer from https://nodejs.org, close this window, open a new one, and try again.\n`);
  process.exit(1);
}
if (!existsSync("node_modules/next")) {
  console.error("\n[setup] Packages are not installed. Run:  npm install   (on Windows PowerShell: npm.cmd install)\n");
  process.exit(1);
}
const env = existsSync(".env.local") ? readFileSync(".env.local", "utf8") : "";
if (!/^\s*ANTHROPIC_API_KEY\s*=\s*\S+/m.test(env)) {
  console.warn("\n[setup] No ANTHROPIC_API_KEY in .env.local. The page will open, but 'Make the case against it' will fail.");
  console.warn("        Fix: copy .env.example to .env.local and paste your key after ANTHROPIC_API_KEY=\n");
}
