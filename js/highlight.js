import { normalize } from './collection.js';
export function createHighlightedText(text, query) {
    const needle = normalize(query);
    if (needle === '') {
        return [text];
    }
    const normalizedText = text.toLocaleLowerCase('uk-UA');
    const index = normalizedText.indexOf(needle);
    if (index === -1) {
        return [text];
    }
    const mark = document.createElement('mark');
    mark.className = 'search-highlight';
    mark.textContent = text.slice(index, index + needle.length);
    return [text.slice(0, index), mark, text.slice(index + needle.length)];
}
//# sourceMappingURL=highlight.js.map