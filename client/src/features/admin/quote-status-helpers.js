export const QUOTE_STATUSES = ['submitted', 'quoted', 'accepted', 'rejected'];

export function buildQuoteEmailReplyHref(quote) {
  const subject = encodeURIComponent(`Re: ${quote.quote_number} — LawaMedHub Bulk Quote`);
  return `mailto:${quote.email}?subject=${subject}`;
}
