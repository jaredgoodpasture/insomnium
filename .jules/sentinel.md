## 2026-04-19 - [XSS] dangerouslySetInnerHTML in highlight.tsx
**Vulnerability:** XSS vulnerability in highlight.tsx where `dangerouslySetInnerHTML` was used alongside `fuzzysort.highlight` returning HTML strings.
**Learning:** Returning strings formatted with tags (e.g. `<b>match</b>`) and parsing it via `dangerouslySetInnerHTML` bypasses React's native XSS protection when `dangerouslySetInnerHTML` receives unescaped content.
**Prevention:** Rather than returning HTML strings to be parsed, use the callback supported by libraries like `fuzzysort` (`fuzzysort.highlight(result, (match, i) => <strong key={i}>{match}</strong>)`) to let React handle rendering strings directly as Text nodes within regular React Element components safely.

## 2026-04-24 - [XSS] innerHTML quote escaping issue in autocomplete
**Vulnerability:** XSS vulnerability in `autocomplete.ts` where `escapeHTML` relied on `div.innerText = unsafeText; return div.innerHTML;`.
**Learning:** Browsers do not escape quotes (`"` or `'`) when setting `innerText` and reading `innerHTML`. If the resulting string is placed into an HTML attribute (e.g. `<div title="${escaped}">`), an attacker could break out using a quote and inject event handlers (e.g. `onmouseover=alert(1)`).
**Prevention:** Instead of using browser DOM properties to escape text intended for HTML attributes, use explicit string replacement or a library like DOMPurify that ensures all necessary characters (including `"` and `'`) are escaped appropriately.
