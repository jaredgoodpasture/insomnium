## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2025-02-28 - Command Injection in Plugin Installation
**Vulnerability:** Found `childProcess.execFile` calls executing Yarn with `shell: true` and manually constructed escapes for `lookupName` in `packages/insomnia/src/main/install-plugin.ts`. This allowed potential command injection since unescaped input could evaluate within the shell environment.
**Learning:** Manual shell escaping is error-prone, and `shell: true` exposes the app to unintended command evaluation (e.g. `plugin-name; malicious_command`). Executing internal scripts (like Yarn) via Node does not require a shell.
**Prevention:** Avoid `shell: true` entirely. Pass executable path (e.g., `process.execPath`) and an array of arguments, relying on native OS process creation (execvp / CreateProcessW) which inherently prevents injection.
