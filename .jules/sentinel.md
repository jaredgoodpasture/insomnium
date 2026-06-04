## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-04-19 - [Command Injection] shell: true with manual escaping in childProcess.execFile
**Vulnerability:** Command injection risk when using `shell: true` with `childProcess.execFile` and manually escaping arguments.
**Learning:** Using `shell: true` can lead to command injection if arguments are not properly sanitized. Manual escaping (like a custom `escape` function for paths) is error-prone, especially across different operating systems (Windows vs Unix). `execFile` without `shell: true` safely passes arguments as literal strings, avoiding these risks and making manual escaping unnecessary.
**Prevention:** Avoid using `shell: true` with `childProcess.execFile` or `childProcess.spawn`. Pass arguments directly as array items without manual escaping, as `execFile` handles them correctly.
