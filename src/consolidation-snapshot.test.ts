import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  EXPECTED_DIR,
  consolidateFixtures,
  diffDirs,
} from "./consolidation-fixtures.js";

describe("consolidation snapshot", () => {
  it("matches fixtures/consolidation/expected/", async () => {
    const actualDir = mkdtempSync(join(tmpdir(), "ai-registry-fixtures-out-"));
    const { log, warn } = console;
    console.log = () => {};
    console.warn = () => {};
    try {
      await consolidateFixtures(actualDir);
    } finally {
      console.log = log;
      console.warn = warn;
    }
    try {
      assert.deepEqual(
        diffDirs(EXPECTED_DIR, actualDir),
        [],
        "The consolidation output differs from the committed snapshot. Run `npm run consolidate:fixtures -- --update` and commit the result.",
      );
    } finally {
      rmSync(actualDir, { recursive: true, force: true });
    }
  });
});
