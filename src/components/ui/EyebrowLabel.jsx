export default function EyebrowLabel({ children, className = '' }) {
  return (
    <span className={`eyebrow ${className}`}>
      {children}
    </span>
  );
}
