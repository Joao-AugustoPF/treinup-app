import { useCallback, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Svg, { Circle, Line, Polyline } from 'react-native-svg';
import { useStudent } from '@/src/context/StudentContext';
import {
  AppText,
  Button,
  Card,
  Field,
  Header,
  Icon,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { measurements, recordMeasurement } from '@/src/services/progress';
import {
  METRIC_UNITS,
  type MetricGroup,
  type MetricType,
  type MetricValues,
} from '@/src/services/measurements';
import {
  METRIC_LABELS,
  metricPoints,
  parseMeasurement,
  plotPoints,
} from './metrics';

const types = Object.keys(METRIC_UNITS) as MetricType[];
const number = (value: number) =>
  value.toLocaleString('pt-BR', { maximumFractionDigits: 3 });
const dateLabel = (date: Date) =>
  date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });

function Chart({ points }: { points: { date: Date; value: number }[] }) {
  const colors = useColors();
  const [width, setWidth] = useState(0);
  const height = 126;
  const plot = plotPoints(
    points.map((p) => p.value),
    Math.max(0, width - 12),
    height - 12,
  );
  const values = points.map((p) => p.value);
  if (points.length === 1) {
    return (
      <AppText color={colors.sub}>
        Registre uma medida em outro dia para comparar.
      </AppText>
    );
  }
  return (
    <View style={{ gap: 8 }}>
      {points.length ? (
        <>
          <View
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
            style={{ height }}
          >
            {width > 0 && (
              <Svg width={width} height={height}>
                {[0, 1, 2, 3].map((i) => (
                  <Line
                    key={i}
                    x1={0}
                    x2={width}
                    y1={6 + (i * (height - 12)) / 3}
                    y2={6 + (i * (height - 12)) / 3}
                    stroke={colors.line}
                    strokeWidth={1}
                  />
                ))}
                <Polyline
                  points={plot.map((p) => p.x + 6 + ',' + (p.y + 6)).join(' ')}
                  stroke={colors.primary}
                  strokeWidth={2.5}
                  fill="none"
                />
                {plot.map((p, i) => (
                  <Circle
                    key={i}
                    cx={p.x + 6}
                    cy={p.y + 6}
                    r={3.5}
                    fill={colors.primary}
                  />
                ))}
              </Svg>
            )}
          </View>
          <View style={styles.row}>
            <AppText size={12} color={colors.sub}>
              {dateLabel(points[0].date)}
            </AppText>
            <AppText size={12} color={colors.sub}>
              {dateLabel(points[points.length - 1].date)}
            </AppText>
          </View>
          <AppText size={12} color={colors.sub}>
            Mín. {number(Math.min(...values))} · Máx.{' '}
            {number(Math.max(...values))}
          </AppText>
        </>
      ) : (
        <AppText color={colors.sub}>Sem registros neste período.</AppText>
      )}
    </View>
  );
}

export default function ProgressScreen() {
  const { academy, student } = useStudent();
  return <ProgressContent key={academy + ':' + student} />;
}

