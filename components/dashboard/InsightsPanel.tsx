'use client';

import { useEffect, useState } from 'react';
import { Sparkles, TrendingUp, AlertTriangle, Info, AlertCircle, Loader2, Key } from 'lucide-react';
import { InsightItem } from '@/types';
import { useAppStore } from '@/lib/store';
import { buildDataSummary } from '@/lib/analytics';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const ICON_MAP = {
  trend: TrendingUp,
  warning: AlertTriangle,
  info: Info,
  alert: AlertCircle,
};

const STYLE_MAP = {
  trend: 'bg-green-50 text-green-600 dark:bg-green-950/40 dark:text-green-400',
  warning: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400',
  info: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400',
  alert: 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400',
};

export function InsightsPanel({ insights }: { insights: InsightItem[] }) {
  const { dataset, setInsights, isGeneratingInsights, setGeneratingInsights } = useAppStore();
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setApiKey(localStorage.getItem('droplytics_api_key') || '');
  }, []);

  const generate = async () => {
    if (!dataset || !apiKey) return;
    setGeneratingInsights(true);
    setError('');
    try {
      const summary = buildDataSummary(
        dataset.fullData || dataset.sampleData,
        dataset.schema,
        dataset.headers
      );
      const res = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataSummary: summary, apiKey }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setInsights(data.insights);
    } catch (e) {
      setError('Failed to generate insights. Check your API key.');
    } finally {
      setGeneratingInsights(false);
    }
  };

  useEffect(() => {
    if (dataset && apiKey && insights.length === 0 && !isGeneratingInsights) {
      generate();
    }
  }, [dataset?.name, apiKey]);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Sparkles size={15} className="text-indigo-500" />
          <span className="text-sm font-medium text-gray-900 dark:text-white">AI Insights</span>
        </div>
        {dataset && apiKey && (
          <button
            onClick={generate}
            disabled={isGeneratingInsights}
            className="text-xs text-indigo-500 hover:text-indigo-700 disabled:opacity-50 flex items-center gap-1"
          >
            {isGeneratingInsights && <Loader2 size={11} className="animate-spin" />}
            Regenerate
          </button>
        )}
      </div>

      <div className="p-4">
        {isGeneratingInsights && (
          <div className="flex items-center gap-2 text-sm text-gray-400 py-4 justify-center">
            <Loader2 size={14} className="animate-spin text-indigo-400" />
            Analyzing your data...
          </div>
        )}

        {!isGeneratingInsights && !apiKey && (
          <div className="text-center py-6">
            <Key size={24} className="text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-400 mb-3">Add your Anthropic API key to generate AI insights</p>
            <Link
              href="/dashboard/settings"
              className="text-xs bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Add API Key →
            </Link>
          </div>
        )}

        {error && (
          <div className="text-sm text-red-500 bg-red-50 dark:bg-red-950/20 px-3 py-2 rounded-lg">
            {error}
          </div>
        )}

        {!isGeneratingInsights && insights.length > 0 && (
          <div className="space-y-3">
            {insights.map((ins, i) => {
              const Icon = ICON_MAP[ins.type] || Info;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5', STYLE_MAP[ins.type] || STYLE_MAP.info)}>
                    <Icon size={13} />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{ins.text}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
