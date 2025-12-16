export interface MetricData {
  label: string;
  value: number;
  unit: string;
  change: number;
  description: string;
}

export interface ConceptData {
  title: string;
  subtitle: string;
  description: string;
  synergy: string;
  iconType: 'lab' | 'gym' | 'sensory';
}

export interface ChartDataPoint {
  name: string;
  value: number;
  baseline: number;
}