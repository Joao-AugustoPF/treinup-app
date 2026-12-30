function mercadoPago(value: string) {
  const link = new URL(value);
  if (
    link.protocol !== 'https:' ||
    link.username ||
    link.password ||
    link.port ||
    ![
      'www.mercadopago.com.br',
      'sandbox.mercadopago.com.br',
      'www.mercadopago.com',
      'sandbox.mercadopago.com',
    ].includes(link.hostname) ||
    link.hash
  )
    throw new Error('Origem de pagamento inválida.');
  return link;
}

export function paymentLink(value: string) {
  const link = mercadoPago(value);
  if (
    !/^\/(?:mlb\/)?checkout\//.test(link.pathname) ||
    link.searchParams.getAll('pref_id').length !== 1 ||
    !/^[\w-]{1,200}$/.test(link.searchParams.get('pref_id') ?? '')
  ) {
    throw new Error('Link de pagamento inválido.');
  }
  return link.href;
}

export function authorizationLink(value: string) {
  const url = mercadoPago(value);
  if (
    url.pathname !== '/subscriptions/checkout' ||
    url.searchParams.getAll('preapproval_id').length !== 1 ||
    !/^[A-Za-z0-9_-]{1,200}$/.test(
      url.searchParams.get('preapproval_id') ?? '',
    ) ||
    url.search !== '?preapproval_id=' + url.searchParams.get('preapproval_id')
  ) {
    throw new Error('Link de autorização inválido.');
  }
  return url.href;
}
