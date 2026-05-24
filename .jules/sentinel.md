## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-05-24 - [Command Injection] Unsafe shell execution in install-plugin
**Vulnerability:** Command Injection risk in install-plugin.ts where `childProcess.execFile` was used with `shell: true` and manually escaped arguments, allowing arbitrary shell command execution if user input (`lookupName`) is malicious.
**Learning:** Using `shell: true` with `execFile` alongside manually escaped strings is dangerous because manual escaping is often insufficient and error-prone.
**Prevention:** Pass arguments directly as array items and strictly avoid the `shell: true` option to ensure arguments are treated as literal strings, not shell commands.
