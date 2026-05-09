## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-05-09 - [Command Injection] Command injection via shell: true in childProcess.execFile
**Vulnerability:** A command injection vulnerability existed where `childProcess.execFile` was used with the `shell: true` option to execute external yarn processes. With `shell: true`, unescaped inputs passed as arguments to `execFile` could potentially inject arbitrary commands if interpreted by the shell.
**Learning:** Even when wrapping arguments using a custom manual `escape()` function or similar, specifying `shell: true` is risky because manual escaping could be incomplete or error-prone, or `execFile` does not safely pass arrays to a shell process without potential parameter quoting bugs.
**Prevention:** As a security standard, avoid using the `shell: true` option with `childProcess.execFile` or `childProcess.spawn` altogether. Instead, rely on `shell: false` (the default) which securely passes string array arguments directly as process arguments without shell interpretation, eliminating the need for manual escaping.
