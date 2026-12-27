/** Polish typesetting rule: one-letter words must not be left at the end of a line. */
export function bindShortWords(text: string): string {
  return text.replace(/(?<=^|\s)([aiouwz])\s/gi, "$1\u00a0");
}
