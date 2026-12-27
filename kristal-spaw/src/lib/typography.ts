/** Polish typesetting rules: no one-letter words at the end of a line and no dash at the start of one. */
export function bindShortWords(text: string): string {
  return text.replace(/(?<=^|\s)([aiouwz])\s/gi, "$1\u00a0").replace(/\s–\s/g, "\u00a0– ");
}
