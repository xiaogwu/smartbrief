import React, { useState } from 'react';
import axios from 'axios';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import InputSection from './components/InputSection';
import SummaryCard from './components/SummaryCard';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  const handleAnalyze = async (data) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_URL}/api/analyze`, data);
      setResult(response.data);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError(
        err.response?.data?.error ||
        'Failed to analyze content. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <Sparkles className="text-blue-600" size={40} />
            SmartBrief
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get concise summaries, key takeaways, and sentiment analysis from any article or text in seconds.
          </p>
        </div>

        <InputSection onAnalyze={handleAnalyze} />

        {loading && (
          <div className="mt-12 flex flex-col items-center justify-center text-gray-500">
            <Loader2 className="animate-spin mb-4 text-blue-600" size={48} />
            <p className="text-lg font-medium">Analyzing content with AI...</p>
          </div>
        )}

        {error && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 text-red-700 max-w-2xl mx-auto">
            <AlertCircle className="shrink-0 mt-0.5" size={20} />
            <p>{error}</p>
          </div>
        )}

        {result && (
          <SummaryCard
            summary={result.summary}
            keywords={result.keywords}
            sentiment={result.sentiment}
          />
        )}
      </div>
    </div>
  );
}

export default App;
