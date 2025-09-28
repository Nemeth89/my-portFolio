export function Card({ children, className = "" }) {
    return (
      <div className={`rounded-xl p-4 shadow-lg ${className}`}>
        {children}
      </div>
    );
  }
  