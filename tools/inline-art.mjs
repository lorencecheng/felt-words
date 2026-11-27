// 从 assets/art/*.webp 生成 src/clay.ts（单词 → base64）
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";

const dir = "assets/art";
if (!existsSync(dir)) {
  console.error("缺少 assets/art/，请先放入插画 webp（见 README）");
  process.exit(1);
}
const files = readdirSync(dir).filter((f) => f.endsWith(".webp"));
const lines = files.map((f) => {
  const word = f.replace(/\.webp$/, "").toLowerCase();
  const key = /^[a-z0-9_-]+$/.test(word) ? word : '"' + word + '"';
  return "  " + key + ': "' + readFileSync(dir + "/" + f).toString("base64") + '",';
});
writeFileSync(
  "src/clay.ts",
  "/* 由 tools/inline-art.mjs 从 assets/art/*.webp 生成，请勿手改 */\n" +
    "export const CLAY: Record<string, string> = {\n" +
    lines.join("\n") +
    "\n};\n"
);
const kb = (lines.reduce((a, l) => a + l.length, 0) / 1024).toFixed(0);
console.log("art -> src/clay.ts  " + files.length + " 张 / " + kb + " KB base64");
