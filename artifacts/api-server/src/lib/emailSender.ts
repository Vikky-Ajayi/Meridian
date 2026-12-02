const SENDER_NAME = "Envoi & Co";

/**
 * Adds our display name to a sender address. Accepts a bare address or
 * "Name <address>"; without a name, inboxes show the part before the @ ("no-reply").
 */
export function withSenderName(sender: string | undefined): string {
  const value = (sender ?? "").trim();
  const address = (/<([^<>]+)>/.exec(value)?.[1] ?? value).trim();
  return address ? `${SENDER_NAME} <${address}>` : "";
}
