import { Platform } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useColors } from '@/src/ui';
import {
  bodySide,
  highlighted,
  type Figure,
  type Position,
  type Side,
  type Viewpoint,
} from './regions';
import silhouettes from './silhuetas.json';

export type Mark = { region: string; side: Side };
type Part = { id: string } & Partial<Record<Position, string[]>>;

export function FigureView({
  figure,
  view,
  mark,
  onSelect,
  small,
  viewBox,
}: {
  figure: Figure;
  view: Viewpoint;
  mark?: Mark;
  onSelect?: (mark: Mark) => void;
  small?: boolean;
  viewBox?: string;
}) {
  const c = useColors();
  const model = silhouettes[`${figure}${view}`];
  const parts: Part[] = model.regioes;
  return (
    <Svg
      height={small ? 192 : '100%'}
      width={small ? 96 : '100%'}
      viewBox={viewBox ?? model.viewBox}
      accessibilityLabel={view}
    >
      {parts.map((part) => {
        const region = part.id === 'hair' ? 'head' : part.id;
        return (['common', 'left', 'right'] as const).map((position) => {
          const side = bodySide(position, view);
          const select = onSelect
            ? () => onSelect({ region, side })
            : undefined;
          // O navegador pode suprimir o click logo depois de mover a figura.
          const selection =
            Platform.OS === 'web'
              ? {
                  onPointerUp: (event: React.PointerEvent) => {
                    if (event.button === 0) select?.();
                  },
                }
              : { onPress: select };
          return part[position]?.map((path, i) => (
            <Path
              key={part.id + position + i}
              d={path}
              stroke={c.surface}
              strokeWidth={3.5}
              strokeLinejoin="round"
              fill={highlighted(region, side, mark) ? c.primary : '#91A8C3'}
              {...selection}
            />
          ));
        });
      })}
    </Svg>
  );
}
