## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-04-19 - [Command Injection] Unescaped shell: true with execFile
**Vulnerability:** childProcess.execFile was configured with `shell: true` and concatenated dynamic arguments (`lookupName` like plugin name). Passing user-controlled arguments securely required manual escaping which is brittle and insecure.
**Learning:** Setting `shell: true` alongside variable arguments opens up a clear risk of command injection, bypassing the argument array abstraction of `execFile`. Relying on manual escape wrappers (`escape()`) often leads to errors in argument parsing or escaping logic compared to native command arrays.
**Prevention:** As a security standard, avoid using the `shell: true` option with `childProcess.execFile` or `childProcess.spawn`. Pass arguments directly as array items without manual escaping (`shell: false` default behavior), as `execFile` handles them correctly natively.
