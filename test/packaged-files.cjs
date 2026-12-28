// Copyright (C) 2026 Execute Software
// SPDX-License-Identifier: MIT
const assert = require("node:assert/strict");
const path = require("node:path");
const { test } = require("node:test");
const { listFiles } = require("@vscode/vsce");
const manifest = require("../package.json");

test("VSCE ships only the bundled extension, contributed assets and notices", async () => {
  const { languages, grammars, snippets, jsonValidation } = manifest.contributes;
  const expected = [
    "package.json", "README.md", "CHANGELOG.md", "LICENSE", "THIRD_PARTY_NOTICES.txt",
    manifest.main,
    ...languages.map(language => language.configuration),
    ...grammars.map(grammar => grammar.path),
    ...snippets.map(snippet => snippet.path),
    ...jsonValidation.map(schema => schema.url)
  ].map(file => path.posix.normalize(file));
  const files = await listFiles({ cwd: path.resolve(__dirname, "..") });
  assert.deepEqual(files.map(file => file.split(path.sep).join("/")).sort(), expected.sort());
});
