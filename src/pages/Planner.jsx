import { useNavigate } from 'react-router-dom';
import { useWeekMeals, useWeekStats } from '../hooks/useHistory';
import PlannerGrid from '../components/planner/PlannerGrid';
import PlannerStats from '../components/planner/PlannerStats';
import EyebrowLabel from '../components/ui/EyebrowLabel';
import { formatLocalDate } from '../lib/date';

function getMonday() {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  return formatLocalDate(monday);
}

export default function Planner() {
  const navigate = useNavigate();
  const startDate = getMonday();

  const { data: weekData, isLoading: loadingWeek } = useWeekMeals(startDate);
  const { data: stats, isLoading: loadingStats } = useWeekStats(startDate);

  const handlePlanSlot = (date, mealType) => {
    navigate(`/meal/${mealType.toLowerCase()}`, {
      state: { date },
    });
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 animate-fade-in">
        <div>
          <EyebrowLabel className="text-gold mb-2 block">WEEKLY EDITORIAL CALENDAR</EyebrowLabel>
          <h1 className="font-serif text-3xl font-bold text-charcoal">7-Day Meal Planner</h1>
        </div>
      </div>

      {/* Stats */}
      {loadingStats ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[1, 2, 3].map(i => <div key={i} className="skeleton h-28" />)}
        </div>
      ) : (
        <PlannerStats stats={stats} />
      )}

      {/* Grid */}
      {loadingWeek ? (
        <div className="skeleton h-72 w-full rounded-2xl" />
      ) : (
        <div className="card p-6 animate-slide-up">
          <PlannerGrid
            weekData={weekData?.week}
            startDate={startDate}
            onPlanSlot={handlePlanSlot}
          />
        </div>
      )}
    </div>
  );
}
