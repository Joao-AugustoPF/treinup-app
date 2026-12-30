import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';
import { ApiError } from '../api/client';
import { useTheme } from '../context/ThemeContext';
import { logSet, type WorkoutExercise } from '../services/workouts';

export function MoveKitCredit() {
  const {
    paperTheme: { colors },
  } = useTheme();
  return (
    <Text
      style={{
        color: colors.onSurfaceVariant,
        fontSize: 12,
        lineHeight: 18,
        marginVertical: 10,
        marginHorizontal: 16,
      }}
    >
      Dados de exercícios adaptados de{' '}
      <Text
        accessibilityRole="link"
        style={{ color: colors.primary }}
        onPress={() => Linking.openURL('https://movekit.com')}
      >
        MoveKit
      </Text>
      {' · '}
      <Text
        accessibilityRole="link"
        style={{ color: colors.primary }}
        onPress={() =>
          Linking.openURL('https://creativecommons.org/licenses/by/4.0/')
        }
      >
        CC BY 4.0
      </Text>
    </Text>
  );
}

export function SetEntry({
  gym,
  item,
  onChange,
}: {
  gym: string;
  item: WorkoutExercise;
  onChange: () => Promise<void>;
}) {
  const {
    paperTheme: { colors },
  } = useTheme();
  const [count, setCount] = useState(String(item.reps));
  const [kg, setKg] = useState(String(item.grams / 1000).replace('.', ','));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function save() {
    if (pending) return;
    setPending(true);
    setError('');
    try {
      if (!/^\d+$/.test(count) || !/^\d+([,.]\d{1,3})?$/.test(kg))
        throw new Error('Informe as repetições e a carga em kg.');
      await logSet(gym, item, Number(count), Number(kg.replace(',', '.')));
      await onChange();
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        await onChange();
        return;
      }
      setError(
        e instanceof Error ? e.message : 'Não foi possível salvar a série.',
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <View style={{ gap: 10, marginVertical: 16 }}>
      <Text style={{ color: colors.onSurface, fontWeight: '600' }}>
        {item.next ? 'Registrar série ' + item.next : 'Séries concluídas'}
      </Text>
      {item.done.map((r) => (
        <Text key={r.serie} style={{ color: colors.onSurfaceVariant }}>
          Série {r.serie} · {r.repeticoes} repetições ·{' '}
          {(r.pesoGramas / 1000).toLocaleString('pt-BR')} kg
        </Text>
      ))}
      {item.next !== undefined && (
        <>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TextInput
              label="Repetições"
              keyboardType="number-pad"
              maxLength={4}
              style={{ flex: 1 }}
              value={count}
              onChangeText={setCount}
            />
            <TextInput
              label="Carga (kg)"
              keyboardType="decimal-pad"
              maxLength={8}
              style={{ flex: 1 }}
              value={kg}
              onChangeText={setKg}
            />
          </View>
          <Button
            mode="contained"
            disabled={pending}
            loading={pending}
            onPress={save}
          >
            Salvar série
          </Button>
        </>
      )}
      {!!error && (
        <Text accessibilityRole="alert" style={{ color: colors.error }}>
          {error}
        </Text>
      )}
      {item.movekit && <MoveKitCredit />}
    </View>
  );
}
