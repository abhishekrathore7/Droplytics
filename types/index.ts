export type ColumnType = 'numeric' | 'categorical' | 'date' | 'text' | 'id';

export interface ColumnSchema {
  col: string;
  type: ColumnType;
  nonNull: number;
  missing: number;
  min?: number;
  max?: number;
  avg?: number;
  sum?: number;
  uniqueCount?: number;
  topVal?: string;
  topCount?: number;
  freq?: Record<string, number>;
}

export interface DatasetMeta {
  id?: string;
  name: string;
  rowCount: number;
  columnCount: number;
  schema: ColumnSchema[];
  sampleData: Record<string, string>[];
  fullData?: Record<string, string>[];
  headers: string[];
}

export interface InsightItem {
  type: 'trend' | 'warning' | 'info' | 'alert';
  text: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  id?: string;
}

export interface KPICard {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}

export interface ChartConfig {
  id: string;
  title: string;
  type: 'bar' | 'line' | 'pie' | 'scatter' | 'area';
  xKey: string;
  yKey: string;
  data: Record<string, unknown>[];
}
