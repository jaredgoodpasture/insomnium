## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-24 - [Command Injection] Unsafe use of shell: true with execFile
**Vulnerability:** Command injection risk when using `shell: true` with `childProcess.execFile` or `childProcess.spawn`.
**Learning:** `execFile` does not require manual escaping of arguments when `shell: false`. However, enabling `shell: true` and manually escaping arguments using custom regex parsing like `p.replace(/([\s()])/g, '\\$1')` can lead to improper parsing and potential command injection vulnerabilities. `shell: true` will parse the arguments via a system shell which can act unpredictably on manually escaped paths.
**Prevention:** Avoid `shell: true` with `execFile` or `spawn`. Pass arguments as an array directly and rely on Node.js to properly pass them without a shell, which eliminates manual escaping logic and the command injection vector.
