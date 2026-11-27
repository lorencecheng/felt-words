import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";

// 0) assets/art/*.webp -> src/clay.ts
execSync("node tools/inline-art.mjs", { stdio: "inherit" });

// 1) 类型检查
execSync("./node_modules/.bin/tsc --noEmit", { stdio: "inherit" });

// 2) 转译 + 打包成 IIFE
mkdirSync("dist", { recursive: true });
execSync(
  './node_modules/.bin/esbuild src/main.ts --bundle --format=iife --target=es2020 --outfile=dist/main.js',
  { stdio: "inherit" }
);

// 3) 内联进单文件 HTML
const tpl = readFileSync("src/template.html", "utf8");
const js = readFileSync("dist/main.js", "utf8");
const out = tpl.replace("/*__TS__*/", () => js);
const target = "dist/felt-words.html";
writeFileSync(target, out, "utf8");

const kb = (Buffer.byteLength(out, "utf8") / 1024).toFixed(1);
console.log("built -> " + target + "  (" + kb + " KB)");
