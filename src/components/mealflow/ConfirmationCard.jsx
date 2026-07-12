import PillButton from '../ui/PillButton';
import PillBadge from '../ui/PillBadge';
import { PROTEIN_OPTIONS } from '../../lib/constants';

export default function ConfirmationCard({
  suggestion,
  selectedEggType,
  onConfirm,
  onSuggestAnotherMain,
  onSuggestAnotherSide,
  isLoading,
}) {
  const eggOption = selectedEggType
    ? PROTEIN_OPTIONS.find((option) => option.id === selectedEggType)
    : null;

  if (!suggestion?.meal) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">🤔</div>
        <h2 className="font-serif text-xl font-bold text-charcoal mb-2">No suggestions available</h2>
        <p className="text-muted font-sans text-sm mb-6">
          We couldn't find a meal matching your criteria.
        </p>
        <PillButton variant="gold" onClick={onExplore}>
          Try something new →
        </PillButton>
      </div>
    );
  }

  return (
    <div className="animate-scale-in">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-6 text-center">
        How about this?
      </h2>

      {/* Main suggestion card */}
      <div className="card p-6 mb-4 border-2 border-gold-100">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className="tracked-caps text-gold mb-1 block">SUGGESTED MEAL</span>
            <h3 className="font-serif text-xl font-bold text-charcoal">{suggestion.meal.name}</h3>
          </div>
          <PillBadge variant="veg">
            {suggestion.meal.is_veg ? '🟢 Veg' : '🟠 Non-Veg'}
          </PillBadge>
        </div>

        {/* Sides */}
        {suggestion.sides?.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className="tracked-caps text-muted block mb-2">SERVED WITH</span>
            <div className="flex flex-wrap gap-2">
              {suggestion.sides.map((side) => (
                <PillBadge key={side.id} variant="gold">
                  {side.name}
                </PillBadge>
              ))}
            </div>
          </div>
        )}

        {/* Fallback note */}
        {suggestion.fallbackNote && (
          <div className="mt-4 p-3 bg-amber-50 rounded-xl text-xs text-amber-700 font-sans">
            💡 {suggestion.fallbackNote}
          </div>
        )}

        {eggOption && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className="tracked-caps text-muted block mb-2">EGG CHOICE</span>
            <PillBadge variant="gold">
              {eggOption.icon} {eggOption.label}
            </PillBadge>
          </div>
        )}
      </div>

      {/* Actions */}
      {suggestion.meal?.is_veg !== false && suggestion.sides?.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <PillButton
            variant="forest"
            className="justify-center"
            onClick={() => onConfirm(selectedEggType)}
            loading={isLoading}
          >
            ✓ Confirm
          </PillButton>
          <PillButton
            variant="outline"
            className="justify-center"
            onClick={onSuggestAnotherMain}
            loading={isLoading}
          >
            ↻ Suggest Another Main Dish
          </PillButton>
          <PillButton
            variant="outline"
            className="justify-center"
            onClick={onSuggestAnotherSide}
            loading={isLoading}
          >
            ↻ Suggest Another Side
          </PillButton>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <PillButton
            variant="forest"
            className="flex-1 justify-center"
            onClick={() => onConfirm(selectedEggType)}
            loading={isLoading}
          >
            ✓ Confirm
          </PillButton>
          <PillButton
            variant="outline"
            className="flex-1 justify-center"
            onClick={onSuggestAnotherMain}
            loading={isLoading}
          >
            ↻ Suggest Another
          </PillButton>
        </div>
      )}
    </div>
  );
}
