export default function ExternalLunchCheck({ onSelect }) {
  return (
    <div className="text-center">
      <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">
        Quick check
      </h2>
      <p className="text-muted font-sans text-sm mb-8">
        Is lunch coming from outside for everyone today?
      </p>
      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
        <button
          onClick={() => onSelect(true)}
          className="card p-6 text-center border-2 border-transparent hover:border-blue-200 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🥡</span>
          <span className="font-sans font-semibold text-charcoal block">Yes, From Outside</span>
          <span className="text-xs text-muted font-sans">Skip planning</span>
        </button>
        <button
          onClick={() => onSelect(false)}
          className="card p-6 text-center border-2 border-transparent hover:border-forest/30 transition-all duration-200 hover:shadow-card-hover group"
        >
          <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🏠</span>
          <span className="font-sans font-semibold text-charcoal block">No, Cooking at Home</span>
          <span className="text-xs text-muted font-sans">Let's plan</span>
        </button>
      </div>
    </div>
  );
}
