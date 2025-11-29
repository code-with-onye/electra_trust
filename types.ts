export interface GridMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'optimal' | 'warning' | 'critical';
  history: number[];
}

export interface ClientCase {
  id: string;
  name: string;
  stat: string;
  description: string;
}
