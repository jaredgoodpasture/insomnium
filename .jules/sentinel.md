## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-04-19 - [Command Injection] shell: true in childProcess.execFile
**Vulnerability:** Command injection vulnerability in install-plugin.ts where `childProcess.execFile` was used with `shell: true` and the lookup name of a package.
**Learning:** Using `shell: true` with `execFile` or `spawn` interprets inputs as shell commands rather than plain literal arguments, meaning even standard arguments like package names can be exploited if they contain shell meta-characters. It's also bad practice to manually attempt escaping.
**Prevention:** Avoid using the `shell: true` option with `childProcess.execFile` or `childProcess.spawn`. Pass arguments directly as array items without manual escaping, as `execFile` handles literal argument passing correctly by default.