function ProgressContent() {
  const { academy, student, timezone } = useStudent();
  const colors = useColors();
  const [groups, setGroups] = useState<MetricGroup[]>([]);
  const [latest, setLatest] = useState<MetricValues>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [type, setType] = useState<MetricType>('weight');
  const [days, setDays] = useState<number | null>(90);
  const [form, setForm] = useState(false);
  const [formType, setFormType] = useState<MetricType>('weight');
  const [input, setInput] = useState('');
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);
  const [formError, setFormError] = useState('');
  const [allHistory, setAllHistory] = useState(false);
  const current = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    setLoading(true);
    setError('');
    try {
      const result = await measurements(
        academy,
        student,
        timezone,
        controller.signal,
      );
      if (!controller.signal.aborted) {
        setGroups(result.groups);
        setLatest(result.latest);
        setType((prev) =>
          result.latest[prev] !== undefined
            ? prev
            : (types.find((t) => result.latest[t] !== undefined) ?? 'weight'),
        );
      }
    } catch {
      if (!controller.signal.aborted)
        setError('Não foi possível carregar seu progresso.');
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, [academy, student, timezone]);
  useFocusEffect(
    useCallback(() => {
      void load();
      return () => current.current?.abort();
    }, [load]),
  );

  async function save() {
    if (submitting.current) return;
    const value = parseMeasurement(input, METRIC_UNITS[formType]);
    if (value === null) {
      setFormError('Informe uma medida válida.');
      return;
    }
    submitting.current = true;
    setSaving(true);
    setFormError('');
    try {
      await recordMeasurement(academy, student, formType, value);
      setInput('');
      setForm(false);
      setType(formType);
      await load();
    } catch {
      setFormError(
        'Não foi possível salvar a medida. Confira o valor e a conexão.',
      );
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  const available = types.filter((t) => latest[t] !== undefined);
  const points = metricPoints(groups, type, days, new Date());
  const history = metricPoints(groups, type, null, new Date()).reverse();
  const change =
    points.length >= 2
      ? points[points.length - 1].value - points[0].value
      : null;
  return (
    <Screen
      refreshing={loading && groups.length > 0}
      onRefresh={() => void load()}
    >
      <Header title="Progresso" />
      <Button
        title={form ? 'Cancelar registro' : 'Registrar medida'}
        icon={
          form
            ? 'solar:close-circle-bold-duotone'
            : 'solar:add-circle-bold-duotone'
        }
        variant={form ? 'secondary' : 'primary'}
        disabled={saving}
        onPress={() => {
          setForm((v) => !v);
          setFormError('');
        }}
      />
      {form && (
        <Card style={{ gap: 12 }}>
          <AppText size={19} weight="bold">
            Nova medida
          </AppText>
          <AppText size={14} color={colors.sub}>
            Selecione o tipo de medida
          </AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {types.map((t) => (
              <Pressable
                key={t}
                accessibilityRole="button"
                accessibilityState={{ selected: t === formType }}
                disabled={saving}
                onPress={() => {
                  setFormType(t);
                  setInput('');
                  setFormError('');
                }}
                style={[
                  styles.chip,
                  {
                    backgroundColor:
                      t === formType ? colors.soft : colors.muted,
                    borderColor: t === formType ? colors.primary : colors.line,
                  },
                ]}
              >
                <AppText
                  size={14}
                  color={t === formType ? colors.primary : colors.text}
                >
                  {METRIC_LABELS[t]}
                </AppText>
              </Pressable>
            ))}
          </ScrollView>
          <Field
            label={
              METRIC_LABELS[formType] + ' (' + METRIC_UNITS[formType] + ')'
            }
            value={input}
            onChangeText={setInput}
            keyboardType="decimal-pad"
            maxLength={12}
            editable={!saving}
          />
          {!!formError && (
            <AppText color={colors.danger} accessibilityRole="alert">
              {formError}
            </AppText>
          )}
          <Button
            title="Salvar medida"
            loading={saving}
            disabled={saving || !input.trim()}
            onPress={() => void save()}
          />
        </Card>
      )}
      {loading && !groups.length ? (
        <State title="Carregando progresso" loading />
      ) : error ? (
        <State
          title="Falha ao carregar"
          message={error}
          onRetry={() => void load()}
        />
      ) : !available.length ? (
        <State
          title="Nenhuma medida registrada"
          message="Registre uma medida para acompanhar sua evolução."
        />
      ) : (
        <>
          <AppText size={20} weight="bold">
            Últimas medidas
          </AppText>
          <View style={styles.grid}>
            {available.map((t) => (
              <Pressable
                key={t}
                accessibilityRole="button"
                accessibilityState={{ selected: t === type }}
                onPress={() => {
                  setType(t);
                  setAllHistory(false);
                }}
                style={[
                  styles.metric,
                  {
                    backgroundColor: colors.surface,
                    borderColor: t === type ? colors.primary : colors.line,
                  },
                ]}
              >
                <AppText size={13} color={colors.sub}>
                  {METRIC_LABELS[t]}
                </AppText>
                <AppText size={23} weight="bold">
                  {number(latest[t] ?? 0)}{' '}
                  <AppText size={14} color={colors.sub}>
                    {METRIC_UNITS[t]}
                  </AppText>
                </AppText>
              </Pressable>
            ))}
          </View>
          <Card style={{ gap: 14 }}>
            <AppText size={20} weight="bold">
              Evolução de {METRIC_LABELS[type].toLowerCase()}
            </AppText>
            <View style={styles.row}>
              {([30, 90, null] as const).map((d) => (
                <Pressable
                  key={String(d)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: d === days }}
                  onPress={() => setDays(d)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: d === days ? colors.soft : colors.muted,
                      borderColor: d === days ? colors.primary : colors.line,
                    },
                  ]}
                >
                  <AppText
                    size={13}
                    color={d === days ? colors.primary : colors.sub}
                  >
                    {d === null ? 'Tudo' : d + ' dias'}
                  </AppText>
                </Pressable>
              ))}
            </View>
            {change !== null && (
              <AppText color={colors.sub} size={14}>
                Variação no período · {change > 0 ? '+' : ''}
                {number(change)} {METRIC_UNITS[type]}
              </AppText>
            )}
            <Chart points={points} />
          </Card>
          <Card style={{ gap: 10 }}>
            <AppText size={20} weight="bold">
              Histórico de {METRIC_LABELS[type].toLowerCase()}
            </AppText>
            {(allHistory ? history : history.slice(0, 8)).map((p) => (
              <View
                key={p.date.toISOString()}
                style={[styles.history, { borderBottomColor: colors.line }]}
              >
                <View style={styles.row}>
                  <Icon
                    name="solar:calendar-bold-duotone"
                    color={colors.sub}
                    size={18}
                  />
                  <AppText color={colors.sub}>
                    {p.date.toLocaleDateString('pt-BR')}
                  </AppText>
                </View>
                <AppText weight="semibold">
                  {number(p.value)} {METRIC_UNITS[type]}
                </AppText>
              </View>
            ))}
            {history.length > 8 && (
              <Button
                title={allHistory ? 'Mostrar menos' : 'Ver todo o histórico'}
                variant="ghost"
                onPress={() => setAllHistory((v) => !v)}
              />
            )}
          </Card>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  metric: {
    flexGrow: 1,
    flexBasis: '46%',
    padding: 14,
    gap: 4,
    borderRadius: 16,
    borderWidth: 1,
  },
  chip: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
  },
  history: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    paddingVertical: 10,
  },
});
