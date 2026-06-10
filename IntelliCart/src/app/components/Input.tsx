interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
}

export function Input({ label, icon, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm mb-2 text-text-secondary">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
            {icon}
          </div>
        )}
        <input
          className={`w-full px-4 py-3 ${icon ? 'pl-12' : ''} bg-input-background border border-border rounded-[var(--radius-input)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all ${className}`}
          {...props}
        />
      </div>
    </div>
  );
}

export function SearchBar({ placeholder = "Search...", className = '', ...props }: InputProps) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        className={`w-full px-6 py-4 pl-14 bg-card border-2 border-border rounded-[var(--radius-card)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-base ${className}`}
        style={{ boxShadow: 'var(--shadow-sm)' }}
        {...props}
      />
      <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
  );
}
