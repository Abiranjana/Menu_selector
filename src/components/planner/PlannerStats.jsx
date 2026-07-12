import StatCard from '../ui/StatCard';

export default function PlannerStats({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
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
        total={21}
        color="gold"
        icon="📋"
      />
    </div>
  );
}
