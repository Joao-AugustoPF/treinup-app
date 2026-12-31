export type ClassAction = 'cancel' | 'leave' | 'enter' | 'book';
export type AgendaSection = 'aulas' | 'avaliacoes';

export function visibleSection(
  wanted: AgendaSection,
  showClasses: boolean,
  showEvaluation: boolean,
): AgendaSection | undefined {
  if (wanted === 'aulas' && showClasses) return 'aulas';
  if (showEvaluation) return 'avaliacoes';
  return showClasses ? 'aulas' : undefined;
}

export function classAction(
  reserved: boolean,
  waiting: boolean,
  full: boolean,
): ClassAction {
  if (reserved) return 'cancel';
  if (waiting) return 'leave';
  return full ? 'enter' : 'book';
}

export function mayAct(
  action: ClassAction,
  canTrain: boolean,
  status: string,
  attended: boolean,
) {
  return (
    !attended &&
    ['scheduled', 'confirmed'].includes(status) &&
    (action === 'cancel' || action === 'leave' || canTrain)
  );
}
