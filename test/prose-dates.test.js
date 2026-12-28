import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, mkdir, copyFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

test("the prose command distinguishes the withdrawn day from a later research date", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "watermark-prose-dates-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, "scripts"));
  await copyFile(new URL("../scripts/check-prose.mjs", import.meta.url), join(root, "scripts/check-prose.mjs"));
  for (const [date, expected] of [["12 December 2026", 0], ["12 dicembre 2026", 0], ["2 December 2026", 1], ["2 dicembre 2026", 1]]) {
    await writeFile(join(root, "README.md"), `Reference date: ${date}.\n`);
    const result = spawnSync(process.execPath, [join(root, "scripts/check-prose.mjs")], { encoding: "utf8" });
    assert.equal(result.status, expected, `${date}: ${result.stderr}`);
  }
});
