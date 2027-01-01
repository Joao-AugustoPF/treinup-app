import { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import Svg, { Circle, Line, Polyline } from 'react-native-svg';
import { useStudent } from '@/src/context/StudentContext';
import {
  AppText,
  Button,
  Card,
  Header,
  Icon,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { measurements } from '@/src/services/progress';
import {
  METRIC_UNITS,
  type MetricGroup,
  type MetricType,
  type MetricValues,
} from '@/src/services/measurements';
import { METRIC_LABELS, metricPoints, plotPoints } from './metrics';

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
        A próxima avaliação permitirá comparar os resultados.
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

  const available = types.flatMap((t) => {
    const value = latest[t];
    return value === undefined ? [] : [{ t, value }];
  });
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
          title="Aguardando avaliação"
          message="As medidas aparecem aqui quando seu treinador as registrar."
        />
      ) : (
        <>
          <View style={{ gap: 4 }}>
            <AppText size={20} weight="bold">
              Minhas medidas
            </AppText>
            <AppText size={14} color={colors.sub}>
              Última atualização ·{' '}
              {groups.at(-1)?.date.toLocaleDateString('pt-BR')}
            </AppText>
          </View>
          <View style={styles.grid}>
            {available.map(({ t, value }) => (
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
                    backgroundColor: t === type ? colors.soft : colors.surface,
                    borderColor: t === type ? colors.primary : colors.line,
                  },
                ]}
              >
                <AppText size={13} color={colors.sub}>
                  {METRIC_LABELS[t]}
                </AppText>
                <AppText size={23} weight="bold">
                  {number(value)}{' '}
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
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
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
