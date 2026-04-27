## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-04-27 - [Command Injection] Shell execution in childProcess.execFile
**Vulnerability:** Command injection vulnerability in `packages/insomnia/src/main/install-plugin.ts` due to `childProcess.execFile` being called with `shell: true` and arguments manually escaped.
**Learning:** Using `shell: true` with `execFile` allows attackers to bypass manual escaping and inject shell commands. Manual escaping is error-prone and insecure.
**Prevention:** Always use `shell: false` (the default) with `execFile` or `spawn`, and pass arguments as an array so the OS handles escaping correctly.
