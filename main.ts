import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entryDir = import.meta.dirname;
const postPath = join(entryDir, "POST.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(entryDir, "output");

let body = '{"url":""}';
try {
  body = await readFile(postPath, "utf8");
} catch {
  body = '{"url":""}';
}

await mkdir(outDir, { recursive: true });
const gameTitle = "Star Catcher";
await writeFile(join(outDir, "POST.json"), body, "utf8");
await writeFile(join(outDir, "output.txt"), `${gameTitle}\n${body}`, "utf8");
