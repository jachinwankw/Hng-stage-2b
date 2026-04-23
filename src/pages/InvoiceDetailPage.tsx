import { useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useInvoiceContext } from '../context/InvoiceContext';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';

function InvoiceDetailPage() {
  const { invoiceId } = useParams();
  const { invoices, updateInvoice, deleteInvoice } = useInvoiceContext();
  const navigate = useNavigate();
  const [isConfirmOpen, setConfirmOpen] = useState(false);

  const invoice = useMemo(
    () => invoices.find((item) => item.id === invoiceId),
    [invoiceId, invoices]
  );

  if (!invoice) {
    return (
      <main className="page-shell">
        <p>Invoice not found.</p>
        <Link to="/" className="btn btn-secondary">
          Back to list
        </Link>
      </main>
    );
  }

  const markPaid = () => {
    if (invoice.status !== 'pending') return;
    updateInvoice({ ...invoice, status: 'paid' });
  };

  const confirmDelete = () => {
    deleteInvoice(invoice.id);
    navigate('/');
  };

  return (
    <main className="page-shell">
      <div className="app-header">
        <div>
          <h1 className="app-title">Invoice {invoice.id}</h1>
          <p className="app-subtitle">View invoice details and manage status</p>
        </div>
        <div className="main-actions">
          <Link to="/" className="btn btn-secondary">
            Back
          </Link>
          <Link to={`/invoice/${invoice.id}/edit`} className="btn btn-secondary">
            Edit
          </Link>
          <button className="btn btn-danger" type="button" onClick={() => setConfirmOpen(true)}>
            Delete
          </button>
          <button
            className="btn btn-primary"
            type="button"
            onClick={markPaid}
            disabled={invoice.status !== 'pending'}
          >
            Mark as Paid
          </button>
        </div>
      </div>

      <section className="section-panel details-panel">
        <div className="detail-row">
          <div>
            <p className="detail-label">Invoice Date</p>
            <p className="detail-value">{invoice.createdAt}</p>
          </div>
          <div>
            <p className="detail-label">Payment Due</p>
            <p className="detail-value">{invoice.paymentDue}</p>
          </div>
          <div>
            <p className="detail-label">Bill To</p>
            <p className="detail-value">{invoice.clientName}</p>
            <p className="detail-value">{invoice.clientAddress.street}</p>
            <p className="detail-value">
              {invoice.clientAddress.city}, {invoice.clientAddress.postCode}
            </p>
            <p className="detail-value">{invoice.clientAddress.country}</p>
          </div>
        </div>

        <div className="detail-row">
          <div>
            <p className="detail-label">Sent to</p>
            <p className="detail-value">{invoice.clientEmail}</p>
          </div>
          <div>
            <p className="detail-label">Description</p>
            <p className="detail-value">{invoice.description}</p>
          </div>
        </div>

        <div className="section-panel">
          <div className="detail-row">
            <div>
              <p className="detail-label">Status</p>
              <StatusBadge status={invoice.status} />
            </div>
          </div>

          <div className="details-grid">
            {invoice.items.map((item) => (
              <div key={item.id} className="item-row">
                <div>
                  <p className="detail-label">{item.name}</p>
                </div>
                <div className="detail-row">
                  <p className="detail-label">{item.quantity} x ${item.price.toFixed(2)}</p>
                  <p className="detail-value">${item.total.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="detail-row">
            <p className="detail-label">Total</p>
            <p className="detail-value">${invoice.total.toFixed(2)}</p>
          </div>
        </div>
      </section>

      {isConfirmOpen && (
        <Modal onClose={() => setConfirmOpen(false)}>
          <h2>Confirm Deletion</h2>
          <p>Are you sure you want to delete invoice {invoice.id}? This cannot be undone.</p>
          <div className="modal-footer">
            <button className="btn btn-secondary" type="button" onClick={() => setConfirmOpen(false)}>
              Cancel
            </button>
            <button className="btn btn-danger" type="button" onClick={confirmDelete}>
              Delete
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}

export default InvoiceDetailPage;
