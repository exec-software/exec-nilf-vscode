# NIL-0209. Keep VSIX contents consistent in Djinn source packages

- **Status** Implemented
- **Scope** `exec-nilf-vscode`, mounted at `vscode`

## Context

The extension used a root `.vscodeignore` to exclude development files.
Djinn's CMake unit driver rejects hidden paths, so a source archive lost
those rules. VSCE also rejects a checkout that specifies both an ignore
file and a `files` list. A separate grammar test needed four Matrix files
outside the extension, which prevented a standalone package build.

## Decision

Use the `files` list in [package.json](../../package.json) as the only
VSIX selection. Check VSCE's actual list against the bundled entry point,
language configurations, grammars, snippets, schema and notices before
packaging. Keep the extension version, source unit version and Djinn
selection rules unchanged.

Include [four Matrix fixtures](../../test/fixtures/matrix) from the
[framework corpus at 7666887](https://github.com/exec-software/exec-nilf/tree/76668871ca2a4da85434397f6640cb777ea52cdb/matrix/samples).
An integrated checkout still tests its own live samples and fails if any
are missing. Standalone builds run the same assertions on the snapshots.

## Tradeoffs

Review new extension assets when adding them to the manifest. Update
the snapshots when revising the grammar corpus. These test inputs
increase the source archive size and stay outside the VSIX.

## Verification

Follow the [source package instructions](../../README.md#source-package).
Run `npm ci` and `npm run package` in the checkout and a fresh extraction.
Compare the two VSIX member lists and bundled code. Each should contain
the same 15 extension files plus the two generated VSIX metadata files.
Run `npm test` in the mounted unit to exercise the live corpus.
