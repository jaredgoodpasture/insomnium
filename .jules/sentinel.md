## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-05-12 - [Command Injection Risk] shell: true and escape in install-plugin.ts
**Vulnerability:** Command injection risk when using `shell: true` with `childProcess.execFile` and a custom string escaping mechanism.
**Learning:** Using `shell: true` exposes the child process to shell injections. When arguments are supplied via `execFile` with `shell: false`, Node.js internally handles proper argument escaping, whereas custom string replacements (like replacing spaces and parentheses) when using `shell: false` actually passes incorrect literal values.
**Prevention:** Avoid using `shell: true` with `childProcess.execFile` or `childProcess.spawn`. Pass arguments directly as array items without manual escaping.
