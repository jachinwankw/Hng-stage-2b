import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Invoice, InvoiceStatus } from '../types';

interface InvoiceContextValue {
  invoices: Invoice[];
  theme: 'light' | 'dark';
  filteredStatus: InvoiceStatus | 'all';
  setFilteredStatus: (status: InvoiceStatus | 'all') => void;
  createInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoice: Invoice) => void;
  deleteInvoice: (id: string) => void;
  toggleTheme: () => void;
  setInvoices: (invoices: Invoice[]) => void;
}

const InvoiceContext = createContext<InvoiceContextValue | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'invoice-management-app-data';
const THEME_STORAGE_KEY = 'invoice-management-theme';

const sampleInvoices: Invoice[] = [
  {
    id: 'RT3080',
    createdAt: '2024-01-01',
    paymentDue: '2024-01-15',
    description: 'Rebranding project for client dashboard',
    clientName: 'Jensen Huang',
    clientEmail: 'jensenh@example.com',
    status: 'pending',
    senderAddress: {
      street: '19 Union Terrace',
      city: 'London',
      postCode: 'E1 3EZ',
      country: 'United Kingdom',
    },
    clientAddress: {
      street: '106 Kendell Street',
      city: 'Sharrington',
      postCode: 'NR24 5WQ',
      country: 'United Kingdom',
    },
    items: [
      { id: 'item-1', name: 'Brand Guidelines', quantity: 1, price: 1800, total: 1800 },
    ],
    total: 1800,
  },
];

function loadInvoices(): Invoice[] {
  const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!raw) {
    return sampleInvoices;
  }
  try {
    const parsed = JSON.parse(raw) as Invoice[];
    return parsed;
  } catch {
    return sampleInvoices;
  }
}

function saveInvoices(invoices: Invoice[]) {
  window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(invoices));
}

function loadTheme(): 'light' | 'dark' {
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === 'dark' ? 'dark' : 'light';
}

function saveTheme(theme: 'light' | 'dark') {
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function InvoiceProvider({ children }: { children: React.ReactNode }) {
  const [invoices, setInvoicesState] = useState<Invoice[]>(loadInvoices);
  const [theme, setTheme] = useState<'light' | 'dark'>(loadTheme);
  const [filteredStatus, setFilteredStatus] = useState<InvoiceStatus | 'all'>('all');

  useEffect(() => {
    saveInvoices(invoices);
  }, [invoices]);

  useEffect(() => {
    saveTheme(theme);
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const value = useMemo(
    () => ({
      invoices,
      theme,
      filteredStatus,
      setFilteredStatus,
      toggleTheme: () => setTheme((current) => (current === 'light' ? 'dark' : 'light')),
      createInvoice: (invoice: Invoice) => setInvoicesState((prev) => [invoice, ...prev]),
      updateInvoice: (invoice: Invoice) =>
        setInvoicesState((prev) => prev.map((item) => (item.id === invoice.id ? invoice : item))),
      deleteInvoice: (id: string) => setInvoicesState((prev) => prev.filter((item) => item.id !== id)),
      setInvoices: setInvoicesState,
    }),
    [invoices, theme, filteredStatus]
  );

  return <InvoiceContext.Provider value={value}>{children}</InvoiceContext.Provider>;
}

export function useInvoiceContext() {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoiceContext must be used within InvoiceProvider');
  }
  return context;
}
