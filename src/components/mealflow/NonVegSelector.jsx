import { useMeals } from '../../hooks/useMeals';
import PillBadge from '../ui/PillBadge';

export default function NonVegSelector({ categoryId, onSelect, onBack }) {
  const { data: meals, isLoading } = useMeals(
    categoryId ? { category_id: categoryId, is_veg: 'false' } : {}
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map(i => <div key={i} className="skeleton h-16 w-full" />)}
      </div>
    );
  }

  return (
    <div className="animate-slide-up">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2 text-center">
        Pick your non-veg dish
      </h2>
      <p className="text-muted font-sans text-sm mb-6 text-center">
        Select one to confirm
      </p>

      <div className="space-y-3">
        {meals?.map((meal) => (
          <button
            key={meal.id}
            onClick={() => onSelect(meal)}
            className="card w-full p-4 text-left transition-all duration-200 border-2 border-transparent
                       hover:border-orange-200 hover:shadow-card-hover flex items-center justify-between group"
          >
            <div>
              <span className="font-serif font-semibold text-charcoal block">{meal.name}</span>
              <span className="tracked-caps text-xs">{meal.category_name}</span>
            </div>
            <div className="flex items-center gap-2">
              <PillBadge variant="nonveg">Non-Veg</PillBadge>
              <svg className="w-4 h-4 text-muted group-hover:text-orange-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
        ))}
      </div>

      {onBack && (
        <button
          onClick={onBack}
          className="w-full text-center text-sm text-muted font-sans font-medium mt-4 py-2 hover:text-charcoal transition-colors"
        >
          ← Back to options
        </button>
      )}
    </div>
  );
}
