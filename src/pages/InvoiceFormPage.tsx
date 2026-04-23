import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useInvoiceContext } from '../context/InvoiceContext';
import { Invoice, InvoiceItem } from '../types';

const defaultAddress = { street: '', city: '', postCode: '', country: '' };

function createEmptyItem(id: string): InvoiceItem {
  return { id, name: '', quantity: 1, price: 0, total: 0 };
}

function InvoiceFormPage() {
  const { invoiceId } = useParams();
  const { invoices, createInvoice, updateInvoice } = useInvoiceContext();
  const navigate = useNavigate();
  const editingInvoice = invoices.find((invoice) => invoice.id === invoiceId);

  const [invoice, setInvoice] = useState<Invoice>(() =>
    editingInvoice ?? {
      id: `DL${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      paymentDue: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      description: '',
      clientName: '',
      clientEmail: '',
      status: 'pending',
      senderAddress: defaultAddress,
      clientAddress: defaultAddress,
      items: [createEmptyItem('item-1')],
      total: 0,
    }
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editingInvoice) {
      setInvoice(editingInvoice);
    }
  }, [editingInvoice]);

  const setField = (field: keyof Invoice, value: any) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  const setAddressField = (target: 'senderAddress' | 'clientAddress', key: keyof Invoice['senderAddress'], value: string) => {
    setInvoice((prev) => ({
      ...prev,
      [target]: { ...prev[target], [key]: value },
    }));
  };

  const updateItem = (id: string, key: keyof InvoiceItem, value: string | number) => {
    setInvoice((prev) => {
      const items = prev.items.map((item) =>
        item.id === id
          ? {
              ...item,
              [key]: value,
              total:
                key === 'name'
                  ? item.total
                  : key === 'quantity'
                  ? Number(value) * item.price
                  : key === 'price'
                  ? item.quantity * Number(value)
                  : item.total,
            }
          : item
      );
      return { ...prev, items };
    });
  };

  const addItem = () => {
    setInvoice((prev) => ({
      ...prev,
      items: [...prev.items, createEmptyItem(`item-${Date.now()}`)],
    }));
  };

  const removeItem = (id: string) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!invoice.clientName.trim()) nextErrors.clientName = 'Client name is required';
    if (!invoice.clientEmail.trim()) nextErrors.clientEmail = 'Client email is required';
    if (invoice.clientEmail && !/^\S+@\S+\.\S+$/.test(invoice.clientEmail)) {
      nextErrors.clientEmail = 'Enter a valid email';
    }
    if (!invoice.description.trim()) nextErrors.description = 'Project description is required';
    if (!invoice.items.length) nextErrors.items = 'Add at least one invoice item';
    invoice.items.forEach((item, index) => {
      if (!item.name.trim()) nextErrors[`item-${index}-name`] = 'Name is required';
      if (item.quantity <= 0) nextErrors[`item-${index}-quantity`] = 'Quantity must be positive';
      if (item.price <= 0) nextErrors[`item-${index}-price`] = 'Price must be positive';
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>, status: 'draft' | 'pending') => {
    event.preventDefault();
    const nextInvoice = {
      ...invoice,
      status,
      total: invoice.items.reduce((sum, item) => sum + item.total, 0),
    };

    if (!validate()) {
      return;
    }

    if (editingInvoice) {
      updateInvoice(nextInvoice);
    } else {
      createInvoice(nextInvoice);
    }
    navigate('/');
  };

  return (
    <main className="page-shell">
      <div className="app-header">
        <div>
          <h1 className="app-title">{editingInvoice ? 'Edit Invoice' : 'New Invoice'}</h1>
          <p className="app-subtitle">Complete the invoice form to save your work.</p>
        </div>
        <div className="controls">
          <Link to="/" className="btn btn-secondary">
            Cancel
          </Link>
          <button className="btn btn-primary" type="button" onClick={(event) => handleSubmit(event as any, 'pending')}>
            Save & Send
          </button>
        </div>
      </div>

      <form className="section-panel" onSubmit={(event) => handleSubmit(event, 'pending')}>
        <div className="details-grid">
          <div className="input-group">
            <label htmlFor="clientName">Client Name</label>
            <input
              id="clientName"
              value={invoice.clientName}
              onChange={(event) => setField('clientName', event.target.value)}
              className={errors.clientName ? 'input-error' : ''}
            />
            {errors.clientName && <span className="error-text">{errors.clientName}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="clientEmail">Client Email</label>
            <input
              id="clientEmail"
              value={invoice.clientEmail}
              onChange={(event) => setField('clientEmail', event.target.value)}
              className={errors.clientEmail ? 'input-error' : ''}
            />
            {errors.clientEmail && <span className="error-text">{errors.clientEmail}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="description">Project Description</label>
            <textarea
              id="description"
              value={invoice.description}
              onChange={(event) => setField('description', event.target.value)}
              className={errors.description ? 'input-error' : ''}
            />
            {errors.description && <span className="error-text">{errors.description}</span>}
          </div>
        </div>

        <div className="details-grid">
          <div className="input-group">
            <label htmlFor="senderStreet">Your Address</label>
            <input
              id="senderStreet"
              placeholder="Street"
              value={invoice.senderAddress.street}
              onChange={(event) => setAddressField('senderAddress', 'street', event.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="clientStreet">Client Address</label>
            <input
              id="clientStreet"
              placeholder="Street"
              value={invoice.clientAddress.street}
              onChange={(event) => setAddressField('clientAddress', 'street', event.target.value)}
            />
          </div>
        </div>

        <div className="details-grid">
          <div className="input-group">
            <label htmlFor="paymentDue">Payment Due</label>
            <input
              id="paymentDue"
              type="date"
              value={invoice.paymentDue}
              onChange={(event) => setField('paymentDue', event.target.value)}
            />
          </div>
          <div className="input-group">
            <label htmlFor="invoiceStatus">Status</label>
            <select
              id="invoiceStatus"
              value={invoice.status}
              onChange={(event) => setField('status', event.target.value as Invoice['status'])}
            >
              <option value="pending">Pending</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="section-panel">
          <div className="detail-row">
            <h2>Invoice Items</h2>
            <button className="btn btn-secondary" type="button" onClick={addItem}>
              Add Item
            </button>
          </div>
          {errors.items && <p className="error-text">{errors.items}</p>}

          {invoice.items.map((item, index) => (
            <div key={item.id} className="item-row">
              <div className="input-group">
                <label htmlFor={`item-name-${item.id}`}>Item Name</label>
                <input
                  id={`item-name-${item.id}`}
                  value={item.name}
                  onChange={(event) => updateItem(item.id, 'name', event.target.value)}
                  className={errors[`item-${index}-name`] ? 'input-error' : ''}
                />
                {errors[`item-${index}-name`] && <span className="error-text">{errors[`item-${index}-name`]}</span>}
              </div>

              <div className="details-grid">
                <div className="input-group">
                  <label htmlFor={`item-quantity-${item.id}`}>Qty</label>
                  <input
                    id={`item-quantity-${item.id}`}
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(event) => updateItem(item.id, 'quantity', Number(event.target.value))}
                    className={errors[`item-${index}-quantity`] ? 'input-error' : ''}
                  />
                  {errors[`item-${index}-quantity`] && <span className="error-text">{errors[`item-${index}-quantity`]}</span>}
                </div>
                <div className="input-group">
                  <label htmlFor={`item-price-${item.id}`}>Price</label>
                  <input
                    id={`item-price-${item.id}`}
                    type="number"
                    min="0"
                    value={item.price}
                    onChange={(event) => updateItem(item.id, 'price', Number(event.target.value))}
                    className={errors[`item-${index}-price`] ? 'input-error' : ''}
                  />
                  {errors[`item-${index}-price`] && <span className="error-text">{errors[`item-${index}-price`]}</span>}
                </div>
                <div className="input-group">
                  <label>Total</label>
                  <input value={`$${item.total.toFixed(2)}`} disabled />
                </div>
              </div>
              {invoice.items.length > 1 && (
                <button className="btn btn-danger" type="button" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="main-actions">
          <button className="btn btn-secondary" type="button" onClick={(event) => handleSubmit(event as any, 'draft')}>
            Save as Draft
          </button>
          <button className="btn btn-primary" type="submit">
            Save Invoice
          </button>
        </div>
      </form>
    </main>
  );
}

export default InvoiceFormPage;
