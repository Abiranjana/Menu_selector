export default function SundayBanner() {
  return (
    <div className="card p-6 border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 mb-8 animate-slide-up">
      <div className="flex items-center gap-4">
        <div className="text-4xl">🍗</div>
        <div>
          <h3 className="font-serif text-xl font-bold text-charcoal mb-1">
            Sunday Special!
          </h3>
          <p className="text-sm font-sans text-charcoal-lighter">
            I don't think veg stands a chance today 😄 What are you choosing?
          </p>
        </div>
      </div>
    </div>
  );
}
