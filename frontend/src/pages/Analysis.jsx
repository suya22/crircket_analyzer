import { useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';

const Analysis = () => {
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getAnalysis = async () => {
    setLoading(true);
    setError('');
    setAnalysis('');
    try {
      const res = await api.get('/matches/analysis/ai');
      setAnalysis(res.data.analysis);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get analysis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-white mb-2">AI Performance Analysis</h2>
        <p className="text-gray-400 mb-6">Get personalized coaching feedback based on your last 5 matches.</p>

        <button
          onClick={getAnalysis}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition disabled:opacity-50 mb-6"
        >
          {loading ? 'Analyzing your performance...' : '🤖 Generate AI Analysis'}
        </button>

        {error && (
          <div className="bg-red-500 text-white p-4 rounded-lg mb-4">
            {error}
          </div>
        )}

        {analysis && (
          <div className="bg-gray-800 rounded-2xl p-6">
            <h3 className="text-green-400 font-semibold mb-4">Your Coaching Report</h3>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
              {analysis}
            </p>
          </div>
        )}

        {!analysis && !loading && !error && (
          <div className="bg-gray-800 rounded-2xl p-8 text-center">
            <p className="text-4xl mb-3">🏏</p>
            <p className="text-gray-400">Click the button above to get your personalized AI coaching feedback.</p>
            <p className="text-gray-500 text-sm mt-2">You need at least 1 match logged to get analysis.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analysis;



