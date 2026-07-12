import { useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import useMealFlowStore from '../stores/mealFlowStore';
import { useGenerateRecommendation, useGenerateSides, useCategories } from '../hooks/useMeals';
import { useConfirmMeal } from '../hooks/useHistory';
import { useExploreAdd } from '../hooks/useMeals';
import TrySomethingNewPrompt from '../components/mealflow/TrySomethingNewPrompt';
import EggPrompt from '../components/mealflow/EggPrompt';
import EggTypeSelector from '../components/mealflow/EggTypeSelector';
import TypeSelector from '../components/mealflow/TypeSelector';
import CategorySelector from '../components/mealflow/CategorySelector';
import ConfirmationCard from '../components/mealflow/ConfirmationCard';
import ExploreInput from '../components/mealflow/ExploreInput';
import NonVegSelector from '../components/mealflow/NonVegSelector';
import LeftoverPrompt from '../components/mealflow/LeftoverPrompt';
import ExternalLunchCheck from '../components/mealflow/ExternalLunchCheck';
import PillButton from '../components/ui/PillButton';
import { MEAL_TYPE_LABELS, MEAL_TYPE_ICONS } from '../lib/constants';
import { getTodayLocalDate } from '../lib/date';

export default function MealFlow() {
  const { mealType: mealTypeParam } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const mealType = mealTypeParam.toUpperCase();
  const flow = useMealFlowStore((s) => s.flows[mealType]);
  const { setFlowField, goToStep, addExcludedId, setSuggestion, resetFlow } = useMealFlowStore();

  const { data: categories } = useCategories();
  const generateRec = useGenerateRecommendation();
  const generateSidesM = useGenerateSides();
  const confirmMeal = useConfirmMeal();
  const exploreAdd = useExploreAdd();

  const isSunday = new Date().getDay() === 0;
  const targetDate = location.state?.date || getTodayLocalDate();
  const categoryName = categories?.find((category) => category.id === flow.selectedCategory)?.name || flow.categoryName;

  // Handle custom meal added from Menu Manager — auto-confirm it to DB
  useEffect(() => {
    if (location.state?.confirmedCustomMeal) {
      const customMeal = location.state.confirmedCustomMeal;
      setSuggestion(mealType, {
        meal: customMeal,
        sides: [],
        fallbackNote: null,
      });

      // Persist the confirmation to the database
      confirmMeal.mutateAsync({
        meal_id: customMeal.id,
        meal_type: mealType,
        served_date: targetDate,
        sides: [],
        protein_id: null,
      }).then(() => {
        setFlowField(mealType, 'confirmed', true);
        goToStep(mealType, 100);
      }).catch((err) => {
        console.error('Failed to confirm custom meal:', err);
        // Still show success to user — meal was created
        setFlowField(mealType, 'confirmed', true);
        goToStep(mealType, 100);
      });
    }
  }, [location.state?.confirmedCustomMeal]);

  // Reset flow when entering
  useEffect(() => {
    resetFlow(mealType);
  }, [mealType]);

  const handleEggPrompt = (wantsEgg) => {
    setFlowField(mealType, 'wantsEgg', wantsEgg);
    goToStep(mealType, wantsEgg ? 2 : 3);
  };

  const handleTrySomethingNew = (wantsNewItem) => {
    if (wantsNewItem) {
      navigate('/menu', {
        state: {
          fromMealFlow: true,
          mealType,
          targetDate,
          isVeg: flow.isVeg !== false,
          selectedCategory: flow.selectedCategory,
        },
      });
      return;
    }

    goToStep(mealType, 1);
  };

  const handleEggTypeSelect = (eggType) => {
    setFlowField(mealType, 'selectedEggType', eggType);
    goToStep(mealType, 3);
  };

  const handleTypeSelect = (isVeg) => {
    setFlowField(mealType, 'isVeg', isVeg);
    if (!isVeg) {
      goToStep(mealType, 4); // NonVeg selector
    } else {
      goToStep(mealType, 5); // Category selection
    }
  };

  const handleExternalLunch = (isExternal) => {
    setFlowField(mealType, 'isExternal', isExternal);
    if (isExternal) {
      handleSpecialMeal('Coming from Outside');
    } else {
      goToStep(mealType, 5); // Continue into the normal lunch flow
    }
  };

  const handleLeftover = (isLeftover) => {
    setFlowField(mealType, 'isLeftover', isLeftover);
    if (isLeftover) {
      handleSpecialMeal('Leftover Meal');
    } else {
      goToStep(mealType, 5); // Continue into the normal dinner flow
    }
  };

  const handleSpecialMeal = async (specialMealName) => {
    try {
      const result = await exploreAdd.mutateAsync({
        name: specialMealName,
        meal_type: mealType,
        is_veg: true,
        confirm_today: true,
        served_date: targetDate,
      });

      setSuggestion(mealType, {
        meal: result.dish,
        sides: [],
        fallbackNote: null,
      });
      setFlowField(mealType, 'confirmed', true);
      goToStep(mealType, 100);
    } catch (err) {
      console.error('Failed to store special meal:', err);
    }
  };

  const getDefaultSideCount = () => {
    if (mealType === 'LUNCH') {
      return 2;
    }
    if (mealType === 'BREAKFAST' || mealType === 'DINNER') {
      return 1;
    }
    return 0;
  };

  const generateSidesOnly = async (excludeIds = []) => {
    if (categoryName === 'Healthy Meals') {
      return [];
    }

    if (getDefaultSideCount() === 0) {
      return [];
    }

    return generateSidesM.mutateAsync({
      meal_type: mealType,
      count: getDefaultSideCount(),
      is_vegetable: mealType === 'LUNCH',
      exclude_ids: excludeIds,
    });
  };

  const buildSuggestion = async ({ categoryId = flow.selectedCategory, keepCurrentSides = false } = {}) => {
    const selectedCategoryId = categoryId || flow.selectedCategory;
    const isVeg = flow.isVeg !== false;
    const selectedCategoryName = categories?.find((category) => category.id === selectedCategoryId)?.name || flow.categoryName;

    const result = await generateRec.mutateAsync({
      meal_type: mealType,
      category_id: selectedCategoryId,
      is_veg: isVeg,
      exclude_egg: isVeg,
      session_excluded_ids: flow.sessionExcludedIds,
    });

    const sides = keepCurrentSides
      ? flow.currentSuggestion?.sides || []
      : selectedCategoryName === 'Healthy Meals'
        ? []
        : await generateSidesOnly();

    const nextSuggestion = {
      meal: result.meal,
      sides,
      fallbackNote: result.fallback_note,
    };

    setSuggestion(mealType, nextSuggestion);
    return nextSuggestion;
  };

  const handleCategorySelect = async (categoryId, categoryName) => {
    setFlowField(mealType, 'selectedCategory', categoryId);
    setFlowField(mealType, 'categoryName', categoryName);
    await buildSuggestion({ categoryId });
    goToStep(mealType, 6); // Confirmation
  };

  const handleSuggestAnotherMain = async () => {
    if (flow.currentSuggestion?.meal) {
      addExcludedId(mealType, flow.currentSuggestion.meal.id);
    }

    try {
      await buildSuggestion({ keepCurrentSides: true });
    } catch (err) {
      console.error('Failed to regenerate main dish:', err);
    }
  };

  const handleSuggestAnotherSide = async () => {
    const excludeIds = flow.currentSuggestion?.sides?.map((side) => side.id) || [];

    try {
      const sides = await generateSidesOnly(excludeIds);
      setSuggestion(mealType, {
        ...flow.currentSuggestion,
        sides,
      });
    } catch (err) {
      console.error('Failed to regenerate side dishes:', err);
    }
  };

  const handleConfirm = async (proteinId = null) => {
    if (!flow.currentSuggestion?.meal) return;

    try {
      await confirmMeal.mutateAsync({
        meal_id: flow.currentSuggestion.meal.id,
        meal_type: mealType,
        served_date: targetDate,
        sides: flow.currentSuggestion.sides?.map(s => s.id) || [],
        protein_id: proteinId || flow.selectedEggType || null,
      });
      setFlowField(mealType, 'confirmed', true);
      goToStep(mealType, 100); // Success
    } catch (err) {
      console.error('Failed to confirm meal:', err);
    }
  };

  const handleNonVegSelect = async (meal) => {
    setSuggestion(mealType, { meal, sides: [], fallbackNote: null });
    try {
      await confirmMeal.mutateAsync({
        meal_id: meal.id,
        meal_type: mealType,
        served_date: targetDate,
        sides: [],
        protein_id: null,
      });
      setFlowField(mealType, 'confirmed', true);
      goToStep(mealType, 100);
    } catch (err) {
      console.error('Failed to confirm meal:', err);
    }
  };

  const handleExploreSubmit = async (name) => {
    try {
      await exploreAdd.mutateAsync({
        name,
        meal_type: mealType,
        is_veg: flow.isVeg ?? true,
        confirm_today: true,
        served_date: targetDate,
      });
      setFlowField(mealType, 'confirmed', true);
      goToStep(mealType, 100);
    } catch (err) {
      console.error('Failed to add explore dish:', err);
    }
  };

  // Determine which categories to show
  const getCategoryOptions = () => {
    if (!categories) return [];
    if (mealType === 'BREAKFAST' || mealType === 'DINNER') {
      return categories.filter(c =>
        c.name === 'Classic Tiffin' || c.name === 'Healthy Meals'
      );
    }
    if (mealType === 'LUNCH') {
      return categories.filter(c =>
        c.name === 'Variety Rice' || c.name === 'Kolumbu'
      );
    }
    return [];
  };

  // Get non-veg categories
  const getNonVegCategory = () => {
    if (!categories) return null;
    if (mealType === 'BREAKFAST' || mealType === 'DINNER') {
      return categories.find(c => c.name === 'Non-Veg Tiffin');
    }
    if (mealType === 'LUNCH') {
      return categories.find(c => c.name === 'Non-Veg Lunch');
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="eyebrow text-gold block mb-1">MEAL PLANNING</span>
            <h1 className="font-serif text-2xl font-bold text-charcoal flex items-center gap-2">
              {MEAL_TYPE_ICONS[mealType]} {MEAL_TYPE_LABELS[mealType]}
            </h1>
          </div>
          <button
            onClick={() => navigate('/')}
            className="text-sm text-muted hover:text-charcoal font-sans transition-colors"
          >
            ← Back
          </button>
        </div>

        {isSunday && flow.currentStep < 100 && (
          <div className="card p-4 mb-6 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 animate-fade-in">
            <p className="text-sm font-sans text-charcoal-lighter">
              🍗 It's Sunday! Going straight to non-veg options.
            </p>
          </div>
        )}

        {/* Step content */}
        <div className="animate-slide-up" key={flow.currentStep}>
          {/* Step 0: Egg choice */}
          {flow.currentStep === 0 && (
            <TrySomethingNewPrompt onSelect={handleTrySomethingNew} />
          )}

          {/* Step 1: Egg prompt */}
          {flow.currentStep === 1 && (
            <EggPrompt onSelect={handleEggPrompt} />
          )}

          {/* Step 2: Egg type */}
          {flow.currentStep === 2 && (
            <EggTypeSelector
              onSelect={handleEggTypeSelect}
            />
          )}

          {/* Step 3: Next meal question after egg choice */}
          {flow.currentStep === 3 && mealType === 'BREAKFAST' && (
            <TypeSelector
              mealType={mealType}
              onSelect={handleTypeSelect}
            />
          )}

          {flow.currentStep === 3 && mealType === 'LUNCH' && (
            <ExternalLunchCheck
              onSelect={handleExternalLunch}
            />
          )}

          {flow.currentStep === 3 && mealType === 'DINNER' && (
            <LeftoverPrompt
              onSelect={handleLeftover}
            />
          )}

          {/* Step 4: Non-Veg Selector */}
          {flow.currentStep === 4 && !flow.isVeg && (
            <NonVegSelector
              categoryId={getNonVegCategory()?.id}
              onSelect={handleNonVegSelect}
              onBack={() => goToStep(mealType, 3)}
            />
          )}

          {/* Step 5: Category Selection */}
          {flow.currentStep === 5 && (
            <CategorySelector
              categories={getCategoryOptions()}
              mealType={mealType}
              onSelect={handleCategorySelect}
            />
          )}

          {/* Step 6: Confirmation */}
          {flow.currentStep === 6 && (
            <ConfirmationCard
              suggestion={flow.currentSuggestion}
              selectedEggType={flow.selectedEggType}
              onConfirm={handleConfirm}
              onSuggestAnotherMain={handleSuggestAnotherMain}
              onSuggestAnotherSide={handleSuggestAnotherSide}
              isLoading={generateRec.isPending || confirmMeal.isPending}
            />
          )}

          {/* Step 7: Explore */}
          {flow.currentStep === 7 && (
            <ExploreInput
              mealType={mealType}
              onSubmit={handleExploreSubmit}
              onBack={() => goToStep(mealType, 6)}
              isLoading={exploreAdd.isPending}
            />
          )}

          {/* Step 100: Success */}
          {flow.currentStep === 100 && (
            <div className="text-center py-12 animate-scale-in">
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
                Meal Confirmed!
              </h2>
              <p className="text-muted font-sans mb-2">
                {flow.currentSuggestion?.meal?.name || 'Your meal'} is set for {MEAL_TYPE_LABELS[mealType].toLowerCase()}.
              </p>
              {flow.currentSuggestion?.sides?.length > 0 && (
                <p className="text-xs text-muted font-sans mb-6">
                  With: {flow.currentSuggestion.sides.map(s => s.name).join(', ')}
                </p>
              )}
              <PillButton variant="forest" onClick={() => navigate('/')}>
                Back to Dashboard
              </PillButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
