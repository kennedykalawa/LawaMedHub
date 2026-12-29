import * as invoiceService from './orders.invoice.service.js';

export async function generateInvoicePayload(req, res, next) {
  try {
    const data = await invoiceService.generateInvoicePayloadForAdmin(req.params.id, {
      logoDataUrl: req.body?.logoDataUrl || '',
      docType: req.body?.docType === 'Receipt' ? 'Receipt' : 'Invoice',
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
}
