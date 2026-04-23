import { InvoiceStatus } from '../types';

interface FilterBarProps {
  status: InvoiceStatus | 'all';
  onChange: (status: InvoiceStatus | 'all') => void;
}

const options: Array<{ value: InvoiceStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'paid', label: 'Paid' },
  { value: 'draft', label: 'Draft' },
];

function FilterBar({ status, onChange }: FilterBarProps) {
  return (
    <div className="filter-group" aria-label="Invoice status filter">
      {options.map((option) => (
        <label key={option.value} className="filter-checkbox">
          <input
            type="radio"
            name="status"
            checked={status === option.value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}

export default FilterBar;
