## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2024-05-01 - Command Injection via `shell: true`
**Vulnerability:** The `install-plugin.ts` file used `childProcess.execFile` with `shell: true` and unsanitized user input (`lookupName`), which could allow command injection.
**Learning:** Even when wrapping arguments with an `escape()` function, relying on the shell for argument separation is risky. `execFile` with `shell: false` natively handles array arguments directly as process arguments without shell parsing, completely eliminating command injection risks for command-line arguments.
**Prevention:** Avoid `shell: true` for `childProcess.execFile` and `childProcess.spawn`. Let Node.js handle argument separation natively. Ensure all arguments are passed individually within the array without manual escaping.
