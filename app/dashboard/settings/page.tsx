'use client';

import { useState, useEffect } from 'react';
import { Key, Trash2, CheckCircle } from 'lucide-react';

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const k = localStorage.getItem('droplytics_api_key') || '';
    setApiKey(k);
  }, []);

  const save = () => {
    localStorage.setItem('droplytics_api_key', apiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const clear = () => {
    localStorage.removeItem('droplytics_api_key');
    setApiKey('');
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Settings</h1>
        <p className="text-sm text-gray-500">Manage your Droplytics preferences</p>
      </div>

      <div className="space-y-5">
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-1">
            <Key size={16} className="text-indigo-500" />
            <h2 className="font-medium text-gray-900 dark:text-white text-sm">Groq API Key</h2>
          </div>
          <p className="text-xs text-gray-400 mb-4 leading-relaxed">
            Required for AI insights and chat features. Get your key at{' '}
            <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
              console.groq.com
            </a>
            . Your key is stored only in your browser and sent directly to Groq.
          </p>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="gsk_..."
            className="w-full text-sm px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 mb-3 font-mono"
          />
          <div className="flex items-center gap-3">
            <button
              onClick={save}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Save Key
            </button>
            {apiKey && (
              <button
                onClick={clear}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-500 border border-red-100 dark:border-red-900 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
              >
                <Trash2 size={13} /> Remove
              </button>
            )}
            {saved && (
              <span className="flex items-center gap-1.5 text-sm text-green-600">
                <CheckCircle size={13} /> Saved
              </span>
            )}
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900 rounded-xl p-4">
          <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
            <strong>Privacy:</strong> CSV data is parsed entirely in your browser. Only statistical summaries (column names, min/max/avg values, top categories) are sent to the Anthropic API — never your raw data rows. Your API key is stored in localStorage and never transmitted to Droplytics servers.
          </p>
        </div>
      </div>
    </div>
  );
}
