'use client';

import { useAppStore } from '@/lib/store';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ColumnSchema } from '@/types';
import { cn } from '@/lib/utils';

const TYPE_STYLES: Record<string, string> = {
  numeric: 'bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-400',
  categorical: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400',
  date: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400',
  text: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  id: 'bg-pink-50 text-pink-700 dark:bg-pink-950/50 dark:text-pink-400',
};

function SchemaCard({ s }: { s: ColumnSchema }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors">
      <p className="font-medium text-sm text-gray-900 dark:text-white truncate mb-2" title={s.col}>{s.col}</p>
      <span className={cn('inline-block text-xs px-2 py-0.5 rounded-full font-medium mb-3', TYPE_STYLES[s.type] || TYPE_STYLES.text)}>
        {s.type}
      </span>
      <div className="space-y-1 text-xs text-gray-400">
        {s.type === 'numeric' && (
          <>
            <div className="flex justify-between"><span>Min</span><span className="text-gray-600 dark:text-gray-300">{s.min?.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Max</span><span className="text-gray-600 dark:text-gray-300">{s.max?.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Avg</span><span className="text-gray-600 dark:text-gray-300">{s.avg?.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Sum</span><span className="text-gray-600 dark:text-gray-300">{s.sum?.toFixed(0)}</span></div>
          </>
        )}
        {s.type === 'categorical' && (
          <>
            <div className="flex justify-between"><span>Unique</span><span className="text-gray-600 dark:text-gray-300">{s.uniqueCount}</span></div>
            <div className="flex justify-between"><span>Top</span><span className="text-gray-600 dark:text-gray-300 truncate max-w-[100px]" title={s.topVal}>{s.topVal}</span></div>
            <div className="flex justify-between"><span>Top count</span><span className="text-gray-600 dark:text-gray-300">{s.topCount}</span></div>
          </>
        )}
        {(s.type === 'text' || s.type === 'date') && (
          <div className="flex justify-between"><span>Unique</span><span className="text-gray-600 dark:text-gray-300">{s.uniqueCount}</span></div>
        )}
        <div className="flex justify-between"><span>Non-null</span><span className="text-gray-600 dark:text-gray-300">{s.nonNull}</span></div>
        {s.missing > 0 && (
          <div className="flex justify-between text-red-400"><span>Missing</span><span>{s.missing}</span></div>
        )}
      </div>
    </div>
  );
}

export default function SchemaPage() {
  const { dataset } = useAppStore();

  if (!dataset) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-32 text-center px-6">
        <p className="text-gray-500 dark:text-gray-400 mb-4">No dataset loaded.</p>
        <Link href="/dashboard/upload" className="inline-flex items-center gap-1.5 text-sm text-indigo-600 font-medium hover:underline">
          Upload a CSV <ArrowRight size={13} />
        </Link>
      </div>
    );
  }

  const nums = dataset.schema.filter((s) => s.type === 'numeric');
  const cats = dataset.schema.filter((s) => s.type === 'categorical');
  const dates = dataset.schema.filter((s) => s.type === 'date');
  const other = dataset.schema.filter((s) => s.type === 'text' || s.type === 'id');

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Dataset Schema</h1>
        <p className="text-sm text-gray-500">{dataset.name} · {dataset.columnCount} columns detected</p>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { label: 'Numeric', count: nums.length, color: 'bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400' },
          { label: 'Categorical', count: cats.length, color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400' },
          { label: 'Date', count: dates.length, color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400' },
          { label: 'Text / ID', count: other.length, color: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300' },
        ].map(({ label, count, color }) => (
          <div key={label} className={cn('rounded-xl p-4 text-center', color)}>
            <div className="text-2xl font-semibold">{count}</div>
            <div className="text-xs font-medium mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {dataset.schema.map((s) => (
          <SchemaCard key={s.col} s={s} />
        ))}
      </div>
    </div>
  );
}
