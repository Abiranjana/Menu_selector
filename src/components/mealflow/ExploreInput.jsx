import { useState } from 'react';
import PillButton from '../ui/PillButton';

export default function ExploreInput({ mealType, onSubmit, onBack, isLoading }) {
  const [name, setName] = useState('');
  const [addToMenu, setAddToMenu] = useState(false);

  return (
    <div className="animate-scale-in">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2 text-center">
        Try something new
      </h2>
      <p className="text-muted font-sans text-sm mb-6 text-center">
        Type in any dish name — we'll add it to today's plan
      </p>

      <div className="card p-6 mb-4">
        <input
          type="text"
          className="input-base mb-4"
          placeholder="Enter your dish name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />

        <label className="flex items-center gap-3 cursor-pointer group">
          <div
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
              addToMenu
                ? 'bg-forest border-forest'
                : 'border-gray-300 group-hover:border-forest/50'
            }`}
            onClick={() => setAddToMenu(!addToMenu)}
          >
            {addToMenu && (
              <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
          <span className="text-sm font-sans text-charcoal-light">
            Add this to my menu permanently
          </span>
        </label>
      </div>

      <div className="flex gap-3">
        <PillButton
          variant="outline"
          onClick={onBack}
        >
          ← Back
        </PillButton>
        <PillButton
          variant="forest"
          className="flex-1 justify-center"
          onClick={() => onSubmit(name)}
          disabled={!name.trim()}
          loading={isLoading}
        >
          Confirm This Dish
        </PillButton>
      </div>
    </div>
  );
}
