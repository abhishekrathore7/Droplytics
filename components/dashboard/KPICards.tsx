import { KPICard } from '@/types';

export function KPICards({ kpis }: { kpis: KPICard[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      {kpis.map((kpi, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-4 hover:border-indigo-100 dark:hover:border-indigo-900 transition-colors"
        >
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1.5 truncate">{kpi.label}</p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white tracking-tight truncate">
            {kpi.value}
          </p>
          {kpi.sub && (
            <p className="text-xs text-gray-400 mt-1 truncate">{kpi.sub}</p>
          )}
        </div>
      ))}
    </div>
  );
}
