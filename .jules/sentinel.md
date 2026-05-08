## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-05-08 - Command Injection in Plugin Installation
**Vulnerability:** Command injection vulnerability via `childProcess.execFile` configured with `shell: true` and unsanitized `lookupName` input during plugin installation.
**Learning:** Using `shell: true` with `childProcess.execFile` introduces shell syntax parsing, requiring manual string escaping. The manual escaping logic was flawed as it only handled spaces and parenthesis, failing to properly sanitize malicious user input like command separators (e.g. `;` or `&`).
**Prevention:** Avoid using `shell: true` with `childProcess.execFile`. Instead, rely on the default `shell: false` behavior which passes arguments as a safe array directly to the executable, avoiding shell injection risks entirely and eliminating the need for complex, error-prone manual string escaping.
