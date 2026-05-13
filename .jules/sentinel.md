## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-13 - Command Injection via execFile with shell: true
**Vulnerability:** The `install-plugin.ts` file used `childProcess.execFile` with `shell: true` while trying to manually escape arguments like `lookupName` using string manipulation.
**Learning:** Using `shell: true` with user-controlled input (like `lookupName` in a plugin installer) is highly risky even with manual escaping functions, as OS-specific shell escaping is error-prone.
**Prevention:** Avoid `shell: true` when using `childProcess.execFile` or `childProcess.spawn`. Let Node.js handle argument passing via the array parameter, which securely bypasses shell interpretation.
