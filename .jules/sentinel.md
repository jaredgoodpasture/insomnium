## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-04-23 - [Command Injection] Unescaped Plugin Name in `execFile`
**Vulnerability:** A critical command injection vulnerability existed in `install-plugin.ts` because the user-provided plugin name was passed without escaping to `childProcess.execFile` executing with `shell: true`.
**Learning:** Using `shell: true` evaluates arguments directly with bash/cmd. Passing unescaped strings to it opens up a massive command injection hole, as standard string sanitizers often miss shell metacharacters like semicolons and backticks. Even escaping wrappers can be insufficient unless quoting is done properly for the host OS.
**Prevention:** Avoid `shell: true` altogether where possible, especially when invoking native executable or non-shell commands. With `shell: false` (the default for `execFile`), node handles passing arguments directly to the executable without shell interpretation, inherently preventing command injection.
