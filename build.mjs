import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename } from "node:path";
const decks = Object.create(null);
for (const file of (await readdir("shared-decks")).filter(f => f.endsWith(".json")).sort()) {
  const id = basename(file, ".json");
  const deck = JSON.parse(await readFile("shared-decks/" + file, "utf8"));
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id) || id === "mix") throw Error("Invalid deck filename: " + file);
  if ((deck.version ?? 1) !== 1 || typeof deck.name !== "string" || !deck.name.trim() || !Array.isArray(deck.prompts) || !deck.prompts.length)
    throw Error("Invalid deck: " + file);
  for (const key of ["description", "category", "color", "symbol", "art"]) {
    if (deck[key] != null && typeof deck[key] !== "string") throw Error("Invalid " + key + " in " + file);
  }
  const seen = new Set();
  for (const prompt of deck.prompts) {
    if (typeof prompt !== "string") throw Error("Invalid answer in " + file);
    const key = prompt.normalize("NFKC").trim().replace(/\s+/gu," ").toLowerCase();
    if (!key || seen.has(key)) throw Error("Empty or duplicate answer in " + file);
    seen.add(key);
  }
  decks[id] = deck;
}
await mkdir("dist", {recursive:true});
await cp("public","dist",{recursive:true});
await writeFile("dist/catalog.json",JSON.stringify({version:1,decks})+"\n");
console.log("Published catalog contains %d shared decks.",Object.keys(decks).length);
