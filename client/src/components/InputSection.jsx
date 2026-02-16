import React, { useState } from 'react';
import { Link2, FileText, ArrowRight } from 'lucide-react';

const InputSection = ({ onAnalyze }) => {
  const [activeTab, setActiveTab] = useState('url'); // 'url' or 'text'
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'url' && url) {
      onAnalyze({ url });
    } else if (activeTab === 'text' && text) {
      onAnalyze({ text });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
      <div className="flex space-x-4 mb-6 border-b border-gray-200">
        <button
          className={`pb-2 px-4 flex items-center gap-2 font-medium transition-colors ${
            activeTab === 'url'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('url')}
        >
          <Link2 size={18} />
          URL Input
        </button>
        <button
          className={`pb-2 px-4 flex items-center gap-2 font-medium transition-colors ${
            activeTab === 'text'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('text')}
        >
          <FileText size={18} />
          Text Input
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {activeTab === 'url' ? (
          <div>
            <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-1">
              Article URL
            </label>
            <input
              type="url"
              id="url-input"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="https://example.com/article"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required={activeTab === 'url'}
            />
          </div>
        ) : (
          <div>
            <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-1">
              Paste Content
            </label>
            <textarea
              id="text-input"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[150px]"
              placeholder="Paste your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              required={activeTab === 'text'}
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          Analyze Content
          <ArrowRight size={18} />
        </button>
      </form>
    </div>
  );
};

export default InputSection;
