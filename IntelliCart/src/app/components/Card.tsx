interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function Card({ children, className = '', onClick }: CardProps) {
  return (
    <div
      className={`bg-card rounded-[var(--radius-card)] p-6 ${onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''} ${className}`}
      style={{ boxShadow: 'var(--shadow-md)' }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export function AICard({ children, className = '', confidence }: CardProps & { confidence?: number }) {
  return (
    <div
      className={`bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/20 rounded-[var(--radius-card)] p-6 ${className}`}
      style={{ boxShadow: 'var(--shadow-lg)' }}
    >
      {confidence !== undefined && (
        <div className="flex items-center gap-2 mb-3">
          <div className="h-2 flex-1 bg-white/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{ width: `${confidence}%` }}
            />
          </div>
          <span className="text-sm font-semibold text-primary">{confidence}%</span>
        </div>
      )}
      {children}
    </div>
  );
}
