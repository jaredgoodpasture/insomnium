## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-05-21 - [Remove shell: true from execFile]
**Vulnerability:** Found childProcess.execFile calls using shell: true option and manual escaping of executable paths/arguments.
**Learning:** Using shell: true with execFile defeats the purpose of execFile (which avoids the shell and passes arguments directly) and introduces command injection risks, especially when coupled with error-prone manual escaping of string arguments.
**Prevention:** Avoid shell: true with execFile. Pass arguments as an array to let execFile handle them safely, removing the need for manual escaping.
