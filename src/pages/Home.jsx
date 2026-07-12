import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (

    <div className="w-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Updated card: Swapped white background for a sleek glassmorphic slate layer that pops against the dark global UI */}
      <div className="w-full max-w-2xl text-center space-y-8 p-8 md:p-12 rounded-3xl bg-slate-800/40 backdrop-blur-md border border-slate-700/50 shadow-2xl">

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
          Unit 07 SDLC Assignment
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white sm:leading-tight">
            Enomy<span className="text-blue-500">-Finances</span>
          </h1>
          <p className="max-w-xl mx-auto text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Currency conversion and personalised investment quotes, built with a secure,
            modern interface for smart financial tracking.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
          {user ? (
            <>
              <Link
                className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-500 shadow-md hover:shadow-blue-600/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                to="/currency"
              >
                Currency Converter
              </Link>
              <Link
                className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 border border-slate-700 text-base font-semibold rounded-xl text-slate-200 bg-slate-800/50 hover:bg-slate-700/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-200"
                to="/investment"
              >
                Investment Calculator
              </Link>
            </>
          ) : (
            <>
              <Link
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                to="/login"
              >
                Log in
              </Link>
              <Link
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3 border border-slate-700 text-base font-semibold rounded-xl text-slate-200 bg-slate-800/50 hover:bg-slate-700/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-200"
                to="/register"
              >
                Create an account
              </Link>
            </>
          )}
        </div>

      </div>
    </div>
  );
}