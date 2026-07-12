export default function ProgressBar({ value = 0, max = 100, className = '', color = 'gold' }) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  const colors = {
    gold: 'bg-gold',
    forest: 'bg-forest',
    amber: 'bg-amber-400',
    indigo: 'bg-indigo-400',
  };

  return (
    <div className={`w-full h-1.5 bg-gray-100 rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full progress-animate transition-all duration-700 ${colors[color] || colors.gold}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
