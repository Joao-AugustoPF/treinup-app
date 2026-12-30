export const METRIC_UNITS = {
  weight: 'kg',
  body_fat_pct: '%',
  lean_mass_pct: '%',
  bmi: 'kg/m2',
  muscle_mass: 'kg',
  bone_mass: 'kg',
  body_water_pct: '%',
  bmr: 'kcal/dia',
  metabolic_age: 'anos',
  visceral_fat: 'nivel',
  waist_circ: 'cm',
  hip_circ: 'cm',
  wh_ratio: 'razao',
  chest_circ: 'cm',
  arm_circ: 'cm',
  thigh_circ: 'cm',
  calf_circ: 'cm',
  rest_hr: 'bpm',
  bp_systolic: 'mmHg',
  bp_diastolic: 'mmHg',
  vo2max: 'ml/kg/min',
  height: 'cm',
  body_temp: '°C',
};

export type MetricType = keyof typeof METRIC_UNITS;
export type MetricValues = Partial<Record<MetricType, number>>;
export type MetricGroup = { date: Date; metrics: MetricValues };
type Reading = {
  tipo: string;
  valor: number;
  unidade: string;
  registradoEm: string;
};

export function historyByDate(readings: Reading[], timeZone: string) {
  const format = new Intl.DateTimeFormat('sv-SE', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
  });
  const groups = new Map<string, MetricGroup>();
  const latest: MetricValues = {};
  const ordered = [...readings].sort(
    (a, b) => Date.parse(a.registradoEm) - Date.parse(b.registradoEm),
  );
  for (const record of ordered) {
    const type = record.tipo as MetricType;
    if (
      !Object.prototype.hasOwnProperty.call(METRIC_UNITS, type) ||
      METRIC_UNITS[type] !== record.unidade
    )
      continue;
    const day = format.format(new Date(record.registradoEm));
    const point = groups.get(day) ?? {
      date: new Date(day + 'T12:00:00'),
      metrics: {} as MetricValues,
    };
    point.metrics[type] = record.valor;
    latest[type] = record.valor;
    groups.set(day, point);
  }
  return { groups: [...groups.values()], latest };
}

export function percentChange(groups: MetricGroup[], type: MetricType) {
  const values = groups
    .map((item) => item.metrics[type])
    .filter((v): v is number => v !== undefined);
  const previous = values[values.length - 2];
  if (previous === undefined || previous === 0) return null;
  return (((values[values.length - 1] - previous) / previous) * 100).toFixed(1);
}
