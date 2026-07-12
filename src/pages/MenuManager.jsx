import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import EyebrowLabel from '../components/ui/EyebrowLabel';
import PillButton from '../components/ui/PillButton';
import SearchBar from '../components/menu/SearchBar';
import CategoryFilters from '../components/menu/CategoryFilters';
import DishRow from '../components/menu/DishRow';
import AddRecipeModal from '../components/menu/AddRecipeModal';
import { useMeals, useCategories, useCreateMeal, useUpdateMeal } from '../hooks/useMeals';

export default function MenuManager() {
  const navigate = useNavigate();
  const location = useLocation();
  const fromMealFlow = location.state?.fromMealFlow || false;
  const mealFlowState = fromMealFlow ? location.state : null;

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Auto-open modal if arriving from MealFlow
  useEffect(() => {
    if (fromMealFlow) {
      setIsModalOpen(true);
    }
  }, [fromMealFlow]);

  // Fetch data
  const { data: categories } = useCategories();
  const { data: meals, isLoading } = useMeals({
    category_id: categoryFilter === 'ALL' ? undefined : categoryFilter,
    search: search.trim() || undefined,
  });

  // Mutations
  const createMealMutation = useCreateMeal();
  const updateMealMutation = useUpdateMeal();

  const handleToggleActive = async (id, isActive) => {
    try {
      await updateMealMutation.mutateAsync({ id, is_active: isActive });
    } catch (err) {
      console.error('Failed to toggle active status:', err);
    }
  };

  const handleEditName = async (id, newName) => {
    try {
      await updateMealMutation.mutateAsync({ id, name: newName });
    } catch (err) {
      console.error('Failed to rename dish:', err);
    }
  };

  const handleAddRecipe = async (recipeData) => {
    try {
      const newMeal = await createMealMutation.mutateAsync(recipeData);

      // If we came from MealFlow, send the new meal back so it can be confirmed
      if (fromMealFlow && mealFlowState) {
        const mealType = mealFlowState.mealType?.toLowerCase() || 'breakfast';
        navigate(`/meal/${mealType}`, {
          state: {
            date: mealFlowState.targetDate,
            confirmedCustomMeal: newMeal,
          },
          replace: true,
        });
        return;
      }
    } catch (err) {
      console.error('Failed to add custom recipe:', err);
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 animate-fade-in">
        <div>
          <EyebrowLabel className="text-gold mb-2 block">EDITORIAL CATALOG MANAGER</EyebrowLabel>
          <h1 className="font-serif text-3xl font-bold text-charcoal">Menu Manager</h1>
          {fromMealFlow && (
            <p className="text-sm text-muted font-sans mt-1">
              Adding a custom dish for your {mealFlowState?.mealType?.toLowerCase()} plan
            </p>
          )}
        </div>
        <PillButton
          variant="forest"
          className="self-start sm:self-auto"
          onClick={() => setIsModalOpen(true)}
        >
          + Add Custom Recipe
        </PillButton>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4 mb-6">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search across all meal names, chutneys, or vegetables..."
        />
        <CategoryFilters
          activeCategory={categoryFilter}
          onSelect={setCategoryFilter}
        />
      </div>

      {/* Dish List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="skeleton h-16 w-full" />
          ))}
        </div>
      ) : meals && meals.length > 0 ? (
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {meals.map((meal) => (
            <DishRow
              key={meal.id}
              dish={meal}
              onToggleActive={handleToggleActive}
              onEditName={handleEditName}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 card border border-dashed border-gray-200">
          <p className="text-muted font-sans text-sm">No recipes found matching your filters.</p>
        </div>
      )}

      {/* Add Custom Recipe Modal */}
      <AddRecipeModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          // If user closes without adding and came from MealFlow, go back
          if (fromMealFlow) {
            navigate(-1);
          }
        }}
        onAdd={handleAddRecipe}
        categories={categories || []}
        initialCategoryId={mealFlowState?.selectedCategory || null}
        initialIsVeg={mealFlowState?.isVeg !== false}
      />
    </div>
  );
}
