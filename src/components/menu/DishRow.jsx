import React, { useState } from 'react';
import PillBadge from '../ui/PillBadge';

export default function DishRow({ dish, onToggleActive, onEditName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(dish.name);

  const handleSave = (e) => {
    e.preventDefault();
    if (editName.trim() && editName !== dish.name) {
      onEditName(dish.id, editName.trim());
    }
    setIsEditing(false);
  };

  return (
    <div className="card p-4 flex items-center justify-between border border-transparent hover:border-gold-100/50 transition-all group">
      <div className="flex-1 min-w-0 pr-4">
        {isEditing ? (
          <form onSubmit={handleSave} className="flex gap-2 max-w-md">
            <input
              type="text"
              className="input-base py-1 px-3 text-sm"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              autoFocus
              onBlur={() => setTimeout(() => setIsEditing(false), 200)}
            />
            <button
              type="submit"
              className="px-3 py-1 bg-forest text-white text-xs font-semibold rounded-lg hover:bg-forest-dark"
            >
              Save
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-2">
            <h3
              className="font-serif text-base font-semibold text-charcoal truncate cursor-pointer hover:text-gold"
              onClick={() => setIsEditing(true)}
              title="Click to rename"
            >
              {dish.name}
            </h3>
            {dish.is_custom === 1 && (
              <PillBadge variant="custom" className="text-[9px] px-1.5 py-0.5">
                Custom
              </PillBadge>
            )}
            {dish.has_egg === 1 && (
              <span title="Contains Egg" className="text-xs">
                🥚
              </span>
            )}
          </div>
        )}
        <span className="tracked-caps text-[9px] block mt-1 text-muted">
          {dish.category_name}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Status Badge clickable to toggle */}
        <button
          onClick={() => onToggleActive(dish.id, dish.is_active === 1 ? 0 : 1)}
          className="focus:outline-none cursor-pointer"
          title="Click to toggle status"
        >
          <PillBadge variant={dish.is_active === 1 ? 'green' : 'gray'}>
            {dish.is_active === 1 ? 'ACTIVE' : 'INACTIVE'}
          </PillBadge>
        </button>
        <svg
          className="w-4 h-4 text-muted-light group-hover:text-gold transition-colors"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}
