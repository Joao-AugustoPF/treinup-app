import { useRef, useState, type ReactNode } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { AppText, Button, font, Icon, useColors } from '@/src/ui';
import { ApiError } from '../api/client';
import { logSet, type WorkoutExercise } from '../services/workouts';
import { boundedStep } from '../features/workouts/session';

export function MoveKitCredit() {
  const colors = useColors();
  return (
    <AppText size={12} color={colors.sub}>
      Dados de exercícios adaptados de{' '}
      <AppText
        accessibilityRole="link"
        color={colors.primary}
        onPress={() => void Linking.openURL('https://movekit.com')}
      >
        MoveKit
      </AppText>
      {' · '}
      <AppText
        accessibilityRole="link"
        color={colors.primary}
        onPress={() =>
          void Linking.openURL('https://creativecommons.org/licenses/by/4.0/')
        }
      >
        CC BY 4.0
      </AppText>
    </AppText>
  );
}

function Stepper({
  label,
  value,
  unit,
  onChange,
  delta,
  max,
}: {
  label: string;
  value: string;
  unit?: string;
  onChange: (value: string) => void;
  delta: number;
  max: number;
}) {
  const colors = useColors();
  const numeric = Number(value.replace(',', '.')) || 0;
  function step(direction: number) {
    onChange(
      String(boundedStep(numeric, direction * delta, max)).replace('.', ','),
    );
  }
  return (
    <View style={{ flex: 1, gap: 6 }}>
      <AppText size={13} color={colors.sub} weight="medium">
        {label}
        {unit ? ' (' + unit + ')' : ''}
      </AppText>
      <View style={[styles.stepper, { backgroundColor: colors.muted }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Diminuir ' + label}
          onPress={() => step(-1)}
          style={styles.step}
        >
          <AppText size={23} color={colors.primary}>
            −
          </AppText>
        </Pressable>
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChange}
          keyboardType={unit ? 'decimal-pad' : 'number-pad'}
          maxLength={8}
          style={{
            flex: 1,
            minWidth: 32,
            textAlign: 'center',
            paddingHorizontal: 0,
            color: colors.text,
            fontFamily: font.bold,
            fontSize: 18,
          }}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Aumentar ' + label}
          onPress={() => step(1)}
          style={styles.step}
        >
          <AppText size={23} color={colors.primary}>
            +
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

export function SetEntry({
  gym,
  item,
  onChange,
  onConflict,
  disabled,
  children,
  footer,
  onPendingChange,
}: {
  gym: string;
  item: WorkoutExercise;
  onChange: () => Promise<void>;
  onConflict: () => Promise<void>;
  disabled: boolean;
  children: ReactNode;
  footer?: ReactNode;
  onPendingChange: (pending: boolean) => void;
}) {
  const colors = useColors();
  const [count, setCount] = useState(String(item.reps));
  const [kg, setKg] = useState(String(item.grams / 1000).replace('.', ','));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [recorded, setRecorded] = useState(false);
  const submitting = useRef(false);
  async function save() {
    if (submitting.current || disabled || recorded) return;
    submitting.current = true;
    setPending(true);
    onPendingChange(true);
    setError('');
    try {
      if (!/^\d+$/.test(count) || !/^\d+([,.]\d{1,3})?$/.test(kg))
        throw new Error('Informe as repetições e a carga em kg.');
      await logSet(gym, item, Number(count), Number(kg.replace(',', '.')));
      setRecorded(true);
      await onChange();
    } catch (e) {
      if (e instanceof ApiError && e.status === 409) {
        setRecorded(true);
        try {
          await onConflict();
        } catch {
          setError('Atualize o treino para conferir a série.');
        }
      } else {
        setError(
          e instanceof Error ? e.message : 'Não foi possível salvar a série.',
        );
      }
    } finally {
      submitting.current = false;
      setPending(false);
      onPendingChange(false);
    }
  }
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 14, paddingBottom: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        {children}
        <View style={{ gap: 12 }}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <AppText size={21} weight="bold">
                {item.next
                  ? 'Série ' + item.next + ' de ' + item.sets
                  : 'Séries concluídas'}
              </AppText>
            </View>
            {item.sets <= 4 &&
              Array.from({ length: item.sets }, (_, i) => {
                const complete = item.done.some((r) => r.serie === i + 1);
                return (
                  <View
                    key={i}
                    style={[
                      styles.dot,
                      {
                        backgroundColor: complete
                          ? colors.success
                          : item.next === i + 1
                            ? colors.soft
                            : colors.muted,
                        borderColor:
                          item.next === i + 1 ? colors.primary : colors.line,
                      },
                    ]}
                  >
                    {complete ? (
                      <Icon name="eva:checkmark-fill" color="#fff" size={16} />
                    ) : (
                      <AppText size={12} color={colors.sub}>
                        {i + 1}
                      </AppText>
                    )}
                  </View>
                );
              })}
          </View>
          {item.next !== undefined && !disabled && (
            <>
              <AppText size={14} color={colors.sub}>
                Meta de {item.reps} repetições com{' '}
                {(item.grams / 1000).toLocaleString('pt-BR')} kg
              </AppText>
              <View style={[styles.row, { flexWrap: 'wrap' }]}>
                <Stepper
                  label="Repetições"
                  value={count}
                  onChange={setCount}
                  delta={1}
                  max={1000}
                />
                <Stepper
                  label="Carga"
                  value={kg}
                  onChange={setKg}
                  delta={1}
                  max={2000}
                  unit="kg"
                />
              </View>
            </>
          )}
          {!!error && (
            <AppText accessibilityRole="alert" color={colors.danger}>
              {error}
            </AppText>
          )}
          {item.done.map((r) => (
            <View key={r.serie} style={styles.row}>
              <Icon
                name="solar:check-circle-bold-duotone"
                size={18}
                color={colors.success}
              />
              <AppText size={14} color={colors.sub}>
                Série {r.serie} · {r.repeticoes} repetições ·{' '}
                {(r.pesoGramas / 1000).toLocaleString('pt-BR')} kg
              </AppText>
            </View>
          ))}
          {recorded && !!error && (
            <Button
              title="Atualizar treino"
              variant="secondary"
              onPress={() =>
                void onConflict().catch(() =>
                  setError('Não foi possível atualizar.'),
                )
              }
            />
          )}
        </View>
      </ScrollView>
      <View style={[styles.footer, { borderTopColor: colors.line }]}>
        {item.next !== undefined && !disabled && (
          <Button
            title="Registrar série"
            icon="solar:check-circle-bold-duotone"
            onPress={() => void save()}
            disabled={pending || recorded}
            loading={pending}
          />
        )}
        {footer}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepper: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
  },
  step: {
    minWidth: 36,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: { borderTopWidth: 1, paddingTop: 12, gap: 6 },
});
