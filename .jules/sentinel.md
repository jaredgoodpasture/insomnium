## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-24 - Command Injection via `shell: true`
**Vulnerability:** Found `childProcess.execFile` in `install-plugin.ts` executing with `{ shell: true }` while passing unsanitized user input (`lookupName` plugin name) wrapped in manual `escape()` logic.
**Learning:** Using `{ shell: true }` with `childProcess.execFile` or `spawn` opens the door to command injection if argument validation/escaping is flawed. The manual `escape()` logic here was insufficient and actually breaks standard safe execution.
**Prevention:** Avoid `shell: true` with Node.js child process spawning. Allow `execFile`'s default `shell: false` behavior to pass argument strings safely and directly to the executable array, eliminating the need for manual escaping.
