export default function LeftoverPrompt({ onSelect }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
        Dinner plans
      </h2>
      <p className="text-muted font-sans text-sm mb-8">
        Do you want to use up leftovers or cook something fresh?
      </p>
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        <button
          onClick={() => onSelect(true)}
          className="card p-6 text-center border-2 border-transparent hover:border-green-200 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">♻️</span>
          <span className="font-sans font-semibold text-charcoal block">Leftover Mode</span>
          <span className="text-xs text-muted font-sans">Use today's lunch</span>
        </button>
        <button
          onClick={() => onSelect(false)}
          className="card p-6 text-center border-2 border-transparent hover:border-gold/30 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">✨</span>
          <span className="font-sans font-semibold text-charcoal block">Pick Fresh</span>
          <span className="text-xs text-muted font-sans">Cook something new</span>
        </button>
      </div>
    </div>
  );
}
