## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-05-29 - [Command Injection] Unsafe childProcess execution with shell: true
**Vulnerability:** A command injection vulnerability in `packages/insomnia/src/main/install-plugin.ts` due to using `shell: true` with `childProcess.execFile` and attempting to manually escape arguments.
**Learning:** Using `shell: true` allows shell metacharacters to be executed. Furthermore, manually escaping strings when `shell: false` can result in incorrect literal arguments because `execFile` passes arguments verbatim.
**Prevention:** Avoid `shell: true` when executing external programs if possible. Pass arguments directly as array items without manual escaping, letting `execFile` securely handle passing the arguments directly to the spawned executable.
