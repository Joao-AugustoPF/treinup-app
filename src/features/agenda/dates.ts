export function dayKey(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

// Datas civis avançam em UTC para evitar depender do fuso do aparelho.
export function upcomingDates(timeZone: string, now = new Date()) {
  const start = dayKey(now, timeZone);
  return Array.from({ length: 30 }, (_, index) => {
    const date = new Date(start + 'T12:00:00Z');
    date.setUTCDate(date.getUTCDate() + index);
    return date.toISOString().slice(0, 10);
  });
}

export const hour = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(new Date(iso));
