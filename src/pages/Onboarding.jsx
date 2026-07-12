import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSavePreferences } from '../hooks/useMeals';
import useAuthStore from '../stores/authStore';
import PillButton from '../components/ui/PillButton';
import { HOUSEHOLD_SIZES, FOOD_TYPES, COOKING_STYLES } from '../lib/constants';

const STEP_BACKGROUNDS = [
  'linear-gradient(135deg, rgba(200, 132, 10, 0.08) 0%, rgba(253, 246, 236, 0.9) 100%)',
  'linear-gradient(135deg, rgba(46, 125, 82, 0.08) 0%, rgba(253, 246, 236, 0.9) 100%)',
  'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(253, 246, 236, 0.9) 100%)',
];

export default function Onboarding() {
  const navigate = useNavigate();
  const savePrefsMutation = useSavePreferences();
  const setHasPreferences = useAuthStore((s) => s.setHasPreferences);

  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState({
    household_size: null,
    food_type: null,
    cooking_style: [],
  });

  const handleNext = async () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      // Save preferences
      try {
        await savePrefsMutation.mutateAsync(prefs);
        setHasPreferences(true);
        navigate('/');
      } catch (err) {
        console.error('Failed to save preferences:', err);
      }
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0: return !!prefs.household_size;
      case 1: return !!prefs.food_type;
      case 2: return prefs.cooking_style.length > 0;
      default: return false;
    }
  };

  const toggleCookingStyle = (val) => {
    setPrefs((p) => ({
      ...p,
      cooking_style: p.cooking_style.includes(val)
        ? p.cooking_style.filter((s) => s !== val)
        : [...p.cooking_style, val],
    }));
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 transition-all duration-700"
      style={{ background: STEP_BACKGROUNDS[step] }}
    >
      {/* Progress dots */}
      <div className="flex items-center gap-2 mb-8">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === step ? 'w-8 bg-gold' : i < step ? 'w-2 bg-gold/60' : 'w-2 bg-gray-300'
            }`}
          />
        ))}
      </div>

      <div className="w-full max-w-lg animate-scale-in" key={step}>
        {/* Step 1: Household Size */}
        {step === 0 && (
          <div className="text-center">
            <span className="eyebrow text-gold mb-3 block">STEP 1 OF 3</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-2">
              Who are you cooking for?
            </h1>
            <p className="text-muted font-sans mb-8">
              This helps us tailor portions and variety
            </p>
            <div className="grid grid-cols-2 gap-4">
              {HOUSEHOLD_SIZES.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setPrefs({ ...prefs, household_size: opt.value })}
                  className={`card p-5 text-left transition-all duration-200 border-2 ${
                    prefs.household_size === opt.value
                      ? 'border-gold bg-gold-50 shadow-card-hover'
                      : 'border-transparent hover:border-gold/30'
                  }`}
                >
                  <span className="text-2xl mb-2 block">{opt.icon}</span>
                  <span className="font-sans font-semibold text-charcoal block">{opt.label}</span>
                  <span className="text-xs text-muted font-sans">{opt.description}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Food Type */}
        {step === 1 && (
          <div className="text-center">
            <span className="eyebrow text-forest mb-3 block">STEP 2 OF 3</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-2">
              What is your food preference?
            </h1>
            <p className="text-muted font-sans mb-8">
              We'll personalize your recommendations
            </p>
            <div className="space-y-4">
              {FOOD_TYPES.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setPrefs({ ...prefs, food_type: opt.value })}
                  className={`card w-full p-5 text-left transition-all duration-200 border-2 flex items-center gap-4 ${
                    prefs.food_type === opt.value
                      ? 'border-forest bg-forest-50 shadow-card-hover'
                      : 'border-transparent hover:border-forest/30'
                  }`}
                >
                  <span className="text-3xl">{opt.icon}</span>
                  <div>
                    <span className="font-sans font-semibold text-charcoal block">{opt.label}</span>
                    <span className="text-xs text-muted font-sans">{opt.description}</span>
                  </div>
                  {prefs.food_type === opt.value && (
                    <svg className="ml-auto text-forest w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Cooking Style (multi-select) */}
        {step === 2 && (
          <div className="text-center">
            <span className="eyebrow text-indigo-500 mb-3 block">STEP 3 OF 3</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal mb-2">
              What's your cooking style?
            </h1>
            <p className="text-muted font-sans mb-8">
              Select all that apply — you can change this later
            </p>
            <div className="grid grid-cols-2 gap-4">
              {COOKING_STYLES.map((opt) => {
                const selected = prefs.cooking_style.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    onClick={() => toggleCookingStyle(opt.value)}
                    className={`card p-5 text-left transition-all duration-200 border-2 ${
                      selected
                        ? 'border-indigo-400 bg-indigo-50 shadow-card-hover'
                        : 'border-transparent hover:border-indigo-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{opt.icon}</span>
                      {selected && (
                        <svg className="text-indigo-500 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                    <span className="font-sans font-semibold text-charcoal block">{opt.label}</span>
                    <span className="text-xs text-muted font-sans">{opt.description}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          {step > 0 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="text-sm font-sans font-medium text-muted hover:text-charcoal transition-colors"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}
          <PillButton
            variant="forest"
            onClick={handleNext}
            disabled={!canProceed()}
            loading={savePrefsMutation.isPending}
          >
            {step === 2 ? 'Start Planning' : 'Continue'}
            {step < 2 && <span className="ml-1">→</span>}
          </PillButton>
        </div>
      </div>
    </div>
  );
}
