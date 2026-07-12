import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSignup } from '../hooks/useAuth';
import PillButton from '../components/ui/PillButton';

export default function Signup() {
  const navigate = useNavigate();
  const signupMutation = useSignup();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email format';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await signupMutation.mutateAsync(form);
      navigate('/onboarding');
    } catch (err) {
      setErrors({ general: err.response?.data?.error || 'Signup failed' });
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-gold">
              <path d="M12 2C9 2 6 4 6 8c0 3 2 5 4 6v6h4v-6c2-1 4-3 4-6 0-4-3-6-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 22h8M12 14v-4M9 6c1-1 2-1.5 3-1.5s2 .5 3 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="font-serif text-3xl font-bold text-charcoal mb-1">Create your account</h1>
          <p className="text-muted font-sans text-sm">Start your personalized meal planning journey</p>
        </div>

        {/* Card */}
        <div className="card p-8 border border-gold-100/50">
          {errors.general && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-sans animate-fade-in">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-sans font-medium text-charcoal mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                className={`input-base ${errors.name ? 'border-red-300 focus:ring-red-200' : ''}`}
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 font-sans">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-sans font-medium text-charcoal mb-1.5">
                Email
              </label>
              <input
                type="email"
                className={`input-base ${errors.email ? 'border-red-300 focus:ring-red-200' : ''}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500 font-sans">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-sans font-medium text-charcoal mb-1.5">
                Password
              </label>
              <input
                type="password"
                className={`input-base ${errors.password ? 'border-red-300 focus:ring-red-200' : ''}`}
                placeholder="At least 6 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-red-500 font-sans">{errors.password}</p>
              )}
            </div>

            <PillButton
              type="submit"
              variant="forest"
              className="w-full justify-center"
              loading={signupMutation.isPending}
            >
              Create Account
            </PillButton>
          </form>

          <p className="text-center text-sm text-muted font-sans mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-gold font-semibold hover:text-gold-dark transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
