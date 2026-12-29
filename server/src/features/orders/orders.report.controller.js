import * as reportService from './orders.report.service.js';

export async function getSalesReport(req, res, next) {
  try {
    const report = await reportService.getAdminSalesReport({
      from: req.query.from,
      to: req.query.to,
    });
    res.json(report);
  } catch (err) {
    next(err);
  }
}

export async function downloadSalesCsv(req, res, next) {
  try {
    const report = await reportService.getAdminSalesReport({
      from: req.query.from,
      to: req.query.to,
    });
    const csv = reportService.formatSalesReportCsv(report);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="lawamedhub-sales-report.csv"');
    res.send(csv);
  } catch (err) {
    next(err);
  }
}
