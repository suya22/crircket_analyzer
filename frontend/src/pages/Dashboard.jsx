import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Navbar from '../components/Navbar';
import api from '../utils/api';

const Dashboard = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await api.get('/matches');
        setMatches(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  // Stats calculations
  const totalMatches = matches.length;
  const wins = matches.filter(m => m.result === 'won').length;
  const totalRuns = matches.reduce((sum, m) => sum + m.batting.runs, 0);
  const totalWickets = matches.reduce((sum, m) => sum + m.bowling.wickets, 0);

  // Chart data
  const chartData = [...matches].reverse().map((m, i) => ({
    match: `M${i + 1}`,
    runs: m.batting.runs,
    wickets: m.bowling.wickets
  }));

  if (loading) return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <p className="text-white text-xl">Loading...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Welcome */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-white">Your Dashboard</h2>
          <Link
            to="/add-match"
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
          >
            + Add Match
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Matches', value: totalMatches, icon: '🏏' },
            { label: 'Wins', value: wins, icon: '🏆' },
            { label: 'Total Runs', value: totalRuns, icon: '🏃' },
            { label: 'Total Wickets', value: totalWickets, icon: '🎯' },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-800 rounded-2xl p-4 text-center">
              <p className="text-3xl mb-1">{stat.icon}</p>
              <p className="text-2xl font-bold text-green-400">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Chart */}
        {matches.length > 0 && (
          <div className="bg-gray-800 rounded-2xl p-6 mb-8">
            <h3 className="text-white font-semibold mb-4">Performance Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="match" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="runs" stroke="#10B981" strokeWidth={2} name="Runs" />
                <Line type="monotone" dataKey="wickets" stroke="#F59E0B" strokeWidth={2} name="Wickets" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Match History */}
        <div className="bg-gray-800 rounded-2xl p-6">
          <h3 className="text-white font-semibold mb-4">Match History</h3>
          {matches.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-4xl mb-3">🏏</p>
              <p className="text-gray-400">No matches yet.</p>
              <Link to="/add-match" className="text-green-400 hover:underline text-sm">
                Log your first match
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {matches.map((match) => (
                <div key={match._id} className="bg-gray-700 rounded-xl p-4 flex justify-between items-center">
                  <div>
                    <p className="text-white font-medium">vs {match.opponent}</p>
                    <p className="text-gray-400 text-sm">
                      {match.batting.runs} runs • {match.bowling.wickets} wickets
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      match.result === 'won' ? 'bg-green-500' :
                      match.result === 'lost' ? 'bg-red-500' : 'bg-yellow-500'
                    } text-white`}>
                      {match.result.toUpperCase()}
                    </span>
                    <p className="text-gray-500 text-xs mt-1">
                      {new Date(match.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;



