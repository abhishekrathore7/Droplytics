'use client';

import { useAppStore } from '@/lib/store';
import Link from 'next/link';
import { Upload, Sparkles, ArrowRight, BarChart3 } from 'lucide-react';
import { KPICards } from '@/components/dashboard/KPICards';
import { InsightsPanel } from '@/components/dashboard/InsightsPanel';
import { DataTable } from '@/components/dashboard/DataTable';
import { buildKPIs, buildChartConfigs } from '@/lib/analytics';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, Cell,
} from 'recharts';

const COLORS = ['#6366f1','#0ea5e9','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#84cc16'];

export default function DashboardPage() {
  const { dataset, insights } = useAppStore();

  if (!dataset) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-32 px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center mb-5">
          <Upload size={28} className="text-indigo-500" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No dataset loaded</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-xs">
          Upload a CSV file to generate automatic insights, charts, and KPIs.
        </p>
        <Link
          href="/dashboard/upload"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          Upload your first CSV <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  const kpis = buildKPIs(dataset.fullData || dataset.sampleData, dataset.schema);
  const charts = buildChartConfigs(dataset.fullData || dataset.sampleData, dataset.schema);
  const previewCharts = charts.slice(0, 2);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">{dataset.name}</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {dataset.rowCount.toLocaleString()} rows · {dataset.columnCount} columns
          </p>
        </div>
        <Link
          href="/dashboard/chat"
          className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-700 font-medium border border-indigo-100 dark:border-indigo-900 px-3 py-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
        >
          <Sparkles size={13} /> Ask AI about this data
        </Link>
      </div>

      {/* KPI Cards */}
      <KPICards kpis={kpis} />

      {/* Inline chart previews */}
      {previewCharts.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {previewCharts.map((config) => (
            <div
              key={config.id}
              className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{config.title}</p>
                <Link href="/dashboard/explore" className="text-xs text-indigo-500 hover:underline">
                  View all →
                </Link>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                {config.type === 'area' ? (
                  <AreaChart data={config.data} margin={{ left: 5, right: 5, top: 5, bottom: 20 }}>
                    <defs>
                      <linearGradient id={`grad-${config.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS[0]} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={COLORS[0]} stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey={config.xKey} tick={{ fontSize: 10 }} interval="preserveStartEnd" />
                    <YAxis
                      tick={{ fontSize: 11 }}
                      tickFormatter={(v: number): string => {
                        if (v >= 1000) {
                          return `${(v / 1000).toFixed(1)}k`;
                        }
                        return String(v);
                      }}
                    />
                    <Tooltip formatter={(v: number) => v.toLocaleString()} />
                    <Area
                      type="monotone"
                      dataKey={config.yKey}
                      stroke={COLORS[0]}
                      fill={`url(#grad-${config.id})`}
                      strokeWidth={2}
                      dot={false}
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={config.data} margin={{ left: 5, right: 5, top: 5, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey={config.xKey}
                      tick={{ fontSize: 10 }}
                      angle={config.data.length > 6 ? -35 : 0}
                      textAnchor={config.data.length > 6 ? 'end' : 'middle'}
                      interval={0}
                    />
                      <YAxis
                        tick={{ fontSize: 11 }}
                        tickFormatter={(v: number): string => {
                          if (v >= 1000) {
                            return `${(v / 1000).toFixed(1)}k`;
                          }
                          return String(v);
                        }}
                      />
                    <Tooltip formatter={(v: number) => v.toLocaleString()} />
                    <Bar dataKey={config.yKey} radius={[3, 3, 0, 0]}>
                      {config.data.map((_: unknown, i: number) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      )}

      {charts.length > 2 && (
        <div className="flex justify-center">
          <Link
            href="/dashboard/explore"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 border border-gray-100 dark:border-gray-800 px-4 py-2 rounded-lg hover:border-indigo-200 transition-colors"
          >
            <BarChart3 size={14} />
            View all {charts.length} charts in Explore
          </Link>
        </div>
      )}

      {/* AI Insights */}
      <InsightsPanel insights={insights} />

      {/* Data Table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-gray-700 dark:text-gray-300">Data Preview</h2>
        </div>
        <DataTable
          data={dataset.fullData || dataset.sampleData}
          headers={dataset.headers}
        />
      </div>
    </div>
  );
}
