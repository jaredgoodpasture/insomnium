## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-04-19 - [Command Injection] Unsafe execFile options in plugin installation
**Vulnerability:** A Command Injection vulnerability in `install-plugin.ts` due to `childProcess.execFile` being used with `shell: true`.
**Learning:** Using `shell: true` with `childProcess.execFile` or `spawn` opens the door to Command Injection if arguments are not properly sanitized. In this case, `execFile` without a shell passes arguments to the executable verbatim, handling them correctly. Additionally, manual escaping functions (like wrapping arguments in quotes or backslashes) when `shell: false` can result in incorrect literal arguments being passed.
**Prevention:** Avoid using `shell: true` with `childProcess.execFile` or `spawn`. Pass arguments directly as array items without manual escaping to ensure `execFile` handles them correctly.
