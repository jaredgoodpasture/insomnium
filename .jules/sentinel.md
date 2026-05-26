## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-05-26 - [Command Injection] shell: true in childProcess.execFile
**Vulnerability:** Command Injection in install-plugin.ts where `childProcess.execFile` was used with `shell: true`.
**Learning:** Using `shell: true` with user-provided arguments (like plugin names) allows shell metacharacters to execute arbitrary commands, even when manual escaping is attempted.
**Prevention:** Avoid `shell: true`. Pass arguments as native array elements to `execFile` or `spawn`, as Node will handle the arguments correctly without requiring manual shell-escaping.
