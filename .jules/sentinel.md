## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-16 - Command Injection via `shell: true`
**Vulnerability:** Command injection vulnerability in `packages/insomnia/src/main/install-plugin.ts` due to `childProcess.execFile` calls using `shell: true` while passing unsanitized user input (`lookupName` for the plugin).
**Learning:** Setting `shell: true` causes the command to be executed in a system shell, which interprets shell metacharacters and allows injection. The previous developer attempted to mitigate this by writing a custom `escape` function, but this is a flawed workaround that is error-prone.
**Prevention:** Avoid `shell: true` whenever possible when using `childProcess` functions (like `execFile` or `spawn`). By omitting `shell: true`, Node.js handles argument quoting natively and securely, eliminating the injection vector and the need for manual escaping functions.
