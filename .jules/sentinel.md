## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2024-05-28 - Command Injection in Plugin Installer
**Vulnerability:** Command injection vulnerability in `packages/insomnia/src/main/install-plugin.ts` due to the use of `childProcess.execFile` with `shell: true` and unsanitized plugin names (`lookupName`).
**Learning:** Using `shell: true` with `childProcess.execFile` or `childProcess.spawn` passes the command and arguments to a shell interpreter, making it vulnerable to command injection if arguments are unsanitized. Developers sometimes mistakenly use manual escaping with `shell: true` instead of relying on native argument arrays with `shell: false`.
**Prevention:** Avoid using `shell: true` with `childProcess.execFile` or `childProcess.spawn`. Always pass arguments as an array and let the native implementation handle argument parsing without a shell.
