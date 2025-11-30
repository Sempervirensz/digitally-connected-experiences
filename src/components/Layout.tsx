import { Outlet, Link, useNavigate } from 'react-router-dom';
import { auth } from '../utils/auth';

export default function Layout() {
  const navigate = useNavigate();
  const user = auth.getCurrentUser();

  const handleLogout = () => {
    auth.logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-lg font-light text-gray-900 tracking-tight">
                Digitally Connected
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-xs text-gray-500 uppercase tracking-wider capitalize">{user?.plan}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-light transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

