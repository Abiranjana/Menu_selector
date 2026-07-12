import { MEAL_TYPE_LABELS } from '../../lib/constants';

export default function TypeSelector({ mealType, onSelect }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
        What would you like for {MEAL_TYPE_LABELS[mealType]}?
      </h2>
      <p className="text-muted font-sans text-sm mb-8">
        Choose your preference to get started
      </p>
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        <button
          onClick={() => onSelect(true)}
          className="card p-6 text-center border-2 border-transparent hover:border-forest/30 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🥬</span>
          <span className="font-sans font-semibold text-charcoal block">Veg</span>
          <span className="text-xs text-muted font-sans">Smart suggestions</span>
        </button>
        <button
          onClick={() => onSelect(false)}
          className="card p-6 text-center border-2 border-transparent hover:border-orange-300 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🍗</span>
          <span className="font-sans font-semibold text-charcoal block">Non-Veg</span>
          <span className="text-xs text-muted font-sans">Pick from menu</span>
        </button>
      </div>
    </div>
  );
}
