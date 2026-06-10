interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-primary text-white hover:opacity-90 shadow-md',
    secondary: 'bg-muted text-foreground hover:bg-muted/80',
    outline: 'border-2 border-border bg-transparent hover:bg-muted'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-[12px]',
    md: 'px-6 py-3 text-base rounded-[var(--radius-button)]',
    lg: 'px-8 py-4 text-lg rounded-[var(--radius-button)]'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
