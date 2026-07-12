import ProgressBar from './ProgressBar';

export default function StatCard({ label, value, total, color = 'gold', icon }) {
  return (
    <div className="card p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <span className="tracked-caps">{label}</span>
        {icon && <span className="text-lg">{icon}</span>}
      </div>
      <div className="flex items-baseline gap-1 mb-3">
        <span className="text-3xl font-serif font-bold text-charcoal">{value}</span>
        {total !== undefined && (
          <span className="text-sm text-muted">/ {total}</span>
        )}
      </div>
      <ProgressBar value={value} max={total || value || 1} color={color} />
    </div>
  );
}
