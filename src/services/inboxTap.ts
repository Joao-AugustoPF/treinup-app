import type { NotificationResponse } from 'expo-notifications';

type Notifications = Pick<
  typeof import('expo-notifications'),
  | 'DEFAULT_ACTION_IDENTIFIER'
  | 'getLastNotificationResponse'
  | 'clearLastNotificationResponse'
  | 'addNotificationResponseReceivedListener'
>;

// O toque só abre a caixa do vínculo atual. Nenhuma rota ou conta vem do push.
export function listenForInbox(source: Notifications, open: () => void) {
  let lastRequest: string | undefined;
  function handle(response: NotificationResponse | null) {
    if (
      !response ||
      response.actionIdentifier !== source.DEFAULT_ACTION_IDENTIFIER
    )
      return;
    const request = response.notification.request;
    const id = request.content.data?.id;
    if (
      !request.identifier ||
      lastRequest === request.identifier ||
      typeof id !== 'number' ||
      !Number.isSafeInteger(id) ||
      id < 1
    )
      return;

    lastRequest = request.identifier;
    open();
    source.clearLastNotificationResponse();
  }

  const subscription = source.addNotificationResponseReceivedListener(handle);
  handle(source.getLastNotificationResponse());
  return () => subscription.remove();
}
