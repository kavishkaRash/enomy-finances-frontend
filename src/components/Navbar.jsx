import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="w-full bg-slate-900 border-b border-slate-800/80 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex-shrink-0">
            <Link 
              to="/" 
              className="text-xl font-bold tracking-tight text-white hover:text-blue-400 transition-colors duration-200"
            >
              Enomy<span className="text-blue-500">-Finances</span>
            </Link>
          </div>


          <div className="flex items-center gap-1 sm:gap-4">
            {user ? (
              <>
                <Link 
                  to="/currency" 
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all duration-200"
                >
                  Currency Converter
                </Link>
                <Link 
                  to="/investment" 
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all duration-200"
                >
                  Investment Calculator
                </Link>
                

                <div className="h-4 w-px bg-slate-800 hidden sm:block mx-1"></div>
                
                <span className="text-sm font-medium text-slate-400 px-2 hidden sm:inline-block">
                  Hi, <span className="text-slate-200 font-semibold">{user.name}</span>
                </span>
                
                <button 
                  className="ml-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-300 hover:text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-900/30 transition-all duration-200" 
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold shadow-md shadow-blue-600/10 hover:shadow-lg transition-all duration-200"
                >
                  Register
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}