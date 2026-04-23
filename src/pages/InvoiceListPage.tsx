import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useInvoiceContext } from '../context/InvoiceContext';
import InvoiceCard from '../components/InvoiceCard';
import FilterBar from '../components/FilterBar';

function InvoiceListPage() {
  const { invoices, filteredStatus, setFilteredStatus, theme, toggleTheme } = useInvoiceContext();
  const navigate = useNavigate();

  const filteredInvoices = useMemo(() => {
    if (filteredStatus === 'all') {
      return invoices;
    }
    return invoices.filter((invoice) => invoice.status === filteredStatus);
  }, [filteredStatus, invoices]);

  return (
    <main className="page-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">Invoices</h1>
          <p className="app-subtitle">{filteredInvoices.length} invoices</p>
        </div>
        <div className="controls">
          <button className="btn" onClick={toggleTheme} type="button">
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
          <button className="btn btn-primary" type="button" onClick={() => navigate('/invoice/new')}>
            New Invoice
          </button>
        </div>
      </header>

      <section className="section-panel">
        <div className="details-grid">
          <FilterBar status={filteredStatus} onChange={setFilteredStatus} />
          {filteredInvoices.length === 0 ? (
            <div>
              <p>No invoices match this filter.</p>
            </div>
          ) : (
            <div className="invoice-grid">
              {filteredInvoices.map((invoice) => (
                <Link
                  key={invoice.id}
                  to={`/invoice/${invoice.id}`}
                  className="invoice-card"
                >
                  <InvoiceCard invoice={invoice} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default InvoiceListPage;
