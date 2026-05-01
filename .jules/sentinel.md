## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-05-01 - [Command Injection] Unsafe use of shell: true with execFile
**Vulnerability:** Use of `childProcess.execFile` with `shell: true` alongside unsanitized variables (like package names and paths) for plugin installation, potentially allowing arbitrary command execution.
**Learning:** Using `shell: true` with Node.js child processes makes them vulnerable to command injection via malicious input. Custom escaping logic (like regex replacements of spaces) is often insufficient and error-prone across different operating systems.
**Prevention:** Avoid `shell: true`. Pass executable paths directly to `execFile` or `spawn` as the first argument, and pass all flags/inputs as an array of exact literal string values in the second argument. The OS will automatically and securely handle parameter separation and escaping.
