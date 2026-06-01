## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-04-19 - [Command Injection] Command Injection risk via shell: true and manual escaping in execFile
**Vulnerability:** Use of `shell: true` with `childProcess.execFile` in plugin installation process, combined with manual escaping of executable paths and arguments.
**Learning:** Using `shell: true` with `execFile` or `spawn` creates an unnecessary command shell wrapper, exposing the command execution to potential shell injection vulnerabilities. In addition, manual escaping (e.g. using a custom `escape` function) can result in incorrect literal arguments because `execFile` natively handles string arrays correctly without requiring escape modifications when `shell` is false.
**Prevention:** Always avoid `shell: true` when running `execFile` or `spawn`. Pass arguments directly as array items without any manual escaping; the underlying functions process the command line safely in standard execution modes.
