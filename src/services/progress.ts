import { academyPath, pages, request } from '../api/client';
import type { Api } from '../api/types';
import { historyByDate, METRIC_UNITS, type MetricType } from './measurements';

const route = (academy: string, student: number) =>
  academyPath(academy, `/alunos/${student}/metricas`);

export async function measurements(
  academy: string,
  student: number,
  timeZone: string,
  signal?: AbortSignal,
) {
  const records = await pages<Api['Metrica']>(route(academy, student), signal);
  return historyByDate(records, timeZone);
}

export async function recordMeasurement(
  academy: string,
  student: number,
  type: MetricType,
  value: number,
) {
  const unidade = METRIC_UNITS[type];
  if (!Number.isFinite(value) || value <= 0 || (unidade === '%' && value > 100))
    throw new Error('Valor inválido.');
  await request(route(academy, student), {
    method: 'POST',
    body: {
      tipo: type,
      valor: value,
      unidade,
      registradoEm: new Date().toISOString(),
    },
  });
}
