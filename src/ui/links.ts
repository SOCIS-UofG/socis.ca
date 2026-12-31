/** Turns "linktr.ee/socis" into a full link. Anything that isn't a web page gives nothing. */
export function toWebLink(text: string): string | null {
  const trimmed = text.trim();
  const hasProtocol = /^[a-z][a-z\d+.-]*:/i.test(trimmed);

  if (!trimmed) {
    return null;
  }

  try {
    const url = new URL(hasProtocol ? trimmed : `https://${trimmed}`);
    const isWeb = url.protocol === "https:" || url.protocol === "http:";

    return isWeb && url.hostname.includes(".") ? url.href : null;
  } catch {
    return null;
  }
}
