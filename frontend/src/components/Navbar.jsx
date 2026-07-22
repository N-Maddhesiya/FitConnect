import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  const navItem = ({ isActive }) =>
    `text-sm font-medium ${isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'}`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
          FitConnect
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={navItem}>Home</NavLink>
          <NavLink to="/search" className={navItem}>Search Trainers</NavLink>
          {isAuthenticated && user?.role === 'trainer' && (
            <NavLink to="/trainer/dashboard" className={navItem}>Trainer Dashboard</NavLink>
          )}
          {isAuthenticated && user?.role === 'gym_owner' && (
            <NavLink to="/owner/dashboard" className={navItem}>Owner Dashboard</NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-slate-500 sm:inline">
                {user?.name} · {user?.role?.replace('_', ' ')}
              </span>
              <button
                onClick={logout}
                className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">Login</Link>
              <Link to="/signup" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
