# Editor glob compatibility · 21 November 2026

The [minimatch advisory](https://github.com/isaacs/minimatch/security/advisories/GHSA-g3hv-75wg-m249)
covered the locked 10.2.6 dependency. The reviewed consumers used the
default optimization level. Updating to 11.0.9 nevertheless required an
adaptation because the matcher removed `makeRe()`.

In `vscode-languageclient` 10.1.1 two calls used it only to validate the
pattern. The bundle helper replaces exactly those guards with an empty
parsed-set check. It verifies both module identities, versions and the
guard count on clean and incremental builds. Installed dependencies stay
unchanged. VSCE 4.0.0 uses the supported `minimatch()` entry.

All 213 extension tests passed, including nine compatibility controls.
Both VSIX archives contained the same 17 files. Only the package manifest
and bundle changed. The Linux editor passed 88 checks across nine modules.
Hosted checks and the default branch’s advisory status were separate at
this point.

---

Source record · NIL Framework `22516aa` · `notebook/2026-11-21-editor-minimatch.md`
