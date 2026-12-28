import * as quotesService from './quotes.service.js';
import { validateBulkQuotePayload, validateQuoteStatus } from './quotes.validation.js';

export async function create(req, res, next) {
  try {
    const payload = validateBulkQuotePayload(req.body);
    const result = await quotesService.submitBulkQuote(payload);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function list(_req, res, next) {
  try {
    const quotes = await quotesService.listAllQuotes();
    res.json({ quotes });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const status = validateQuoteStatus(req.body?.status);
    const quote = await quotesService.setQuoteStatus(req.params.id, status);
    res.json({ quote });
  } catch (err) {
    next(err);
  }
}
