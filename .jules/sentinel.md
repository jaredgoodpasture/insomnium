## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-05-14 - Prevent Command Injection via ExecFile
**Vulnerability:** Found `childProcess.execFile` called with `shell: true` and manually escaped arguments, which is a common source of command injection vulnerabilities.
**Learning:** Using `shell: true` causes the command to be executed within a shell, defeating the safety mechanisms of `execFile`. In combination with manual escaping logic, it makes the system fragile against injection attacks, particularly on different OS platforms.
**Prevention:** Avoid `shell: true` in `execFile` and `spawn`. Let Node.js handle argument escaping natively by passing unescaped arguments directly.
