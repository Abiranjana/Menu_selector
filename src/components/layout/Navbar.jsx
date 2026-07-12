import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuthStore from '../../stores/authStore';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/planner', label: 'Planner' },
    { to: '/menu', label: 'Menu Manager' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gold-100/50 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-gold">
                <path d="M12 2C9 2 6 4 6 8c0 3 2 5 4 6v6h4v-6c2-1 4-3 4-6 0-4-3-6-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 22h8M12 14v-4M9 6c1-1 2-1.5 3-1.5s2 .5 3 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 8c0-1 .5-2 1-3M21 8c0-1-.5-2-1-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="font-serif text-xl font-bold text-charcoal tracking-tight">
              MealMind
            </span>
          </Link>

          {/* Nav Links — Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-2 text-sm font-sans font-medium transition-colors duration-200 rounded-lg ${
                  isActive(link.to)
                    ? 'text-charcoal'
                    : 'text-muted hover:text-charcoal'
                }`}
              >
                {link.label}
                {isActive(link.to) && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gold rounded-full" />
                )}
              </Link>
            ))}

            {/* User menu */}
            <div className="ml-4 pl-4 border-l border-gray-200 flex items-center gap-3">
              <span className="text-sm text-muted font-sans">
                {user?.name?.split(' ')[0]}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm text-muted hover:text-red-500 font-sans font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-cream-dark transition-colors"
            onClick={() => {
              const menu = document.getElementById('mobile-menu');
              menu?.classList.toggle('hidden');
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div id="mobile-menu" className="hidden md:hidden pb-4 border-t border-gray-100 mt-2 pt-3">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`block px-4 py-2.5 text-sm font-sans rounded-lg transition-colors ${
                isActive(link.to)
                  ? 'text-charcoal bg-gold-50 font-semibold'
                  : 'text-muted hover:text-charcoal hover:bg-cream-dark'
              }`}
              onClick={() => document.getElementById('mobile-menu')?.classList.add('hidden')}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-lg font-sans mt-1"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
