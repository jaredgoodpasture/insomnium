## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-20 - Prevent Command Injection in `childProcess.execFile`
**Vulnerability:** Command Injection was possible because user input was passed as an argument to `childProcess.execFile` when `shell: true` was enabled. The code attempted to manually escape file paths but did so improperly using a custom regex wrapper that could easily be bypassed.
**Learning:** Even though `execFile` does not spawn a shell by default, passing the `shell: true` option forces it to do so. In this configuration, manual escaping is prone to failure and can lead to command injection.
**Prevention:** Avoid `shell: true` whenever possible. Passing an array of arguments to `execFile` with the default `shell: false` ensures the arguments are passed as literals to the executable, avoiding injection and negating the need for custom `escape()` functions.
