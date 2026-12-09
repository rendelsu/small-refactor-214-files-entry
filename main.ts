import fs from "fs";

const commit = "refactor: rename one variable (+4,812 -4,809 across 214 files); net: three lines, no behavior change";

const outDir = process.env.OUTPUT_DIR || "/output";
process.umask(0o022);
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
fs.writeFileSync(outFile, commit + "\n");
fs.chmodSync(outFile, 0o644);
