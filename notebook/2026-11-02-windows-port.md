# Editor paths and document identity · November 2026

Preserve Unicode paths in compiler reports. A clean, closed document left in
the preview-tab cache must not override matching content on disk. Reject
conflicting dirty aliases before consuming compiler output.

The native Windows exercise covered 88 groups, 31 tasks, two debugger
sessions and four paths longer than 260 UTF-16 code units. Report the
extension-host result separately from command-line validation.

---

Source record · NIL Framework `22516aa` · `notebook/2026-11-02-windows-port.md`
