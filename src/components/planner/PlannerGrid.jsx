import PlannerCell from './PlannerCell';
import { DAYS_OF_WEEK } from '../../lib/constants';
import { addLocalDays, formatLocalDate, getTodayLocalDate } from '../../lib/date';

const MEAL_TYPES = ['BREAKFAST', 'LUNCH', 'DINNER'];
const MEAL_LABELS = { BREAKFAST: 'Breakfast', LUNCH: 'Lunch', DINNER: 'Dinner' };

export default function PlannerGrid({ weekData, startDate, onPlanSlot }) {
  // Generate 7 dates from startDate
  const dates = Array.from({ length: 7 }, (_, index) => formatLocalDate(addLocalDays(new Date(`${startDate}T00:00:00`), index)));

  const today = getTodayLocalDate();

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[700px]">
        {/* Column headers (Days) */}
        <div className="grid grid-cols-[80px_repeat(7,1fr)] gap-2 mb-2">
          <div /> {/* Empty corner */}
          {DAYS_OF_WEEK.map((day, i) => (
            <div
              key={day}
              className={`text-center py-2 rounded-xl ${
                dates[i] === today
                  ? 'bg-gold/10 text-gold font-bold'
                  : 'text-muted'
              }`}
            >
              <span className="text-[10px] font-sans uppercase tracking-widest block">{day}</span>
              <span className="text-xs font-sans">{dates[i]?.slice(8)}</span>
            </div>
          ))}
        </div>

        {/* Rows (Meal types) */}
        {MEAL_TYPES.map((type) => (
          <div key={type} className="grid grid-cols-[80px_repeat(7,1fr)] gap-2 mb-2">
            <div className="flex items-center justify-end pr-2">
              <span className="tracked-caps text-[9px]">{MEAL_LABELS[type]}</span>
            </div>
            {dates.map((date) => {
              const mealForSlot = weekData?.[date]?.[type];
              return (
                <PlannerCell
                  key={`${date}-${type}`}
                  meal={mealForSlot}
                  day={date}
                  mealType={type}
                  onPlan={onPlanSlot}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
