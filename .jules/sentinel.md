## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.
## 2024-04-22 - [XSS] DOM injection via innerHTML in CodeMirror Extensions
**Vulnerability:** XSS vulnerability in CodeMirror extensions (`nunjucks-tags.ts` and `autocomplete.ts`) where `innerHTML` was used to inject user input directly into the DOM without sanitization.
**Learning:** Assigning dynamically generated HTML strings containing user-controlled variables to `innerHTML` creates an XSS vulnerability, bypassing the browser's built-in protections against script injection.
**Prevention:** Use an HTML sanitization library, such as `dompurify`, and wrap any dynamically constructed HTML string before passing it to `innerHTML` (`dompurify.sanitize(htmlString)`).
