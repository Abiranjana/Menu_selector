import StatCard from '../ui/StatCard';

export default function WeeklyOverview({ stats }) {
  return (
    <div>
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-5">This Week's Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="VEGETARIAN DAYS"
          value={stats?.veg_days || 0}
          total={7}
          color="forest"
          icon="🥬"
        />
        <StatCard
          label="NON-VEGETARIAN DAYS"
          value={stats?.nonveg_days || 0}
          total={7}
          color="amber"
          icon="🍗"
        />
        <StatCard
          label="PLANNED MEALS"
          value={stats?.planned_meals || 0}
          total={stats?.total_slots || 21}
          color="gold"
          icon="📋"
        />
      </div>
    </div>
  );
}
