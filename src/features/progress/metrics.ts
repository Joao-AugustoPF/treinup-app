import type { MetricGroup, MetricType } from '../../services/measurements';

export const METRIC_LABELS: Record<MetricType, string> = {
  weight: 'Peso',
  body_fat_pct: 'Gordura corporal',
  lean_mass_pct: 'Massa magra',
  bmi: 'IMC',
  muscle_mass: 'Massa muscular',
  bone_mass: 'Massa óssea',
  body_water_pct: 'Água corporal',
  bmr: 'Taxa metabólica basal',
  metabolic_age: 'Idade metabólica',
  visceral_fat: 'Gordura visceral',
  waist_circ: 'Cintura',
  hip_circ: 'Quadril',
  wh_ratio: 'Relação cintura-quadril',
  chest_circ: 'Peito',
  arm_circ: 'Braço',
  thigh_circ: 'Coxa',
  calf_circ: 'Panturrilha',
  rest_hr: 'Frequência cardíaca em repouso',
  bp_systolic: 'Pressão sistólica',
  bp_diastolic: 'Pressão diastólica',
  vo2max: 'VO₂ máximo',
  height: 'Altura',
  body_temp: 'Temperatura corporal',
};

export function metricPoints(
  groups: MetricGroup[],
  type: MetricType,
  days: number | null,
  now: Date,
) {
  const cutoff = new Date(now);
  if (days !== null) {
    cutoff.setHours(0, 0, 0, 0);
    cutoff.setDate(cutoff.getDate() - days + 1);
  }
  return groups.flatMap(({ date, metrics }) => {
    const value = metrics[type];
    return value === undefined || (days !== null && date < cutoff)
      ? []
      : [{ date, value }];
  });
}

export function plotPoints(values: number[], width: number, height: number) {
  if (!values.length) return [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  return values.map((value, i) => ({
    x: values.length === 1 ? width / 2 : (i * width) / (values.length - 1),
    y:
      max === min
        ? height / 2
        : height - ((value - min) / (max - min)) * height,
  }));
}

export function parseMeasurement(input: string, unit: string) {
  const normalized = input.trim().replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0 || (unit === '%' && value > 100))
    return null;
  return value;
}
