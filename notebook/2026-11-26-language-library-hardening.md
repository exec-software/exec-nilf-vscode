# Array completion and binary32 spelling · November 2026

Parsing and cursor completion use the same declaration ranges and activation
offsets, including on partial buffers. At `8a934fb` the compiler exposed
seven builtin array methods without fabricating source declarations.
Source-backed results retain declaration and snapshot checks. The expanded
member contract passed 114 checks.

Matrix presents `f32` as `override single` in diagnostics, completion and
highlighting. The binary32 campaign passed 213 extension tests.

---

Source record · NIL Framework `22516aa` · `notebook/2026-11-26-language-library-hardening.md`
