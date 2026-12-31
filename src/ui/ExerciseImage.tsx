import { Image, View } from 'react-native';
import { useColors } from '@/hooks/useColors';

// A mesma prancha de movimentos do painel. Só mostrar a execução se corresponder ao exercício.
const positions = new Map([
  ['agachamento goblet com halter', 0],
  ['agachamento goblet', 0],
  ['rosca de bíceps com halteres', 1],
  ['elevação lateral com halteres', 2],
  ['remada unilateral com halter', 3],
  ['avanço alternado com halteres', 4],
  ['desenvolvimento com halteres', 5],
]);

const moveIds = ['106', '94', '114', '130', '88', '545'];
export function ExerciseImage({
  name,
  size,
  moveId,
}: {
  name: string;
  size: number;
  moveId?: string;
}) {
  const c = useColors();
  const index = moveId
    ? moveIds.indexOf(moveId)
    : positions.get(name.toLocaleLowerCase('pt-BR').trim());
  if (index === undefined || index < 0) return null;
  return (
    <View
      style={{
        height: size + 6,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: 16,
        backgroundColor: c.muted,
      }}
    >
      <View style={{ width: size, height: size, overflow: 'hidden' }}>
        <Image
          source={require('@/assets/images/movements.png')}
          accessible
          accessibilityLabel={name}
          resizeMode="stretch"
          style={{
            width: size * 3,
            height: size * 2,
            position: 'absolute',
            left: -(index % 3) * size,
            top: -Math.floor(index / 3) * size,
          }}
        />
      </View>
    </View>
  );
}
