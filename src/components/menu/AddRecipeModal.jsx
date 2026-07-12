import React, { useState, useEffect } from 'react';
import PillButton from '../ui/PillButton';

export default function AddRecipeModal({ isOpen, onClose, onAdd, categories = [], initialCategoryId = null, initialIsVeg = true }) {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [isVeg, setIsVeg] = useState(true);
  const [hasEgg, setHasEgg] = useState(false);
  const [isEggBased, setIsEggBased] = useState(false);
  const [isSide, setIsSide] = useState(false);
  const [sideType, setSideType] = useState('NONE');

  // Pre-fill category and veg status when opened from MealFlow
  useEffect(() => {
    if (isOpen) {
      if (initialCategoryId) setCategoryId(String(initialCategoryId));
      setIsVeg(initialIsVeg !== false);
    }
  }, [isOpen, initialCategoryId, initialIsVeg]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !categoryId) return;

    onAdd({
      name: name.trim(),
      category_id: parseInt(categoryId),
      is_veg: isVeg,
      has_egg: hasEgg,
      is_egg_based: isEggBased,
      is_side: isSide,
      side_type: sideType === 'NONE' ? null : sideType,
    });

    // Reset fields
    setName('');
    setCategoryId('');
    setIsVeg(true);
    setHasEgg(false);
    setIsEggBased(false);
    setIsSide(false);
    setSideType('NONE');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/40 backdrop-blur-sm animate-fade-in">
      <div className="card w-full max-w-lg p-8 border border-gold-100/50 shadow-elevated animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl font-bold text-charcoal">Add Custom Recipe</h2>
          <button
            onClick={onClose}
            className="text-muted hover:text-charcoal text-xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 font-sans">
          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">
              Recipe Name
            </label>
            <input
              type="text"
              required
              className="input-base"
              placeholder="e.g. Tomato Rice"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal mb-1.5">
              Category
            </label>
            <select
              required
              className="input-base"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <option value="">Select a category...</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="block text-sm font-medium text-charcoal">Diet Type</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsVeg(true)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    isVeg
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                      : 'bg-white border-gray-200 text-muted'
                  }`}
                >
                  🥬 Vegetarian
                </button>
                <button
                  type="button"
                  onClick={() => setIsVeg(false)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    !isVeg
                      ? 'bg-orange-50 border-orange-500 text-orange-700'
                      : 'bg-white border-gray-200 text-muted'
                  }`}
                >
                  🍗 Non-Veg
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="block text-sm font-medium text-charcoal">Has Egg</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHasEgg(true);
                    setIsEggBased(true);
                  }}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    hasEgg
                      ? 'bg-amber-50 border-amber-500 text-amber-700'
                      : 'bg-white border-gray-200 text-muted'
                  }`}
                >
                  🥚 Yes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHasEgg(false);
                    setIsEggBased(false);
                  }}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    !hasEgg
                      ? 'bg-white border-gray-300 text-charcoal-light font-medium'
                      : 'bg-white border-gray-200 text-muted'
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="block text-sm font-medium text-charcoal">Is Side Dish</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsSide(true)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    isSide
                      ? 'bg-gold-50 border-gold text-gold-700'
                      : 'bg-white border-gray-200 text-muted'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSide(false);
                    setSideType('NONE');
                  }}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                    !isSide
                      ? 'bg-white border-gray-300 text-charcoal-light font-medium'
                      : 'bg-white border-gray-200 text-muted'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            {isSide && (
              <div className="flex flex-col gap-2">
                <label className="block text-sm font-medium text-charcoal">Side Type</label>
                <select
                  className="input-base py-1 px-3 text-xs"
                  value={sideType}
                  onChange={(e) => setSideType(e.target.value)}
                >
                  <option value="NONE">None</option>
                  <option value="CHUTNEY">Chutney</option>
                  <option value="GRAVY">Gravy</option>
                </select>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <PillButton variant="outline" onClick={onClose}>
              Cancel
            </PillButton>
            <PillButton type="submit" variant="forest">
              Add Recipe
            </PillButton>
          </div>
        </form>
      </div>
    </div>
  );
}
