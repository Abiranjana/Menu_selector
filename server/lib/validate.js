const { z } = require('zod');

// ── Auth ──────────────────────────────────────────────
const signupSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

// ── Preferences ───────────────────────────────────────
const preferencesSchema = z.object({
  household_size: z.enum(['JUST_ME', 'COUPLE', 'FAMILY', 'JOINT_FAMILY']),
  food_type: z.enum(['PURE_VEG', 'VEG_EGG', 'NON_VEG']),
  cooking_style: z.array(z.enum(['QUICK_SIMPLE', 'TRADITIONAL', 'HEALTHY', 'EXPERIMENTAL'])).min(1),
});

// ── Meals ─────────────────────────────────────────────
const createMealSchema = z.object({
  name: z.string().min(1, 'Dish name is required').max(255),
  category_id: z.number().int().positive(),
  is_veg: z.boolean().default(true),
  has_egg: z.boolean().default(false),
  is_egg_based: z.boolean().default(false),
  is_side: z.boolean().default(false),
  side_type: z.enum(['CHUTNEY', 'GRAVY']).nullable().default(null),
});

const updateMealSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  is_active: z.boolean().optional(),
}).refine(data => data.name !== undefined || data.is_active !== undefined, {
  message: 'At least one field (name or is_active) must be provided',
});

// ── Recommendations ───────────────────────────────────
const generateRecommendationSchema = z.object({
  meal_type: z.enum(['BREAKFAST', 'LUNCH', 'DINNER']),
  category_id: z.number().int().positive(),
  is_veg: z.boolean().default(true),
  exclude_egg: z.boolean().default(true),
  session_excluded_ids: z.array(z.number().int()).default([]),
});

const generateSidesSchema = z.object({
  meal_type: z.enum(['BREAKFAST', 'LUNCH', 'DINNER']),
  count: z.number().int().min(1).max(5).default(1),
  side_type: z.enum(['CHUTNEY', 'GRAVY']).nullable().optional(),
  is_vegetable: z.boolean().default(false),
  exclude_ids: z.array(z.number().int().positive()).default([]),
});

// ── History ───────────────────────────────────────────
const confirmMealSchema = z.object({
  meal_id: z.number().int().positive(),
  meal_type: z.enum(['BREAKFAST', 'LUNCH', 'DINNER']),
  served_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  sides: z.array(z.number().int().positive()).default([]),
  protein_id: z.union([
    z.number().int().positive(),
    z.string().min(1),
  ]).nullable().default(null),
});

// ── Explore ───────────────────────────────────────────
const exploreAddSchema = z.object({
  name: z.string().min(1, 'Dish name is required').max(255),
  meal_type: z.enum(['BREAKFAST', 'LUNCH', 'DINNER']),
  is_veg: z.boolean().default(true),
  category_id: z.number().int().positive().nullable().default(null),
  confirm_today: z.boolean().default(false),
  served_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

module.exports = {
  signupSchema,
  loginSchema,
  preferencesSchema,
  createMealSchema,
  updateMealSchema,
  generateRecommendationSchema,
  generateSidesSchema,
  confirmMealSchema,
  exploreAddSchema,
};
