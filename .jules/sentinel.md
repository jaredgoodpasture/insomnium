## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2026-04-19 - [Command Injection] Unescaped strings in childProcess.execFile with shell: true
**Vulnerability:** childProcess.execFile was using shell: true and manual escaping, which can be bypassed leading to command injection.
**Learning:** Using shell: true option with childProcess.execFile or childProcess.spawn and manual escaping is dangerous and error-prone as it can result in incorrect literal arguments or command injection.
**Prevention:** Avoid using shell: true option with childProcess.execFile or childProcess.spawn. Pass arguments directly as array items without manual escaping, as execFile handles them correctly.
