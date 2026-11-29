/** The first `n` sentences of a definition. */
export function firstSentences(text: string, n = 1): string {
  const parts = text.trim().split(/(?<=[.!?])\s+/);
  return parts.slice(0, n).join(' ');
}

/**
 * True when LLM text contains a digit, a currency sign or a link. Such text is dropped: the LLM never
 * produces numbers (AGENTS.md rule 3).
 */
export function hasNumbersOrLinks(s: string): boolean {
  return /\d|\p{Sc}|https?:|www\.|\.(com|ca|uk|io|org|net)\b/iu.test(s);
}

/** Wrap user text as data for a prompt, removing anything that looks like a tag so it can't close the wrapper. */
export function asData(tag: string, text: string): string {
  const clean = text.replace(/<\/?[a-z_][^>]*>/gi, ' ').replace(/[<>]/g, ' ');
  return `<${tag}>\n${clean}\n</${tag}>`;
}
