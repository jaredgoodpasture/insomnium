## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-04-19 - [Command Injection] Unsafe shell execution with childProcess.execFile
**Vulnerability:** Command injection vulnerability in `install-plugin.ts` where `childProcess.execFile` was configured with `shell: true` and manual path escaping.
**Learning:** When `shell: true` is used with `execFile` or `spawn`, arguments are evaluated by the shell, making manual escaping brittle and prone to command injection via untrusted inputs (e.g., package names).
**Prevention:** Avoid `shell: true` whenever possible. Pass arguments as arrays so the underlying OS handles escaping correctly, eliminating the need for manual shell escaping logic.
