import { env } from '../../shared/config/env.js';
import { sendMail } from '../../shared/utils/mailer.js';
import { buildBulkQuoteEmail } from './quotes.email.js';
import { buildQuoteHtml } from './quotes.email.html.js';
import * as quotesRepo from './quotes.repo.js';

export async function submitBulkQuote(payload, deps = {}) {
  const repo = deps.quotesRepo || quotesRepo;
  const mailer = deps.sendMail || sendMail;

  const quoteNumber = await repo.getNextQuoteNumber();
  const quote = await repo.insertQuote({ ...payload, quoteNumber });

  const emailContent = buildBulkQuoteEmail({ quoteNumber, ...payload });
  const html = buildQuoteHtml({ quoteNumber, ...payload });
  await mailer({
    to: env.sellerEmail,
    subject: emailContent.subject,
    text: emailContent.text,
    html,
  }).catch(() => {});

  return { quote };
}

export async function listAllQuotes(repo = quotesRepo) {
  return repo.listQuotes();
}

export async function setQuoteStatus(id, status, repo = quotesRepo) {
  const updated = await repo.updateQuoteStatus(id, status);
  if (!updated) {
    const err = new Error('Bulk quote not found');
    err.status = 404;
    throw err;
  }
  return updated;
}
