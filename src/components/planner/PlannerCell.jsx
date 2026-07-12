import PillBadge from '../ui/PillBadge';

export default function PlannerCell({ meal, day, mealType, onPlan }) {
  const isEmpty = !meal;

  if (isEmpty) {
    return (
      <button
        onClick={() => onPlan(day, mealType)}
        className="h-full min-h-[80px] bg-cream-dark/50 rounded-xl border border-dashed border-gray-200
                   hover:border-gold/40 hover:bg-gold-50/30 transition-all duration-200
                   flex flex-col items-center justify-center gap-1 group p-2"
      >
        <span className="text-xs text-muted font-sans">Empty Slot</span>
        <span className="w-6 h-6 rounded-full bg-gray-100 group-hover:bg-gold/20 flex items-center justify-center
                         text-muted group-hover:text-gold transition-all text-sm font-bold">
          +
        </span>
      </button>
    );
  }

  return (
    <button
      onClick={() => onPlan(day, mealType)}
      className="h-full w-full min-h-[80px] bg-cream-dark/80 rounded-xl p-2.5 border border-cream-darker/50
                  hover:shadow-card hover:border-gold/30 transition-all duration-200 text-left group"
    >
      <p className="font-serif text-xs font-semibold text-charcoal leading-tight mb-1.5 line-clamp-2">
        {meal.name}
      </p>
      <div className="flex items-center justify-between">
        <PillBadge variant={meal.is_veg ? 'veg' : 'nonveg'} className="text-[9px] px-1.5 py-0.5">
          {meal.is_veg ? '🟢' : '🟠'}
        </PillBadge>
        <span className="text-[9px] text-muted opacity-0 group-hover:opacity-100 transition-opacity font-sans">
          Change
        </span>
      </div>
    </button>
  );
}
