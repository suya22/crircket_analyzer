
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gray-800 border-b border-gray-700 px-6 py-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="text-2xl font-bold text-green-400">
          🏏 CricketAI
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="text-gray-300 hover:text-green-400 transition">
            Dashboard
          </Link>
          <Link to="/add-match" className="text-gray-300 hover:text-green-400 transition">
            Add Match
          </Link>
          <Link to="/analysis" className="text-gray-300 hover:text-green-400 transition">
            AI Analysis
          </Link>
          <span className="text-gray-400 text-sm">Hi, {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;