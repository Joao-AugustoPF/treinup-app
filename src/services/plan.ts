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

// A API decide a permissão no fuso da unidade. O histórico só detalha o motivo.
export function membershipAccess(
  plans: Subscription[],
  today: string,
  access: Api['PaginaAssinatura']['acesso'],
) {
  const ready = (status: string) => ({ status, canTrain: true, paused: false });
  const restricted = (status: string, paused = false) => ({
    status,
    canTrain: false,
    paused,
  });
  switch (access) {
    case 'liberado':
      return ready(
        plans.some((plan) => plan.ativa) ? 'Matrícula ativa' : 'Vínculo ativo',
      );
    case 'inativo':
      return restricted('Cadastro inativo');
    case 'em_atraso':
      return restricted('Mensalidade em atraso');
    case 'sem_mensalidade':
      return restricted('Mensalidade ainda não emitida');
    case 'suspenso':
    case 'sem_matricula':
      break;
    default:
      return restricted('Acesso não confirmado');
  }
  if (!plans.length) return restricted('Sem matrícula ativa');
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
  if (access === 'suspenso') return restricted('Matrícula suspensa', true);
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
