export default function TrySomethingNewPrompt({ onSelect }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
        Would you like to try something new today?
      </h2>
      <p className="text-muted font-sans text-sm mb-8">
        You can add a custom recipe before we start planning
      </p>
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        <button
          onClick={() => onSelect(true)}
          className="card p-6 text-center border-2 border-transparent hover:border-gold/30 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">✨</span>
          <span className="font-sans font-semibold text-charcoal block">Yes</span>
          <span className="text-xs text-muted font-sans">Add a custom recipe</span>
        </button>
        <button
          onClick={() => onSelect(false)}
          className="card p-6 text-center border-2 border-transparent hover:border-gray-200 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🍽️</span>
          <span className="font-sans font-semibold text-charcoal block">No</span>
          <span className="text-xs text-muted font-sans">Continue planning</span>
        </button>
      </div>
    </div>
  );
}
