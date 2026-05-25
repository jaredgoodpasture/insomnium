## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-04-19 - [Command Injection] shell: true in childProcess.execFile
**Vulnerability:** A command injection vulnerability in `packages/insomnia/src/main/install-plugin.ts` due to using `shell: true` with `childProcess.execFile` and manual, naive escaping of arguments.
**Learning:** Using `shell: true` exposes the application to command injection if arguments are not properly escaped. Furthermore, `childProcess.execFile` and `spawn` safely handle arguments as arrays without needing a shell. Manual escaping, like appending quotes on Windows or using replace on Unix, often leads to both security flaws and broken functionality when `shell: true` is disabled.
**Prevention:** Avoid `shell: true` entirely. Pass arguments directly as an array to `execFile` or `spawn` which inherently handles argument boundaries safely. Remove manual escape wrappers.
