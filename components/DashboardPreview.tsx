'use client';

import { TrendingUp, BarChart3, PieChart, Activity } from 'lucide-react';

export function DashboardPreview() {
  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-lg">
      {/* Preview Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4 flex items-center justify-between">
        <div>
          <h3 className="text-white font-semibold">Sample: Sales Data</h3>
          <p className="text-indigo-100 text-sm">10,245 rows · 12 columns</p>
        </div>
        <Activity className="text-white/80" size={24} />
      </div>

      {/* KPI Cards Section */}
      <div className="px-6 pt-6 pb-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mb-2">Total Revenue</p>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">$2.4M</p>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">↑ 12% vs last month</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
            <p className="text-xs text-green-600 dark:text-green-400 font-medium mb-2">Avg Order Value</p>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">$156</p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">↑ 8% vs last month</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
            <p className="text-xs text-purple-600 dark:text-purple-400 font-medium mb-2">Total Orders</p>
            <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">15.2K</p>
            <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">↑ 5% vs last month</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/20 rounded-xl p-4 border border-orange-200 dark:border-orange-800">
            <p className="text-xs text-orange-600 dark:text-orange-400 font-medium mb-2">Conversion Rate</p>
            <p className="text-2xl font-bold text-orange-900 dark:text-orange-100">3.24%</p>
            <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">↓ 0.2% vs last month</p>
          </div>
        </div>
      </div>

      {/* Charts & Table Section */}
      <div className="px-6 pb-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart Preview */}
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Revenue by Category</h4>
            <BarChart3 size={18} className="text-indigo-500" />
          </div>
          <div className="space-y-3">
            {[
              { label: 'Electronics', value: 45 },
              { label: 'Clothing', value: 32 },
              { label: 'Home & Garden', value: 28 },
              { label: 'Sports', value: 18 },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="text-xs font-medium text-gray-600 dark:text-gray-400 w-24">{item.label}</div>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
                <div className="text-xs font-semibold text-gray-900 dark:text-white w-12 text-right">${item.value}K</div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights Preview */}
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">AI Insights</h4>
            <TrendingUp size={18} className="text-emerald-500" />
          </div>
          <div className="space-y-3">
            <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-lg p-3">
              <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200 mb-1">📈 Trend</p>
              <p className="text-xs text-emerald-800 dark:text-emerald-300">Revenue trending upward for 3 consecutive months</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg p-3">
              <p className="text-xs font-semibold text-blue-900 dark:text-blue-200 mb-1">🎯 Anomaly</p>
              <p className="text-xs text-blue-800 dark:text-blue-300">Unusual spike in Electronics category (2.3x average)</p>
            </div>
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-3">
              <p className="text-xs font-semibold text-amber-900 dark:text-amber-200 mb-1">⚠️ Alert</p>
              <p className="text-xs text-amber-800 dark:text-amber-300">Conversion rate declining compared to previous quarter</p>
            </div>
          </div>
        </div>
      </div>

      {/* Data Table Preview */}
      <div className="px-6 pb-6">
        <div className="bg-white dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
            <input
              type="text"
              placeholder="Search data..."
              disabled
              className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 w-48 opacity-60"
            />
            <span className="text-xs text-gray-400 ml-auto">10,245 rows</span>
          </div>
          <div className="overflow-x-auto max-h-48">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 dark:bg-gray-800 sticky top-0">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold text-gray-600 dark:text-gray-400">Order ID</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-600 dark:text-gray-400">Customer</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-600 dark:text-gray-400">Category</th>
                  <th className="px-4 py-2 text-right font-semibold text-gray-600 dark:text-gray-400">Amount</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-600 dark:text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {[
                  { id: '#ORD-2024-001', customer: 'Sarah Johnson', category: 'Electronics', amount: '$324.50', status: 'Completed' },
                  { id: '#ORD-2024-002', customer: 'Michael Chen', category: 'Clothing', amount: '$156.00', status: 'Completed' },
                  { id: '#ORD-2024-003', customer: 'Emma Davis', category: 'Home & Garden', amount: '$89.99', status: 'Pending' },
                  { id: '#ORD-2024-004', customer: 'James Wilson', category: 'Electronics', amount: '$542.00', status: 'Completed' },
                ].map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-4 py-2 text-gray-900 dark:text-white font-medium">{row.id}</td>
                    <td className="px-4 py-2 text-gray-600 dark:text-gray-400">{row.customer}</td>
                    <td className="px-4 py-2 text-gray-600 dark:text-gray-400">{row.category}</td>
                    <td className="px-4 py-2 text-gray-900 dark:text-white font-medium text-right">{row.amount}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          row.status === 'Completed'
                            ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                            : 'bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
