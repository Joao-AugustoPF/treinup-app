type WriteDevice = (
  gym: string,
  token: string,
  active: boolean,
) => Promise<void>;
type Permission = () => Promise<{ expoToken: string } | null>;

export function deviceBindings(write: WriteDevice) {
  // O mesmo token só tem um destino. Uma troca de tela não pode inverter PUT e DELETE.
  let queue: Promise<void> = Promise.resolve();
  function enqueue(change: () => Promise<void>) {
    const next = queue.then(change, change);
    queue = next;
    return next;
  }

  function open(gym: string) {
    let token: string | null = null;
    let closed: Promise<void> | undefined;
    let requesting: Promise<void> | undefined;
    async function remove() {
      if (!token) return;
      await write(gym, token, false);
      token = null;
    }

    async function sync(permission: Permission) {
      const next = (await permission())?.expoToken ?? null;
      if (closed) return;
      await enqueue(async () => {
        if (closed || token === next) return;
        await remove();
        if (!next || closed) return;
        await write(gym, next, true);
        token = next;
      });
    }

    return {
      register(permission: Permission) {
        if (closed) return closed;
        requesting ??= sync(permission).finally(() => {
          requesting = undefined;
        });
        return requesting;
      },
      close() {
        closed ??= enqueue(remove);
        return closed;
      },
    };
  }
  return { open };
}
