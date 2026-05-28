## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-20 - [Command Injection] `shell: true` with execFile
**Vulnerability:** A command injection vulnerability in `packages/insomnia/src/main/install-plugin.ts` due to using `childProcess.execFile` with `shell: true` alongside an unsanitized `lookupName` parameter.
**Learning:** Using `shell: true` passes commands to a shell which then interpolates the string. If unescaped user input (like a malicious plugin name) is present, it can result in arbitrary command execution on the host system.
**Prevention:** Avoid `shell: true` with child processes (`execFile` or `spawn`) when possible. `execFile` automatically escapes parameters safely without string interpolation when `shell` is set to `false` (the default). If a shell is absolutely required, use rigorous sanitization for all interpolated variables.
