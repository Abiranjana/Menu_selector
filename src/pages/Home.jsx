import useAuthStore from '../stores/authStore';
import useMealFlowStore from '../stores/mealFlowStore';
import { useTodayMeals, useWeekStats, useClearTodayMeals } from '../hooks/useHistory';
import TodayMealPlan from '../components/home/TodayMealPlan';
import WeeklyOverview from '../components/home/WeeklyOverview';
import SundayBanner from '../components/home/SundayBanner';
import PillButton from '../components/ui/PillButton';
import { useState } from 'react';

export default function Home() {
  const user = useAuthStore((s) => s.user);
  const resetAllFlows = useMealFlowStore((s) => s.resetAllFlows);
  const clearTodayMeals = useClearTodayMeals();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const { data: todayMeals, isLoading: loadingToday, isRefetching } = useTodayMeals();
  const { data: stats, isLoading: loadingStats } = useWeekStats();

  const now = new Date();
  const isSunday = now.getDay() === 0;
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleReset = () => {
    setShowResetConfirm(true);
  };

  const confirmReset = async () => {
    await clearTodayMeals.mutateAsync();
    resetAllFlows();
    setShowResetConfirm(false);
  };

  return (
    <div className="page-container">
      {/* Greeting */}
      <div className="mb-8 animate-fade-in">
        <span className="eyebrow text-gold block mb-2">{dateStr.toUpperCase()}</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-1">
          Welcome back, {user?.name?.split(' ')[0] || 'Chef'}.
        </h1>
        <p className="text-muted font-sans">
          Here's what's on the menu today.
        </p>
      </div>

      {/* Sunday Banner */}
      {isSunday && <SundayBanner />}

      {/* Today's Meal Plan */}
      {loadingToday ? (
        <div className="space-y-4 mb-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-24 w-full" />
          ))}
        </div>
      ) : (
        <TodayMealPlan
          todayMeals={todayMeals}
          onReset={handleReset}
          isResetting={isRefetching || clearTodayMeals.isPending}
        />
      )}

      {/* Weekly Overview */}
      {loadingStats ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-32 w-full" />
          ))}
        </div>
      ) : (
        <WeeklyOverview stats={stats} />
      )}

      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 px-4">
          <div className="card w-full max-w-md p-6 animate-scale-in">
            <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">Reset today's meals?</h3>
            <p className="text-sm text-muted font-sans mb-6">
              This will remove all meal selections for today. This action cannot be undone.
            </p>
            <div className="flex items-center gap-3 justify-end">
              <PillButton variant="outline" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </PillButton>
              <PillButton variant="danger" onClick={confirmReset} loading={clearTodayMeals.isPending}>
                Yes, Reset
              </PillButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
