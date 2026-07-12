import { useNavigate } from 'react-router-dom';
import PillBadge from '../ui/PillBadge';
import PillButton from '../ui/PillButton';
import { MEAL_TYPE_LABELS, MEAL_TYPE_TAGS, MEAL_TYPE_ICONS } from '../../lib/constants';
import { getTodayLocalDate } from '../../lib/date';

const ACCENT_COLORS = {
  BREAKFAST: 'bg-amber-400',
  LUNCH: 'bg-forest',
  DINNER: 'bg-indigo-400',
};

export default function MealSlotCard({ mealType, mealData }) {
  const navigate = useNavigate();
  const today = getTodayLocalDate();
  const hasMain = mealData?.main;
  const mainName = hasMain ? mealData.main.name : 'Unplanned Slot';
  const sides = mealData?.sides || [];
  const protein = mealData?.protein;
  const detailLines = [...sides.map((side) => side.name), protein?.name].filter(Boolean);

  return (
    <div className="card overflow-hidden animate-slide-up group">
      <div className="flex">
        {/* Colored accent bar */}
        <div className={`w-1.5 ${ACCENT_COLORS[mealType]} flex-shrink-0`} />

        <div className="flex-1 p-5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {/* Meal type label */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">{MEAL_TYPE_ICONS[mealType]}</span>
                <span className="tracked-caps">{MEAL_TYPE_LABELS[mealType]}</span>
              </div>

              {/* Meal name */}
              <h3 className={`font-serif text-base font-semibold ${hasMain ? 'text-charcoal' : 'text-muted'}`}>
                {mainName}
              </h3>

              {/* Side details */}
              {hasMain && detailLines.length > 0 && (
                <div className="mt-1 space-y-0.5">
                  {detailLines.map((line) => (
                    <p key={line} className="font-serif text-base font-semibold text-charcoal leading-tight">
                      {line}
                    </p>
                  ))}
                </div>
              )}

              {!hasMain && (
                <p className="text-xs text-muted font-sans mt-1">
                  No meal planned yet — tap to decide
                </p>
              )}
            </div>

            {/* Right side: tag + action */}
            <div className="flex flex-col items-end gap-2 ml-4">
              <PillBadge variant="gold">
                {MEAL_TYPE_TAGS[mealType]}
              </PillBadge>

              {!hasMain ? (
                <PillButton
                  variant="forest"
                  className="text-xs px-3 py-1.5"
                  onClick={() => navigate(`/meal/${mealType.toLowerCase()}`, { state: { date: today } })}>
                  Plan Now
                </PillButton>
              ) : (
                <PillButton
                  variant="outline"
                  className="text-xs px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => navigate(`/meal/${mealType.toLowerCase()}`, { state: { date: today } })}
                >
                  Change
                </PillButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
