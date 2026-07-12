// MealMind constants

export const MEAL_TYPES = {
  BREAKFAST: 'BREAKFAST',
  LUNCH: 'LUNCH',
  DINNER: 'DINNER',
};

export const MEAL_TYPE_LABELS = {
  BREAKFAST: 'Breakfast',
  LUNCH: 'Lunch',
  DINNER: 'Dinner',
};

export const MEAL_TYPE_TAGS = {
  BREAKFAST: 'Morning Fuel',
  LUNCH: 'Midday Meal',
  DINNER: 'Evening Feast',
};

export const MEAL_TYPE_ICONS = {
  BREAKFAST: '☀️',
  LUNCH: '🍽️',
  DINNER: '🌙',
};

export const HOUSEHOLD_SIZES = [
  { value: 'JUST_ME', label: 'Just Me', icon: '🙋', description: 'Solo dining' },
  { value: 'COUPLE', label: 'Couple', icon: '👫', description: 'Two of us' },
  { value: 'FAMILY', label: 'Family', icon: '👨‍👩‍👧‍👦', description: '3-5 members' },
  { value: 'JOINT_FAMILY', label: 'Joint Family', icon: '🏠', description: '6+ members' },
];

export const FOOD_TYPES = [
  { value: 'PURE_VEG', label: 'Pure Veg', icon: '🥬', description: 'Plant-based meals only' },
  { value: 'VEG_EGG', label: 'Veg + Egg', icon: '🥚', description: 'Vegetarian with eggs' },
  { value: 'NON_VEG', label: 'Non-Veg', icon: '🍗', description: 'All types of food' },
];

export const COOKING_STYLES = [
  { value: 'QUICK_SIMPLE', label: 'Quick & Simple', icon: '⚡', description: 'Under 30 minutes' },
  { value: 'TRADITIONAL', label: 'Traditional', icon: '🍯', description: 'Classic recipes' },
  { value: 'HEALTHY', label: 'Healthy', icon: '🥗', description: 'Nutritious choices' },
  { value: 'EXPERIMENTAL', label: 'Experimental', icon: '🧪', description: 'Try new things' },
];

export const PROTEIN_OPTIONS = [
  { id: 'boiled_egg', label: 'Boiled Egg', icon: '🥚' },
  { id: 'omelette', label: 'Omelette', icon: '🍳' },
  { id: 'scrambled_egg', label: 'Scrambled Egg', icon: '🥘' },
];

export const CATEGORY_LABELS = {
  'Classic Tiffin': 'Classic Tiffin',
  'Healthy Meals': 'Healthy Meals',
  'Sides': 'Sides',
  'Kolumbu': 'Kolumbu',
  'Variety Rice': 'Variety Rice',
  'Vegetables': 'Vegetables',
  'Non-Veg Tiffin': 'Non-Veg Tiffin',
  'Non-Veg Lunch': 'Non-Veg Lunch',
};

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const DAYS_FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
