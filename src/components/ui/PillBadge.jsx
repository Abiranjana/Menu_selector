const variants = {
  gold: 'pill-gold',
  green: 'pill-green',
  gray: 'pill-gray',
  active: 'bg-forest-50 text-forest-700 border border-forest-200',
  inactive: 'bg-gray-100 text-gray-400',
  custom: 'bg-purple-50 text-purple-700',
  veg: 'bg-emerald-50 text-emerald-700',
  nonveg: 'bg-orange-50 text-orange-700',
};

export default function PillBadge({ variant = 'gold', children, className = '' }) {
  return (
    <span className={`pill ${variants[variant] || variants.gold} ${className}`}>
      {children}
    </span>
  );
}
