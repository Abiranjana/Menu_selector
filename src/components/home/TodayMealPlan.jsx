import MealSlotCard from './MealSlotCard';
import PillButton from '../ui/PillButton';

export default function TodayMealPlan({ todayMeals, onReset, isResetting }) {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-2xl font-bold text-charcoal">Today's Meal Plan</h2>
        <PillButton
          variant="gold"
          className="text-xs"
          onClick={onReset}
          loading={isResetting}
          aria-label="Reset today's meals"
          title="Reset today's meals"
        >
          ↻ Reset
        </PillButton>
      </div>

      <div className="space-y-4">
        {['BREAKFAST', 'LUNCH', 'DINNER'].map((type) => (
          <MealSlotCard
            key={type}
            mealType={type}
            mealData={todayMeals?.[type]}
          />
        ))}
      </div>
    </div>
  );
}
