## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-05-23 - Command Injection Risk with execFile and shell: true
**Vulnerability:** Command injection vulnerability in install-plugin.ts where childProcess.execFile was using `shell: true` and manually escaped arguments, with unescaped user input (lookupName).
**Learning:** When using `shell: true` with `execFile` or `spawn`, manual escaping is brittle and user input is vulnerable to injection. `execFile` expects arguments as an array which are passed directly to the executable without shell parsing.
**Prevention:** Avoid using `shell: true` with `execFile` or `spawn`. Pass arguments directly as array items without manual escaping, as the underlying APIs handle them correctly.
