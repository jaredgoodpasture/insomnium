## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-04-21 - [Command Injection in Plugin Install]
**Vulnerability:** Command Injection via plugin name in `packages/insomnia/src/main/install-plugin.ts`
**Learning:** `childProcess.execFile` can still be vulnerable to command injection if `shell: true` is enabled, even if the user input is not placed in the main command argument. Specifically, `lookupName` was passed as an argument to `yarn-standalone.js` via `execFile` with `shell: true` and only loosely escaped, which allowed executing arbitrary shell commands (e.g. `lookupName="test; touch /tmp/pwn"`).
**Prevention:** Always strictly validate the structure of parameters (e.g. valid npm package names) using regex allowlists before passing them to any child process function. Avoid `shell: true` if at all possible.
