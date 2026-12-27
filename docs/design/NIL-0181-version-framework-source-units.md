# NIL-0181: Version NIL for Visual Studio Code with the framework

- **Status:** Implemented for source packaging
- **Scope:** `exec-nilf-vscode`, mounted at `vscode`

## Context

The editor extension retains its own VSIX version. The rolling version identifies the Execute source unit, independently of the editor marketplace format. Consumers need to identify and review this component independently
of a framework or SDK release.

## Decision

Start with the [public framework sources](https://github.com/exec-software/exec-nil-framework/tree/22516aada30733d39dea3384dc9e6ff7d815e7b9/vscode)
and keep the checkout path stable. This repository owns the source, local
guides and version. The framework pins a commit in its submodule index and
records that commit and version in `nilf.units.json`. Djinn packages the
explicit inputs in [the project file](../../djinn.nilf-vscode.nildata).

## Tradeoffs

A fresh history limits the first release to reviewed files. Consult the linked
framework revision for earlier authorship and changes. Coordinated changes
require a component review and a separate framework pin update. Compatibility
depends on the other selected revisions and the target toolchain.

## Verification

Run the package commands in the [README](../../README.md).
Extract the archive and compare its version, license and declared sources
with this checkout. From a framework checkout that pins this revision, run
`python3 scripts/nilf_units.py verify` and the integrated tests before
advancing the dependency.
