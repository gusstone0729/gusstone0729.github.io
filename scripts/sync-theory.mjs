import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const repo = "https://github.com/gusstone0729/Theory_of_Information_Abstraction.git";
const dest = path.resolve("content/theory");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "theory-sync-"));

execSync(`git clone --depth 1 ${repo} ${tmp}`, { stdio: "inherit" });
const sha = execSync("git rev-parse HEAD", { cwd: tmp, encoding: "utf8" }).trim();

fs.rmSync(dest, { recursive: true, force: true });
fs.mkdirSync(dest, { recursive: true });

for (const rel of ["README.md", "README.en.md", "LICENSE_NOTES.md", "LICENSE_NOTES.en.md", "zh", "en"]) {
  const from = path.join(tmp, rel);
  if (!fs.existsSync(from)) continue;
  fs.cpSync(from, path.join(dest, rel), { recursive: true });
}

fs.writeFileSync(
  path.join(dest, "SOURCE.json"),
  `${JSON.stringify(
    {
      repository: "https://github.com/gusstone0729/Theory_of_Information_Abstraction",
      sha,
      syncedAt: new Date().toISOString(),
    },
    null,
    2,
  )}\n`,
);

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`synced ${sha} into content/theory`);
