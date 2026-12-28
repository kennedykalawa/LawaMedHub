import crypto from 'node:crypto';

/**
 * Formats a sequential LMH order number (e.g. LMH-1001).
 */
export function formatOrderNumber(seqValue) {
  return `LMH-${String(seqValue).padStart(4, '0')}`;
}

/**
 * Formats a bulk quote number (e.g. LMH-Q1001).
 */
export function formatQuoteNumber(seqValue) {
  return `LMH-Q${String(seqValue).padStart(4, '0')}`;
}

/**
 * Generates an unguessable token for cross-device order tracking links.
 */
export function generateTrackingToken() {
  return `tr_${crypto.randomBytes(16).toString('hex')}`;
}
