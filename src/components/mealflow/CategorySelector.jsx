import { MEAL_TYPE_LABELS } from '../../lib/constants';

const CATEGORY_ICONS = {
  'Classic Tiffin': '🍳',
  'Healthy Meals': '🥗',
  'Variety Rice': '🍚',
  'Kolumbu': '🍲',
};

const CATEGORY_DESCRIPTIONS = {
  'Classic Tiffin': 'Traditional favorites',
  'Healthy Meals': 'Nutritious choices',
  'Variety Rice': 'Flavored rice dishes',
  'Kolumbu': 'Curry-based combos',
};

export default function CategorySelector({ categories, mealType, onSelect }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
        What kind of {MEAL_TYPE_LABELS[mealType].toLowerCase()} are you in the mood for?
      </h2>
      <p className="text-muted font-sans text-sm mb-8">
        Choose a category and we'll suggest something great
      </p>
      <div className="space-y-4 max-w-md mx-auto">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id, cat.name)}
            className="card w-full p-5 text-left transition-all duration-200 border-2 border-transparent
                       hover:border-gold/30 hover:shadow-card-hover flex items-center gap-4 group"
          >
            <span className="text-3xl group-hover:scale-110 transition-transform">
              {CATEGORY_ICONS[cat.name] || '🍽️'}
            </span>
            <div>
              <span className="font-sans font-semibold text-charcoal block">{cat.name}</span>
              <span className="text-xs text-muted font-sans">
                {CATEGORY_DESCRIPTIONS[cat.name] || cat.name}
              </span>
            </div>
            <svg className="ml-auto text-muted group-hover:text-gold transition-colors w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
