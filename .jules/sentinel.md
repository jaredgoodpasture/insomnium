## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2024-05-22 - Command Injection in Plugin Installation
**Vulnerability:** A command injection vulnerability existed in `install-plugin.ts` due to `childProcess.execFile` being called with `shell: true` and unsanitized user input (`lookupName`).
**Learning:** Using `shell: true` with `execFile` allows attackers to inject arbitrary shell commands. The previous attempt to prevent this by manually `escape()`-ing paths was ineffective for user inputs and incorrect.
**Prevention:** Always use `shell: false` (the default) with `childProcess.execFile` and pass arguments as discrete strings in an array. `execFile` will safely pass these arguments directly to the executable without shell interpretation, eliminating command injection risks.
