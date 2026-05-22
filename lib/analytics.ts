import { ColumnSchema, ColumnType, KPICard, ChartConfig } from '@/types';

export function toNum(v: unknown): number {
  if (v === null || v === undefined || v === '') return NaN;
  const cleaned = String(v).replace(/[$,€£%\s]/g, '');
  const n = parseFloat(cleaned);
  return isNaN(n) ? NaN : n;
}

export function inferType(col: string, vals: string[]): ColumnType {
  const sample = vals.filter((v) => v !== '' && v != null).slice(0, 200);
  if (!sample.length) return 'text';

  // Date patterns
  const dateRe =
    /^\d{4}-\d{2}-\d{2}|^\d{1,2}\/\d{1,2}\/\d{2,4}|^\d{1,2}-\d{1,2}-\d{2,4}|^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i;

  // Numeric: strip currency/percent symbols and check
  const numericCount = sample.filter((v) => {
    const cleaned = String(v).replace(/[$,€£%\s]/g, '');
    return cleaned !== '' && !isNaN(parseFloat(cleaned)) && isFinite(Number(cleaned));
  }).length;

  const numericRatio = numericCount / sample.length;

  // Strong numeric signal
  if (numericRatio >= 0.9) {
    // But check if it looks like an ID column
    const idRe = /\bid\b|_id$|uuid|^id$/i;
    if (idRe.test(col)) return 'id';
    return 'numeric';
  }

  // Date check
  const dateCount = sample.filter((v) => dateRe.test(String(v))).length;
  if (dateCount / sample.length >= 0.8) return 'date';

  // Categorical: low unique ratio OR small unique count
  const uniq = new Set(sample.map((v) => String(v).toLowerCase())).size;
  if (uniq <= 20 || uniq / sample.length <= 0.4) return 'categorical';

  // Mixed numeric (50-89%) — still treat as categorical if low unique
  if (numericRatio >= 0.5 && uniq > 20) return 'numeric';

  return 'text';
}

export function analyzeSchema(
  data: Record<string, string>[],
  headers: string[]
): ColumnSchema[] {
  return headers.map((col) => {
    const vals = data.map((r) => String(r[col] ?? ''));
    const type = inferType(col, vals);
    const nonNull = vals.filter((v) => v !== '' && v != null).length;

    let extra: Partial<ColumnSchema> = {};

    if (type === 'numeric') {
      const nums = vals.map(toNum).filter((n) => !isNaN(n));
      if (nums.length > 0) {
        const sum = nums.reduce((a, b) => a + b, 0);
        extra = {
          min: Math.min(...nums),
          max: Math.max(...nums),
          avg: sum / nums.length,
          sum,
        };
      }
    } else if (type === 'categorical' || type === 'date') {
      const freq: Record<string, number> = {};
      vals.forEach((v) => {
        if (v !== '') freq[v] = (freq[v] || 0) + 1;
      });
      const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
      extra = {
        topVal: sorted[0]?.[0],
        topCount: sorted[0]?.[1],
        uniqueCount: Object.keys(freq).length,
        freq,
      };
    } else {
      const uniq = new Set(vals.filter(Boolean)).size;
      extra = { uniqueCount: uniq };
    }

    return { col, type, nonNull, missing: vals.length - nonNull, ...extra };
  });
}

export function buildKPIs(
  data: Record<string, string>[],
  schema: ColumnSchema[]
): KPICard[] {
  const nums = schema.filter((s) => s.type === 'numeric');
  const cats = schema.filter((s) => s.type === 'categorical');
  const totalCells = data.length * schema.length;
  const totalMissing = schema.reduce((a, s) => a + s.missing, 0);

  const cards: KPICard[] = [
    { label: 'Total Rows', value: data.length.toLocaleString() },
    {
      label: 'Columns',
      value: schema.length.toString(),
      sub: `${nums.length} numeric · ${cats.length} categorical`,
    },
    {
      label: 'Completeness',
      value: `${(((totalCells - totalMissing) / totalCells) * 100).toFixed(1)}%`,
      sub: `${totalMissing} missing cells`,
    },
  ];

  nums.slice(0, 3).forEach((s) => {
    const sum = s.sum || 0;
    const val =
      sum > 1_000_000
        ? `${(sum / 1_000_000).toFixed(1)}M`
        : sum > 1_000
          ? `${(sum / 1_000).toFixed(1)}K`
          : sum.toFixed(0);
    cards.push({
      label: `Total ${s.col}`,
      value: val,
      sub: `avg ${(s.avg || 0).toFixed(1)}`,
    });
  });

  if (cats[0]) {
    cards.push({
      label: `Top ${cats[0].col}`,
      value: cats[0].topVal || '—',
      sub: `${cats[0].topCount} occurrences`,
    });
  }

  return cards;
}

