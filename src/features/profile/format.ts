export function digits(value: string) {
  return value.replace(/\D/g, '');
}
export function phone(value: string) {
  const n = digits(value).slice(0, 11);
  if (n.length <= 2) return n;
  const rest = n.slice(2);
  const split = rest.length > 8 ? 5 : 4;
  return (
    '(' +
    n.slice(0, 2) +
    ') ' +
    rest.slice(0, split) +
    (rest.length > split ? '-' + rest.slice(split) : '')
  );
}
export function cep(value: string) {
  const n = digits(value).slice(0, 8);
  return n.slice(0, 5) + (n.length > 5 ? '-' + n.slice(5) : '');
}
export function birth(value: string) {
  const n = digits(value).slice(0, 8);
  return (
    n.slice(0, 2) +
    (n.length > 2 ? '/' + n.slice(2, 4) : '') +
    (n.length > 4 ? '/' + n.slice(4) : '')
  );
}
export function isoBirth(value: string): string | undefined {
  if (!value) return undefined;
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!m) return undefined;
  const date = new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
  if (
    date.getUTCFullYear() !== Number(m[3]) ||
    date.getUTCMonth() !== Number(m[2]) - 1 ||
    date.getUTCDate() !== Number(m[1]) ||
    date.getTime() > Date.now()
  )
    return undefined;
  return m[3] + '-' + m[2] + '-' + m[1];
}
export async function lookupCep(value: string, signal?: AbortSignal) {
  const n = digits(value);
  if (n.length !== 8) throw new Error('Informe um CEP com 8 dígitos.');
  const response = await fetch('https://viacep.com.br/ws/' + n + '/json/', {
    signal,
  });
  if (!response.ok) throw new Error('Não foi possível consultar o CEP.');
  const data: {
    erro?: boolean;
    logradouro?: string;
    bairro?: string;
    localidade?: string;
    uf?: string;
  } = await response.json();
  if (data.erro || !data.localidade || !data.uf)
    throw new Error('CEP não encontrado.');
  return {
    street: data.logradouro ?? '',
    district: data.bairro ?? '',
    city: data.localidade,
    state: data.uf,
  };
}
