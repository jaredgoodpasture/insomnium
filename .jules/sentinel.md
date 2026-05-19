## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-05-19 - [CRITICAL] Fix command injection in childProcess.execFile
**Vulnerability:** A critical command injection vulnerability existed in `packages/insomnia/src/main/install-plugin.ts` due to `childProcess.execFile` being called with `shell: true` and unsanitized user input (`lookupName`).
**Learning:** Using `shell: true` with `execFile` allows attackers to append arbitrary shell commands to the plugin name. Furthermore, manually escaping arguments with `escape()` is both unnecessary and problematic when `shell: false` is used, as the arguments are passed literally.
**Prevention:** Avoid `shell: true` whenever possible, especially when passing user input. Rely on `execFile` or `spawn` to handle argument passing securely without a shell. Do not manually escape arguments when `shell: false` is used.
