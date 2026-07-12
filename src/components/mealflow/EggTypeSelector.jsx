export default function EggTypeSelector({ onSelect }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
        What type of egg?
      </h2>
      <p className="text-muted font-sans text-sm mb-8">
        Choose the egg style before we continue
      </p>
      <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
        <button
          onClick={() => onSelect('boiled_egg')}
          className="card p-5 text-center border-2 border-transparent hover:border-amber-300 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🥚</span>
          <span className="font-sans font-semibold text-charcoal block">Boiled Egg</span>
          <span className="text-xs text-muted font-sans">Classic</span>
        </button>
        <button
          onClick={() => onSelect('omelette')}
          className="card p-5 text-center border-2 border-transparent hover:border-amber-300 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🍳</span>
          <span className="font-sans font-semibold text-charcoal block">Omelette</span>
          <span className="text-xs text-muted font-sans">Pan cooked</span>
        </button>
        <button
          onClick={() => onSelect('scrambled_egg')}
          className="card p-5 text-center border-2 border-transparent hover:border-amber-300 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🥘</span>
          <span className="font-sans font-semibold text-charcoal block">Scrambled Egg</span>
          <span className="text-xs text-muted font-sans">Soft scramble</span>
        </button>
      </div>
    </div>
  );
}
