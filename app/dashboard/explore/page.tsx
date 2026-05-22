'use client';

import { useAppStore } from '@/lib/store';
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { buildChartConfigs } from '@/lib/analytics';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  ScatterChart, Scatter, Legend,
} from 'recharts';

const COLORS = ['#6366f1','#0ea5e9','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#84cc16'];

const TYPE_BADGE: Record<string, string> = {
  numeric:     'bg-green-100 text-green-700',
  categorical: 'bg-blue-100 text-blue-700',
  date:        'bg-amber-100 text-amber-700',
  text:        'bg-gray-100 text-gray-600',
  id:          'bg-pink-100 text-pink-700',
};

function ChartCard({ config }: { config: ReturnType<typeof buildChartConfigs>[0] }) {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5 hover:border-indigo-100 dark:hover:border-indigo-900 transition-colors">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">{config.title}</p>
      <ResponsiveContainer width="100%" height={240}>
        {config.type === 'pie' ? (
          <PieChart>
            <Pie
              data={config.data}
              dataKey={config.yKey}
              nameKey={config.xKey}
              cx="50%" cy="50%"
              outerRadius={85}
              innerRadius={35}
              paddingAngle={2}
              label={({ name, percent }: { name: string; percent: number }) =>
                percent > 0.05 ? `${name} ${(percent * 100).toFixed(0)}%` : ''
              }
              labelLine={false}
            >
              {config.data.map((_: unknown, i: number) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v: number) => v.toLocaleString()} />
            <Legend iconType="circle" iconSize={8} />
          </PieChart>
        ) : config.type === 'area' ? (
          <AreaChart data={config.data} margin={{ left: 10, right: 10, top: 5, bottom: 5 }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS[0]} stopOpacity={0.2} />
                <stop offset="95%" stopColor={COLORS[0]} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey={config.xKey} tick={{ fontSize: 11 }} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v: number) => v >= 1000 ? `${(v/1000).toFixed(0)}K` : String(v)} />
            <Tooltip formatter={(v: number) => v.toLocaleString()} />
            <Area
              type="monotone"
              dataKey={config.yKey}
              stroke={COLORS[0]}
              fill="url(#areaGrad)"
              strokeWidth={2}
              dot={{ r: 3, fill: COLORS[0] }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        ) : config.type === 'scatter' ? (
          <ScatterChart margin={{ left: 10, right: 10, top: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="x" type="number" name={config.xKey} tick={{ fontSize: 11 }} />
            <YAxis dataKey="y" type="number" name={config.yKey} tick={{ fontSize: 11 }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter data={config.data} fill={COLORS[2]} fillOpacity={0.65} />
          </ScatterChart>
        ) : (
          <BarChart data={config.data} margin={{ left: 10, right: 10, top: 5, bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey={config.xKey}
              tick={{ fontSize: 10 }}
              angle={config.data.length > 6 ? -35 : 0}
              textAnchor={config.data.length > 6 ? 'end' : 'middle'}
              interval={0}
            />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v: number) => v >= 1000 ? `${(v/1000).toFixed(0)}K` : String(v)}/>
            <Tooltip formatter={(v: number) => v.toLocaleString()} />
            <Bar dataKey={config.yKey} radius={[4, 4, 0, 0]}>
              {config.data.map((_: unknown, i: number) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

export default function ExplorePage() {
  const { dataset } = useAppStore();
  const [showDebug, setShowDebug] = useState(false);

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

  const charts = buildChartConfigs(dataset.fullData || dataset.sampleData, dataset.schema);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Explore</h1>
          <p className="text-sm text-gray-500">
            {charts.length} chart{charts.length !== 1 ? 's' : ''} auto-generated · {dataset.rowCount.toLocaleString()} rows
          </p>
        </div>
        <button
          onClick={() => setShowDebug((v) => !v)}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-100 dark:border-gray-800 px-3 py-1.5 rounded-lg transition-colors"
        >
          Column types {showDebug ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>
      </div>

      {/* Debug: detected column types */}
      {showDebug && (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-4">
          <p className="text-xs font-medium text-gray-500 mb-3">Detected column types (used for chart generation)</p>
          <div className="flex flex-wrap gap-2">
            {dataset.schema.map((s) => (
              <span key={s.col} className={cn('inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium', TYPE_BADGE[s.type] || TYPE_BADGE.text)}>
                {s.col}
                <span className="opacity-60">·</span>
                {s.type}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Charts */}
      {charts.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl">
          <p className="text-gray-400 text-sm mb-2">Not enough data variety to generate charts.</p>
          <p className="text-gray-300 text-xs">Your CSV needs at least one categorical and one numeric column.</p>
          <button
            onClick={() => setShowDebug(true)}
            className="mt-4 text-xs text-indigo-500 hover:underline"
          >
            Check detected column types ↑
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {charts.map((c) => (
            <ChartCard key={c.id} config={c} />
          ))}
        </div>
      )}
    </div>
  );
}
