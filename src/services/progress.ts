import { academyPath, pages } from '../api/client';
import type { Api } from '../api/types';
import { historyByDate } from './measurements';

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
