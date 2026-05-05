## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-04-19 - [Command Injection] shell: true with manual escaping in childProcess
**Vulnerability:** Command injection vulnerability in `packages/insomnia/src/main/install-plugin.ts` due to using `childProcess.execFile` with `shell: true` alongside unescaped or poorly escaped arguments passed to the shell. The manual `escape()` function was insufficient.
**Learning:** Setting `shell: true` makes the application evaluate command line string sequences, meaning any unescaped special characters from user input (like `lookupName`) can run arbitrary commands. Attempting to manually escape arguments instead of relying on Node.js's native `execFile` array handling without `shell: true` introduces unnecessary complexity and security risks.
**Prevention:** Avoid `shell: true` wherever possible. Pass arguments natively as arrays to `execFile` or `spawn` without `shell: true` which implicitly handles secure argument formatting, preventing execution of special shell characters.
