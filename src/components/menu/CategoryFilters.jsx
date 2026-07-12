import React from 'react';

const CATEGORIES = [
  { id: 'ALL', name: 'All Dishes' },
  { id: 1, name: 'Classic Tiffin' },
  { id: 2, name: 'Healthy Meals' },
  { id: 4, name: 'Kolumbu' },
  { id: 5, name: 'Variety Rice' },
  { id: 6, name: 'Vegetables' },
  { id: 3, name: 'Sides' },
  { id: 7, name: 'Non-Veg Tiffin' },
  { id: 8, name: 'Non-Veg Lunch' },
];

export default function CategoryFilters({ activeCategory, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none mask-image">
      {CATEGORIES.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-sans font-medium transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-gold text-white shadow-sm'
                : 'bg-white text-charcoal hover:bg-cream-dark border border-gray-100'
            }`}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}
