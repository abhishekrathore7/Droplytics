'use client';

import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import Link from 'next/link';
import { Send, Sparkles, ArrowRight, Bot, User } from 'lucide-react';
import { buildDataSummary } from '@/lib/analytics';
import { ChatMessage } from '@/types';
import { cn } from '@/lib/utils';

const QUICK_QUESTIONS = [
  'Summarize this dataset',
  'What are the key trends?',
  'Which category performs best?',
  'Find any anomalies or outliers',
  'What is the average revenue?',
];

export default function ChatPage() {
  const { dataset, chatHistory, addChatMessage } = useAppStore();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const key = localStorage.getItem('droplytics_api_key') || '';
    setApiKey(key);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, loading]);

  const sendMessage = async (msg: string) => {
    if (!msg.trim() || !dataset || loading) return;
    setInput('');

    const userMsg: ChatMessage = { role: 'user', content: msg };
    addChatMessage(userMsg);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msg,
          history: chatHistory.slice(-10),
          dataSummary: buildDataSummary(
            dataset.fullData || dataset.sampleData,
            dataset.schema,
            dataset.headers
          ),
          apiKey,
        }),
      });

      const data = await res.json();
      addChatMessage({ role: 'assistant', content: data.reply || 'No response.' });
    } catch (e) {
      addChatMessage({ role: 'assistant', content: 'Error: Could not reach AI. Check your API key in Settings.' });
    } finally {
      setLoading(false);
    }
  };

  if (!dataset) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-32 text-center px-6">
        <p className="text-gray-500 dark:text-gray-400 mb-4">Upload a CSV to start chatting with your data.</p>
        <Link href="/dashboard/upload" className="inline-flex items-center gap-1.5 text-sm text-indigo-600 font-medium hover:underline">
          Upload a CSV <ArrowRight size={13} />
        </Link>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col max-h-[calc(100vh-56px)]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
          <Sparkles size={15} className="text-indigo-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">AI Chat</p>
          <p className="text-xs text-gray-400">{dataset.name} · {dataset.rowCount.toLocaleString()} rows</p>
        </div>
        {!apiKey && (
          <Link href="/dashboard/settings" className="ml-auto text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/30 px-3 py-1.5 rounded-lg border border-amber-100 dark:border-amber-900">
            Add API key to enable AI →
          </Link>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {chatHistory.length === 0 && (
          <div className="text-center py-12">
            <Bot size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-400 mb-6">Ask anything about your CSV data</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {chatHistory.map((msg, i) => (
          <div key={i} className={cn('flex gap-3', msg.role === 'user' ? 'justify-end' : 'justify-start')}>
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Sparkles size={13} className="text-indigo-500" />
              </div>
            )}
            <div className={cn(
              'max-w-[78%] text-sm leading-relaxed px-4 py-2.5 rounded-2xl',
              msg.role === 'user'
                ? 'bg-indigo-600 text-white rounded-br-sm'
                : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-bl-sm'
            )}>
              {msg.content}
            </div>
            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                <User size={13} className="text-gray-500" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 justify-start">
            <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center flex-shrink-0">
              <Sparkles size={13} className="text-indigo-500" />
            </div>
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-4 py-2.5 rounded-2xl rounded-bl-sm">
              <div className="flex gap-1 items-center h-5">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
        {chatHistory.length > 0 && (
          <div className="flex gap-2 mb-3 flex-wrap">
            {QUICK_QUESTIONS.slice(0, 3).map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-xs px-2.5 py-1 rounded-full border border-gray-100 dark:border-gray-800 text-gray-400 hover:text-indigo-600 hover:border-indigo-200 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <input
            className="flex-1 text-sm px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 transition-all"
            placeholder="Ask about your data..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) sendMessage(input); }}
            disabled={loading}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
