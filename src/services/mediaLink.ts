// Os links temporários valem para um arquivo específico no servidor da academia.
export function mediaLink(path: string, fileId: number): string {
  const match = /^\/midia\/([1-9]\d*)\?t=[A-Za-z0-9_-]{43}$/.exec(path);
  if (!Number.isSafeInteger(fileId) || !match || match[1] !== String(fileId)) {
    throw new Error('Endereço de arquivo inválido.');
  }
  return path;
}
