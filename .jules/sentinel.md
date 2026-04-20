## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2024-05-18 - XSS in Nunjucks Tags
**Vulnerability:** XSS vulnerability found in DOM manipulation with `innerHTML` and Nunjucks tags where unsanitized user input was injected into the DOM directly.
**Learning:** `innerHTML` is often assigned dynamic string templates that include user input, which can be vulnerable to XSS if not explicitly sanitized. Even if the user input itself doesn't contain a script, it might inject HTML attributes like `onerror`.
**Prevention:** Use a sanitizer like `dompurify` when rendering raw HTML in `innerHTML` that might include user-controlled dynamic strings, as it avoids executing inline scripts while preserving safe formatting.
