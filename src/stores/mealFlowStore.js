import { create } from 'zustand';

/**
 * Meal Flow Store — manages the step-by-step meal selection wizard.
 * Each meal type (BREAKFAST, LUNCH, DINNER) tracks its own state independently.
 */
const useMealFlowStore = create((set, get) => ({
  // Current meal flow state per meal type
  flows: {
    BREAKFAST: createInitialFlowState(),
    LUNCH: createInitialFlowState(),
    DINNER: createInitialFlowState(),
  },

  // Set a specific field for a meal type's flow
  setFlowField: (mealType, field, value) => {
    set((state) => ({
      flows: {
        ...state.flows,
        [mealType]: {
          ...state.flows[mealType],
          [field]: value,
        },
      },
    }));
  },

  // Move to next step
  nextStep: (mealType) => {
    set((state) => ({
      flows: {
        ...state.flows,
        [mealType]: {
          ...state.flows[mealType],
          currentStep: state.flows[mealType].currentStep + 1,
        },
      },
    }));
  },

  // Go to a specific step
  goToStep: (mealType, step) => {
    set((state) => ({
      flows: {
        ...state.flows,
        [mealType]: {
          ...state.flows[mealType],
          currentStep: step,
        },
      },
    }));
  },

  // Add to session excluded IDs (for "Suggest Another")
  addExcludedId: (mealType, mealId) => {
    set((state) => {
      const flow = state.flows[mealType];
      return {
        flows: {
          ...state.flows,
          [mealType]: {
            ...flow,
            sessionExcludedIds: [...new Set([...flow.sessionExcludedIds, mealId])],
          },
        },
      };
    });
  },

  // Set the current suggestion
  setSuggestion: (mealType, suggestion) => {
    set((state) => ({
      flows: {
        ...state.flows,
        [mealType]: {
          ...state.flows[mealType],
          currentSuggestion: suggestion,
        },
      },
    }));
  },

  // Reset a specific meal flow
  resetFlow: (mealType) => {
    set((state) => ({
      flows: {
        ...state.flows,
        [mealType]: createInitialFlowState(),
      },
    }));
  },

  // Reset all flows
  resetAllFlows: () => {
    set({
      flows: {
        BREAKFAST: createInitialFlowState(),
        LUNCH: createInitialFlowState(),
        DINNER: createInitialFlowState(),
      },
    });
  },
}));

function createInitialFlowState() {
  return {
    currentStep: 0,
    wantsEgg: null,
    selectedEggType: null,
    isVeg: null,              // true/false/null
    wantsProtein: null,       // true/false/null
    selectedProtein: null,    // { id, label } or null
    selectedCategory: null,   // category_id or null
    categoryName: null,       // display name
    isExternal: null,         // lunch only: is lunch from outside?
    isLeftover: null,         // dinner only: use leftovers?
    currentSuggestion: null,  // { meal, sides, fallbackNote }
    sessionExcludedIds: [],   // IDs to exclude this session
    confirmed: false,         // Was a meal confirmed?
  };
}

export default useMealFlowStore;
