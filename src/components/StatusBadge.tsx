import { InvoiceStatus } from '../types';

interface StatusBadgeProps {
  status: InvoiceStatus;
}

const statusClasses: Record<InvoiceStatus, string> = {
  paid: 'status-badge status-paid',
  pending: 'status-badge status-pending',
  draft: 'status-badge status-draft',
};

function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={statusClasses[status]}>{status}</span>;
}

export default StatusBadge;
