import type { Api } from '../../api/types';

export type Answer = Api['RespostaTriagemApp'];
export type Side = NonNullable<Answer['lado']>;
export type Figure = NonNullable<Answer['figura']>;
export type Viewpoint = 'Frente' | 'Costas';
export type Position = 'left' | 'right' | 'common';

export const sides: Record<Side, string> = {
  esquerdo: 'Esquerdo',
  direito: 'Direito',
  ambos: 'Ambos',
  centro: 'Centro',
};

export function bodySide(position: Position, view: Viewpoint): Side {
  if (position === 'common') return 'centro';
  return (position === 'left') === (view === 'Costas') ? 'esquerdo' : 'direito';
}

export function highlighted(
  region: string,
  side: Side,
  selection?: { region: string; side: Side },
) {
  return (
    selection?.region === region &&
    (side === selection.side ||
      selection.side === 'ambos' ||
      selection.side === 'centro' ||
      side === 'centro')
  );
}
