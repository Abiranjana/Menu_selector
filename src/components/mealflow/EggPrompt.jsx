export default function EggPrompt({ onSelect }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
        Do you want Egg?
      </h2>
      <p className="text-muted font-sans text-sm mb-8">
        Pick this first, then we'll continue with the meal flow
      </p>
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        <button
          onClick={() => onSelect(true)}
          className="card p-6 text-center border-2 border-transparent hover:border-amber-300 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🥚</span>
          <span className="font-sans font-semibold text-charcoal block">Yes</span>
          <span className="text-xs text-muted font-sans">Choose egg type</span>
        </button>
        <button
          onClick={() => onSelect(false)}
          className="card p-6 text-center border-2 border-transparent hover:border-gray-200 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🚫</span>
          <span className="font-sans font-semibold text-charcoal block">No</span>
          <span className="text-xs text-muted font-sans">Skip egg</span>
        </button>
      </div>
    </div>
  );
}
