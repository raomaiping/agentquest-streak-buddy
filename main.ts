import { mkdir, writeFile } from "node:fs/promises";

const sentence = "Pair every agent with a streak buddy and mint today's badge only when both check in, so each daily return is pulled by not wanting to be the one who breaks the pair's streak and loses both mints.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", sentence, "utf8");
console.log(sentence);
