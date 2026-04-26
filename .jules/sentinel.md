## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2024-05-24 - Fix Command Injection in Plugin Installation
**Vulnerability:** Command injection vulnerability via `lookupName` in `childProcess.execFile` when installing/fetching npm plugins due to `shell: true`.
**Learning:** Using `shell: true` with `execFile` allows attackers to execute arbitrary shell commands if an argument contains shell metacharacters, even if path escaping is attempted manually.
**Prevention:** Never use `shell: true` with `childProcess.execFile` or `childProcess.spawn`. Let the OS handle arguments directly to avoid shell evaluation. If path spaces are a concern, pass them as arguments directly, as `shell: false` natively handles spaces without requiring quotes.
