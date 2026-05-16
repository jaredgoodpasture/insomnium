## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-16 - [Command Injection] Unsafe childProcess.execFile with shell: true
**Vulnerability:** Found `childProcess.execFile` being called with `shell: true` and manually constructed arguments wrapped in a custom `escape` function.
**Learning:** Using `shell: true` with `childProcess.execFile` or `spawn` opens the door to command injection if arguments are not properly sanitized. A custom `escape` function attempting to manually quote arguments is fragile and error-prone. Passing `; touch /tmp/pwned` alongside valid commands can execute arbitrary shell commands.
**Prevention:** Avoid `shell: true`. Pass arguments as an array directly to `execFile` or `spawn` with `shell: false`. The underlying API safely handles escaping of array items, mitigating command injection vectors inherently.
