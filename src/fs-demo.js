import { readFile, writeFile, mkdir } from "fs/promises";
async function run() {
  await mkdir("data", { recursive: true });
  await writeFile("data/notes.txt", "Hello from Node!\n", "utf-8");
  const content = await readFile("data/notes.txt", "utf-8");
  console.log("File content:", content);
}
run().catch(console.error);
