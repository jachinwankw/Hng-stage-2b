import { Invoice } from '../types';
import StatusBadge from './StatusBadge';

interface InvoiceCardProps {
  invoice: Invoice;
}

function InvoiceCard({ invoice }: InvoiceCardProps) {
  return (
    <>
      <div className="invoice-card__left">
        <p className="invoice-id">#{invoice.id}</p>
        <p className="invoice-due">Due {invoice.paymentDue}</p>
        <p className="invoice-client">{invoice.clientName}</p>
      </div>
      <div className="invoice-card__left">
        <StatusBadge status={invoice.status} />
      </div>
      <div className="invoice-total">${invoice.total.toFixed(2)}</div>
    </>
  );
}

export default InvoiceCard;