export function buildChartConfigs(
  data: Record<string, string>[],
  schema: ColumnSchema[]
): ChartConfig[] {
  const nums = schema.filter((s) => s.type === 'numeric');
  const cats = schema.filter((s) => s.type === 'categorical');
  const dates = schema.filter((s) => s.type === 'date');

  // Also treat low-cardinality text columns as categorical for charting
  const allCats = [
    ...cats,
    ...schema.filter(
      (s) =>
        s.type === 'text' &&
        (s.uniqueCount || 0) <= 30 &&
        !cats.find((c) => c.col === s.col)
    ),
  ];

  const configs: ChartConfig[] = [];

  // ── Chart 1: Bar — first categorical by frequency ──
  const cat0 = allCats[0];
  if (cat0 && cat0.freq && Object.keys(cat0.freq).length > 0) {
    const chartData = Object.entries(cat0.freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name, value]) => ({ name, value }));

    if (chartData.length > 0) {
      configs.push({
        id: 'cat-bar',
        title: `${cat0.col} distribution`,
        type: 'bar',
        xKey: 'name',
        yKey: 'value',
        data: chartData,
      });
    }
  }

  // ── Chart 2: Pie / Donut — second categorical ──
  const cat1 = allCats[1];
  if (cat1 && cat1.freq && Object.keys(cat1.freq).length > 0) {
    const chartData = Object.entries(cat1.freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, value]) => ({ name, value }));

    if (chartData.length > 0) {
      configs.push({
        id: 'cat-pie',
        title: `${cat1.col} share`,
        type: 'pie',
        xKey: 'name',
        yKey: 'value',
        data: chartData,
      });
    }
  }

  // ── Chart 3: Area/Line — categorical x numeric aggregation ──
  if (cat0 && nums[0]) {
    // Aggregate numeric by the first categorical column
    const agg: Record<string, number> = {};
    const counts: Record<string, number> = {};

    data.forEach((r) => {
      const key = String(r[cat0.col] ?? '');
      const val = toNum(r[nums[0].col]);
      if (key !== '' && !isNaN(val)) {
        agg[key] = (agg[key] || 0) + val;
        counts[key] = (counts[key] || 0) + 1;
      }
    });

    const chartData = Object.entries(agg)
      .sort((a, b) => {
        // Try natural sort for months/dates
        const months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
        const ai = months.indexOf(a[0].toLowerCase().slice(0, 3));
        const bi = months.indexOf(b[0].toLowerCase().slice(0, 3));
        if (ai !== -1 && bi !== -1) return ai - bi;
        return a[0].localeCompare(b[0]);
      })
      .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }));

    if (chartData.length > 1) {
      configs.push({
        id: 'cat-num-area',
        title: `${nums[0].col} by ${cat0.col}`,
        type: 'area',
        xKey: 'name',
        yKey: 'value',
        data: chartData,
      });
    }
  } else if (nums[0] && nums[1]) {
    // Scatter: num vs num
    const chartData = data
      .slice(0, 300)
      .map((r) => ({ x: toNum(r[nums[0].col]), y: toNum(r[nums[1].col]) }))
      .filter((p) => !isNaN(p.x) && !isNaN(p.y));

    if (chartData.length > 0) {
      configs.push({
        id: 'num-scatter',
        title: `${nums[0].col} vs ${nums[1].col}`,
        type: 'scatter',
        xKey: 'x',
        yKey: 'y',
        data: chartData,
      });
    }
  }

  // ── Chart 4: Bar — second numeric by first categorical ──
  if (nums[1] && cat0) {
    const agg: Record<string, number> = {};
    data.forEach((r) => {
      const key = String(r[cat0.col] ?? '');
      const val = toNum(r[nums[1].col]);
      if (key !== '' && !isNaN(val)) {
        agg[key] = (agg[key] || 0) + val;
      }
    });

    const chartData = Object.entries(agg)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }));

    if (chartData.length > 0) {
      configs.push({
        id: 'num2-bar',
        title: `${nums[1].col} by ${cat0.col}`,
        type: 'bar',
        xKey: 'name',
        yKey: 'value',
        data: chartData,
      });
    }
  } else if (nums[0]) {
    // Histogram fallback
    const vals = data.map((r) => toNum(r[nums[0].col])).filter((v) => !isNaN(v));
    if (vals.length > 1) {
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      const bins = Math.min(10, Math.ceil(Math.sqrt(vals.length)));
      const step = (max - min) / bins || 1;
      const buckets = Array(bins).fill(0) as number[];
      vals.forEach((v) => {
        const i = Math.min(Math.floor((v - min) / step), bins - 1);
        buckets[i]++;
      });

      configs.push({
        id: 'num-hist',
        title: `${nums[0].col} histogram`,
        type: 'bar',
        xKey: 'name',
        yKey: 'value',
        data: buckets.map((value, i) => ({
          name: (min + i * step).toFixed(0),
          value,
        })),
      });
    }
  }

  return configs;
}

export function buildDataSummary(
  data: Record<string, string>[],
  schema: ColumnSchema[],
  headers: string[]
): string {
  const nums = schema.filter((s) => s.type === 'numeric');
  const cats = schema.filter((s) => s.type === 'categorical');

  let summary = `Dataset: ${data.length} rows, ${headers.length} columns.\n`;
  summary += `Columns: ${headers.join(', ')}.\n\n`;

  if (nums.length) {
    summary += `Numeric columns:\n`;
    nums.forEach((s) => {
      summary += `  ${s.col}: min=${s.min?.toFixed(2)}, max=${s.max?.toFixed(2)}, avg=${s.avg?.toFixed(2)}, sum=${s.sum?.toFixed(2)}\n`;
    });
  }

  if (cats.length) {
    summary += `\nCategorical columns:\n`;
    cats.forEach((s) => {
      const topEntries = Object.entries(s.freq || {})
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([k, v]) => `${k}(${v})`)
        .join(', ');
      summary += `  ${s.col}: ${s.uniqueCount} unique values. Top: ${topEntries}\n`;
    });
  }

  summary += `\nSample rows (first 10):\n`;
  data.slice(0, 10).forEach((r, i) => {
    summary += `  Row ${i + 1}: ${headers.map((h) => `${h}=${r[h]}`).join(', ')}\n`;
  });

  return summary;
}
