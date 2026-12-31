import type { Api } from '../api/types';

type Subscription = Api['Assinatura'];

export function allowRecurring(plan: Subscription) {
  return plan.ativa && !plan.pausa && !plan.canceladaEm;
}

export function localDate(date: Date, timezone: string) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: timezone,
  }).formatToParts(date);
  return ['year', 'month', 'day']
    .map((key) => parts.find((p) => p.type === key)?.value)
    .join('-');
}

const displayDate = (value: string) => value.split('-').reverse().join('/');

// O vínculo dá acesso ao app mesmo quando o espaço não cobra pelo TreinOPP.
// A API decide a vigência e as permissões de cada operação.
export function membershipAccess(plans: Subscription[], today: string) {
  const ready = (status: string) => ({ status, canTrain: true, paused: false });
  const restricted = (status: string, paused = false) => ({
    status,
    canTrain: false,
    paused,
  });
  if (!plans.length) return ready('Vínculo ativo');
  if (plans.some((plan) => plan.ativa)) return ready('Matrícula ativa');
  const current = plans
    .filter((p) => p.inicio <= today)
    .sort((a, b) => b.inicio.localeCompare(a.inicio) || b.id - a.id);
  const pause = current.find((p) => p.pausa);
  if (pause?.pausa === 'congelar') {
    return restricted(
      'Matrícula congelada' +
        (pause.retorno ? ' · Retorno em ' + displayDate(pause.retorno) : ''),
      true,
    );
  }
  if (pause?.pausa === 'trancar') return restricted('Matrícula trancada', true);
  const next = plans
    .filter((p) => p.inicio > today && !p.canceladaEm)
    .sort((a, b) => a.inicio.localeCompare(b.inicio))[0];
  if (next)
    return restricted('Matrícula a partir de ' + displayDate(next.inicio));
  const last = current[0];
  if (last?.encerramento === 'transferir')
    return restricted('Matrícula transferida');
  if (last?.encerramento === 'trocar') return restricted('Plano substituído');
  if (last?.canceladaEm) return restricted('Matrícula cancelada');
  return restricted('Matrícula encerrada');
}
