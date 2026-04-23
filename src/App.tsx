import { Routes, Route, Navigate } from 'react-router-dom';
import { InvoiceProvider } from './context/InvoiceContext';
import InvoiceListPage from './pages/InvoiceListPage';
import InvoiceDetailPage from './pages/InvoiceDetailPage';
import InvoiceFormPage from './pages/InvoiceFormPage';

function App() {
  return (
    <InvoiceProvider>
      <Routes>
        <Route path="/" element={<InvoiceListPage />} />
        <Route path="/invoice/new" element={<InvoiceFormPage />} />
        <Route path="/invoice/:invoiceId" element={<InvoiceDetailPage />} />
        <Route path="/invoice/:invoiceId/edit" element={<InvoiceFormPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </InvoiceProvider>
  );
}

export default App;
