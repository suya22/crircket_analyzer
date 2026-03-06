import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../utils/api';

const AddMatch = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    opponent: '',
    result: 'won',
    batting: { runs: 0, balls: 0, fours: 0, sixes: 0, dismissed: false },
    bowling: { overs: 0, wickets: 0, runsConceded: 0, maidens: 0 }
  });

  const handleChange = (section, field, value) => {
    if (section === 'top') {
      setForm({ ...form, [field]: value });
    } else {
      setForm({ ...form, [section]: { ...form[section], [field]: value } });
    }
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      await api.post('/matches', form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add match');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">Log New Match</h2>

        {error && <div className="bg-red-500 text-white p-3 rounded-lg mb-4">{error}</div>}

        <div className="bg-gray-800 rounded-2xl p-6 space-y-6">

          {/* Match Info */}
          <div>
            <h3 className="text-green-400 font-semibold mb-3">Match Info</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm block mb-1">Opponent</label>
                <input
                  type="text"
                  value={form.opponent}
                  onChange={(e) => handleChange('top', 'opponent', e.target.value)}
                  placeholder="Team name"
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-1">Result</label>
                <select
                  value={form.result}
                  onChange={(e) => handleChange('top', 'result', e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                >
                  <option value="won">Won</option>
                  <option value="lost">Lost</option>
                  <option value="draw">Draw</option>
                </select>
              </div>
            </div>
          </div>

          {/* Batting */}
          <div>
            <h3 className="text-green-400 font-semibold mb-3">Batting Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              {['runs', 'balls', 'fours', 'sixes'].map((field) => (
                <div key={field}>
                  <label className="text-gray-400 text-sm block mb-1 capitalize">{field}</label>
                  <input
                    type="number"
                    value={form.batting[field]}
                    onChange={(e) => handleChange('batting', field, Number(e.target.value))}
                    className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.batting.dismissed}
                onChange={(e) => handleChange('batting', 'dismissed', e.target.checked)}
                className="w-4 h-4 accent-green-400"
              />
              <label className="text-gray-400 text-sm">Got dismissed</label>
            </div>
          </div>

          {/* Bowling */}
          <div>
            <h3 className="text-green-400 font-semibold mb-3">Bowling Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              {['overs', 'wickets', 'runsConceded', 'maidens'].map((field) => (
                <div key={field}>
                  <label className="text-gray-400 text-sm block mb-1 capitalize">{field}</label>
                  <input
                    type="number"
                    value={form.bowling[field]}
                    onChange={(e) => handleChange('bowling', field, Number(e.target.value))}
                    className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Match'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddMatch;



