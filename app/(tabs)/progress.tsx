import { usePlan } from '@/src/context/PlanContext';
import { useGym } from '@/src/context/GymContext';
import { useTheme } from '@/src/context/ThemeContext';
import { measurements, recordMeasurement } from '@/src/services/progress';
import {
  METRIC_UNITS,
  percentChange,
  type MetricGroup,
  type MetricValues,
  type MetricType,
} from '@/src/services/measurements';
import { Button, TextInput as Field } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import { Ruler, Scale, TrendingDown, TrendingUp } from 'lucide-react-native';
import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LineChart, PieChart } from 'react-native-gifted-charts';

const SCREEN_WIDTH = Dimensions.get('window').width;
const HORIZONTAL_PADDING = 20 * 2; // 20px de padding em cada lado do card
const chartWidth = SCREEN_WIDTH - HORIZONTAL_PADDING;

// Map de metricType para nome amigável
const METRIC_LABELS: Record<MetricType, string> = {
  weight: 'Peso',
  body_fat_pct: 'Gordura Corporal',
  lean_mass_pct: 'Massa Magra',
  bmi: 'IMC',
  muscle_mass: 'Massa Muscular',
  bone_mass: 'Massa Óssea',
  body_water_pct: 'Água Corporal',
  bmr: 'TMB',
  metabolic_age: 'Idade Metabólica',
  visceral_fat: 'Gordura Visceral',
  waist_circ: 'Circunferência da Cintura',
  hip_circ: 'Circunferência do Quadril',
  wh_ratio: 'Relação Cintura-Quadril',
  chest_circ: 'Circunferência do Peito',
  arm_circ: 'Circunferência do Braço',
  thigh_circ: 'Circunferência da Coxa',
  calf_circ: 'Circunferência da Panturrilha',
  rest_hr: 'Freq. Cardíaca em Repouso',
  bp_systolic: 'Pressão Sistólica',
  bp_diastolic: 'Pressão Diastólica',
  vo2max: 'VO2 Máximo',
  height: 'Altura',
  body_temp: 'Temperatura Corporal',
};

// Agrupamentos de métricas para exibição na tela
const METRIC_CATEGORIES = {
  composicaoCorporal: [
    'weight',
    'body_fat_pct',
    'lean_mass_pct',
    'muscle_mass',
    'bmi',
  ],
  medidas: [
    'chest_circ',
    'waist_circ',
    'hip_circ',
    'arm_circ',
    'thigh_circ',
    'calf_circ',
  ],
  saude: ['rest_hr', 'bp_systolic', 'bp_diastolic', 'vo2max'],
};

export default function ProgressScreen() {
  const { academyInfo } = usePlan();
  const { currentGym } = useGym();
  const { paperTheme } = useTheme();
  const [metricGroups, setMetricGroups] = useState<MetricGroup[]>([]);
  const [latestMetrics, setLatestMetrics] = useState<MetricValues>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    'composicaoCorporal' | 'medidas' | 'saude'
  >('composicaoCorporal');

  const [refreshing, setRefreshing] = useState(false);

  const current = useRef<AbortController | null>(null);
  const loadMetrics = useCallback(async () => {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    setError(null);
    try {
      if (!currentGym?.studentId || !academyInfo) return;
      const result = await measurements(
        currentGym.id,
        currentGym.studentId,
        academyInfo.timezone,
        controller.signal,
      );
      if (controller.signal.aborted) return;
      setMetricGroups(result.groups);
      setLatestMetrics(result.latest);
    } catch {
      if (!controller.signal.aborted)
        setError('Falha ao carregar dados de progresso.');
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [currentGym, academyInfo]);
  useFocusEffect(
    useCallback(() => {
      void loadMetrics();
      return () => current.current?.abort();
    }, [loadMetrics]),
  );
  const onRefresh = () => {
    setRefreshing(true);
    void loadMetrics();
  };
  const getChange = (type: MetricType) => percentChange(metricGroups, type);

  // Determina se uma tendência crescente é positiva ou negativa para o tipo de métrica
  const isIncreasePositive = (metricType: MetricType): boolean => {
    // Para algumas métricas, o aumento é negativo (ex: gordura corporal)
    const negativeIncreaseMetrics: MetricType[] = [
      'body_fat_pct',
      'waist_circ',
      'hip_circ',
      'bmi',
      'visceral_fat',
      'rest_hr',
      'bp_systolic',
      'bp_diastolic',
      'body_temp',
      'metabolic_age',
    ];

    return !negativeIncreaseMetrics.includes(metricType);
  };

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          styles.centerContent,
          { backgroundColor: paperTheme.colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={paperTheme.colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={[
          styles.container,
          styles.centerContent,
          { backgroundColor: paperTheme.colors.background },
        ]}
      >
        <Text style={[styles.errorText, { color: paperTheme.colors.error }]}>
          {error}
        </Text>
        <TouchableOpacity
          style={[
            styles.retryButton,
            { backgroundColor: paperTheme.colors.primary },
          ]}
          onPress={loadMetrics}
        >
          <Text
            style={[
              styles.retryButtonText,
              { color: paperTheme.colors.onPrimary },
            ]}
          >
            Retry
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Preparar as principais métricas para display
  const prepareMainMetrics = () => {
    const metricTypes: { type: MetricType; icon: typeof Scale }[] = [
      { type: 'weight', icon: Scale },
      { type: 'body_fat_pct', icon: TrendingDown },
      { type: 'muscle_mass', icon: TrendingUp },
      { type: 'bmi', icon: Ruler },
    ];

    return metricTypes.map(({ type, icon }) => ({
      title: METRIC_LABELS[type],
      value:
        latestMetrics[type] !== undefined
          ? `${latestMetrics[type]} ${METRIC_UNITS[type]}`
          : '—',
      change: getChange(type),
      icon,
      inverted: !isIncreasePositive(type),
    }));
  };

  const metrics = prepareMainMetrics();

  const points = (type: MetricType) =>
    metricGroups.flatMap(({ date, metrics: values }) => {
      const value = values[type];
      return value === undefined
        ? []
        : [
            {
              value,
              label: date.toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
              }),
            },
          ];
    });
  const weightData = points('weight');
  const fatData = points('body_fat_pct');
  // Preparar dados para o radar/medidas corporais
  const prepareBodyMeasurements = () => {
    if (metricGroups.length < 1) return null;

    const measurementTypes: MetricType[] = [
      'chest_circ',
      'waist_circ',
      'hip_circ',
      'arm_circ',
      'thigh_circ',
      'calf_circ',
    ];

    const series = measurementTypes.flatMap((type) => {
      const values = metricGroups
        .map((g) => g.metrics[type])
        .filter((v): v is number => v !== undefined);
      return values.length >= 2
        ? [{ type, first: values[0], last: values[values.length - 1] }]
        : [];
    });
    if (!series.length) return null;
    return {
      initialValues: series.map((v) => v.first),
      currentValues: series.map((v) => v.last),
      labels: series.map((v) => METRIC_LABELS[v.type].slice(0, 4)),
      types: series.map((v) => v.type),
    };
  };

  const bodyMeasurements = prepareBodyMeasurements();

  // Preparar dados para gráfico de torta (Composição corporal)
  const preparePieData = () => {
    if (metricGroups.length === 0) return [];

    const bodyFat = metricGroups.at(-1)?.metrics.body_fat_pct;
    const leanMass = metricGroups.at(-1)?.metrics.lean_mass_pct;
    if (
      bodyFat === undefined ||
      leanMass === undefined ||
      bodyFat + leanMass === 0
    )
      return [];

    return [
      {
        value: leanMass,
        color: 'rgba(255,20,147,0.7)',
        text: `${leanMass.toFixed(1)}%`,
        legend: 'Massa Magra',
      },
      {
        value: bodyFat,
        color: '#FF4444',
        text: `${bodyFat.toFixed(1)}%`,
        legend: 'Gordura Corporal',
      },
    ];
  };

  const pieChartData = preparePieData();

  // Preparar dados para as métricas por categoria
  const getCategoryMetrics = (
    category: 'composicaoCorporal' | 'medidas' | 'saude',
  ) => {
    const metricTypes = METRIC_CATEGORIES[category];
    return metricTypes.map((type) => ({
      type: type as MetricType,
      label: METRIC_LABELS[type as MetricType],
      value: latestMetrics[type as MetricType],
      unit: METRIC_UNITS[type as MetricType],
      change: getChange(type as MetricType),
      isPositiveChange:
        Number(getChange(type as MetricType)) > 0
          ? isIncreasePositive(type as MetricType)
          : !isIncreasePositive(type as MetricType),
    }));
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: paperTheme.colors.background },
      ]}
    >
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[paperTheme.colors.primary]}
            tintColor={paperTheme.colors.primary}
          />
        }
      >
        <View
          style={[styles.hero, { backgroundColor: paperTheme.colors.surface }]}
        >
          <Text
            style={[styles.heroTitle, { color: paperTheme.colors.onSurface }]}
          >
            Painel de Progresso
          </Text>
          <Text
            style={[
              styles.heroSubtitle,
              { color: paperTheme.colors.onSurfaceVariant },
            ]}
          >
            Acompanhe sua jornada fitness
          </Text>
        </View>

        <View style={styles.content}>
          {currentGym?.studentId && (
            <AddMeasurement
              academy={currentGym.id}
              student={currentGym.studentId}
              refresh={loadMetrics}
            />
          )}
          {metricGroups.length === 0 ? (
            <View
              style={[
                styles.noDataContainer,
                { backgroundColor: paperTheme.colors.surface },
              ]}
            >
              <Text
                style={[
                  styles.noDataText,
                  { color: paperTheme.colors.onSurfaceVariant },
                ]}
              >
                Nenhum dado de avaliação disponível
              </Text>
            </View>
          ) : (
            <>
              <View
                style={[
                  styles.dateRangeContainer,
                  { backgroundColor: paperTheme.colors.surface },
                ]}
              >
                <Text
                  style={[
                    styles.dateRangeText,
                    { color: paperTheme.colors.primary },
                  ]}
                >
                  Dados de {metricGroups[0].date.toLocaleDateString('pt-BR')}{' '}
                  até{' '}
                  {metricGroups[
                    metricGroups.length - 1
                  ].date.toLocaleDateString('pt-BR')}
                </Text>
              </View>

              <View style={styles.metricsGrid}>
                {metrics.map((metric) => (
                  <View
                    key={metric.title}
                    style={[
                      styles.metricCard,
                      { backgroundColor: paperTheme.colors.surface },
                    ]}
                  >
                    <View style={styles.metricHeader}>
                      <metric.icon
                        size={24}
                        color={paperTheme.colors.primary}
                      />
                      <Text
                        style={[
                          styles.metricTitle,
                          { color: paperTheme.colors.onSurfaceVariant },
                        ]}
                      >
                        {metric.title}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.metricValue,
                        { color: paperTheme.colors.onSurface },
                      ]}
                    >
                      {metric.value}
                    </Text>
                    <View
                      style={[
                        styles.changeIndicator,
                        {
                          backgroundColor:
                            Number(metric.change) === 0
                              ? paperTheme.colors.surfaceVariant
                              : metric.inverted
                                ? Number(metric.change) > 0
                                  ? paperTheme.colors.error
                                  : paperTheme.colors.primary
                                : Number(metric.change) > 0
                                  ? paperTheme.colors.primary
                                  : paperTheme.colors.error,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.changeText,
                          { color: paperTheme.colors.surface },
                        ]}
                      >
                        {Number(metric.change) > 0 ? '+' : ''}
                        {metric.change === null ? '—' : metric.change + '%'}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>

              {/* Line Chart - Weight and Body Fat */}
              <View style={styles.section}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: paperTheme.colors.onSurface },
                  ]}
                >
                  Progresso do Peso e Gordura
                </Text>
                <View
                  style={[
                    styles.chartCard,
                    { backgroundColor: paperTheme.colors.surface },
                  ]}
                >
                  <View style={styles.legendContainer}>
                    <View style={styles.legendItem}>
                      <View
                        style={[
                          styles.legendColor,
                          { backgroundColor: paperTheme.colors.primary },
                        ]}
                      />
                      <Text
                        style={[
                          styles.legendText,
                          { color: paperTheme.colors.onSurfaceVariant },
                        ]}
                      >
                        Peso (kg)
                      </Text>
                    </View>
                    <View style={styles.legendItem}>
                      <View
                        style={[
                          styles.legendColor,
                          { backgroundColor: paperTheme.colors.error },
                        ]}
                      />
                      <Text
                        style={[
                          styles.legendText,
                          { color: paperTheme.colors.onSurfaceVariant },
                        ]}
                      >
                        Gordura (%)
                      </Text>
                    </View>
                  </View>
                  <View style={{ width: chartWidth, alignSelf: 'center' }}>
                    <LineChart
                      data={[]}
                      dataSet={[
                        {
                          data: weightData,
                          color: paperTheme.colors.primary,
                          dataPointsColor: paperTheme.colors.primary,
                          startFillColor: `${paperTheme.colors.primary}20`,
                          endFillColor: 'transparent',
                          thickness: 3,
                        },
                        {
                          data: fatData,
                          color: paperTheme.colors.error,
                          dataPointsColor: paperTheme.colors.error,
                          startFillColor: `${paperTheme.colors.error}20`,
                          endFillColor: 'transparent',
                          thickness: 3,
                        },
                      ]}
                      height={200}
                      width={chartWidth - 70}
                      areaChart
                      curved
                      hideRules
                      focusEnabled
                      spacing={
                        weightData.length <= 2
                          ? 100
                          : chartWidth / (weightData.length - 1)
                      }
                      initialSpacing={weightData.length <= 2 ? 50 : 0}
                      endSpacing={weightData.length <= 2 ? 50 : 0}
                      xAxisLabelTextStyle={{
                        color: paperTheme.colors.onSurfaceVariant,
                        fontSize: 10,
                      }}
                      yAxisTextStyle={{
                        color: paperTheme.colors.onSurfaceVariant,
                        fontSize: 10,
                      }}
                      verticalLinesColor={`${paperTheme.colors.onSurface}10`}
                      rulesColor={`${paperTheme.colors.onSurface}10`}
                      yAxisColor={`${paperTheme.colors.onSurface}10`}
                      xAxisColor={`${paperTheme.colors.onSurface}10`}
                    />
                  </View>
                </View>
              </View>

              {/* Categorias de Métricas */}
              <View style={styles.section}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: paperTheme.colors.onSurface },
                  ]}
                >
                  Métricas Detalhadas
                </Text>
                <View style={styles.categoryTabsContainer}>
                  <TouchableOpacity
                    style={[
                      styles.categoryTab,
                      { borderBottomColor: paperTheme.colors.surfaceVariant },
                      selectedCategory === 'composicaoCorporal' && {
                        borderBottomColor: paperTheme.colors.primary,
                      },
                    ]}
                    onPress={() => setSelectedCategory('composicaoCorporal')}
                  >
                    <Text
                      style={[
                        styles.categoryTabText,
                        { color: paperTheme.colors.onSurfaceVariant },
                        selectedCategory === 'composicaoCorporal' && {
                          color: paperTheme.colors.primary,
                          fontWeight: 'bold',
                        },
                      ]}
                    >
                      Composição
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.categoryTab,
                      { borderBottomColor: paperTheme.colors.surfaceVariant },
                      selectedCategory === 'medidas' && {
                        borderBottomColor: paperTheme.colors.primary,
                      },
                    ]}
                    onPress={() => setSelectedCategory('medidas')}
                  >
                    <Text
                      style={[
                        styles.categoryTabText,
                        { color: paperTheme.colors.onSurfaceVariant },
                        selectedCategory === 'medidas' && {
                          color: paperTheme.colors.primary,
                          fontWeight: 'bold',
                        },
                      ]}
                    >
                      Medidas
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.categoryTab,
                      { borderBottomColor: paperTheme.colors.surfaceVariant },
                      selectedCategory === 'saude' && {
                        borderBottomColor: paperTheme.colors.primary,
                      },
                    ]}
                    onPress={() => setSelectedCategory('saude')}
                  >
                    <Text
                      style={[
                        styles.categoryTabText,
                        { color: paperTheme.colors.onSurfaceVariant },
                        selectedCategory === 'saude' && {
                          color: paperTheme.colors.primary,
                          fontWeight: 'bold',
                        },
                      ]}
                    >
                      Saúde
                    </Text>
                  </TouchableOpacity>
                </View>
                <View
                  style={[
                    styles.chartCard,
                    { backgroundColor: paperTheme.colors.surface },
                  ]}
                >
                  {getCategoryMetrics(selectedCategory).map((metric) => (
                    <View key={metric.type} style={styles.detailedMetricRow}>
                      <Text
                        style={[
                          styles.detailedMetricLabel,
                          { color: paperTheme.colors.onSurface },
                        ]}
                      >
                        {metric.label}
                      </Text>
                      <Text
                        style={[
                          styles.detailedMetricValue,
                          { color: paperTheme.colors.onSurface },
                        ]}
                      >
                        {metric.value !== undefined
                          ? `${metric.value} ${metric.unit}`
                          : '—'}
                      </Text>
                      <View
                        style={[
                          styles.changeIndicator,
                          {
                            backgroundColor:
                              Number(metric.change) === 0
                                ? paperTheme.colors.surfaceVariant
                                : metric.isPositiveChange
                                  ? paperTheme.colors.primary
                                  : paperTheme.colors.error,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.changeText,
                            { color: paperTheme.colors.surface },
                          ]}
                        >
                          {Number(metric.change) > 0 ? '+' : ''}
                          {metric.change === null ? '—' : metric.change + '%'}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>

              {bodyMeasurements && (
                <>
                  <View style={styles.section}>
                    <Text
                      style={[
                        styles.sectionTitle,
                        { color: paperTheme.colors.onSurface },
                      ]}
                    >
                      Medidas Corporais
                    </Text>
                    <View
                      style={[
                        styles.chartCard,
                        { backgroundColor: paperTheme.colors.surface },
                      ]}
                    >
                      {bodyMeasurements && (
                        <View style={styles.measurementsContainer}>
                          <View style={styles.legendContainer}>
                            <View style={styles.legendItem}>
                              <View
                                style={[
                                  styles.legendColor,
                                  {
                                    backgroundColor: paperTheme.colors.primary,
                                  },
                                ]}
                              />
                              <Text
                                style={[
                                  styles.legendText,
                                  { color: paperTheme.colors.onSurfaceVariant },
                                ]}
                              >
                                Atual
                              </Text>
                            </View>
                            <View style={styles.legendItem}>
                              <View
                                style={[
                                  styles.legendColor,
                                  {
                                    backgroundColor: `${paperTheme.colors.error}80`,
                                  },
                                ]}
                              />
                              <Text
                                style={[
                                  styles.legendText,
                                  { color: paperTheme.colors.onSurfaceVariant },
                                ]}
                              >
                                Inicial
                              </Text>
                            </View>
                          </View>

                          {/* Measurements Comparison Table */}
                          <View style={styles.measurementsTable}>
                            <View
                              style={[
                                styles.tableHeader,
                                {
                                  borderBottomColor:
                                    paperTheme.colors.surfaceVariant,
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.tableHeaderText,
                                  { color: paperTheme.colors.onSurfaceVariant },
                                ]}
                              >
                                Medida
                              </Text>
                              <Text
                                style={[
                                  styles.tableHeaderText,
                                  { color: paperTheme.colors.onSurfaceVariant },
                                ]}
                              >
                                Inicial
                              </Text>
                              <Text
                                style={[
                                  styles.tableHeaderText,
                                  { color: paperTheme.colors.onSurfaceVariant },
                                ]}
                              >
                                Atual
                              </Text>
                              <Text
                                style={[
                                  styles.tableHeaderText,
                                  { color: paperTheme.colors.onSurfaceVariant },
                                ]}
                              >
                                Dif.
                              </Text>
                            </View>

                            {bodyMeasurements.labels.map((label, index) => {
                              const initialValue =
                                bodyMeasurements.initialValues[index];
                              const currentValue =
                                bodyMeasurements.currentValues[index];
                              const diff = currentValue - initialValue;
                              const metricType = bodyMeasurements.types[index];
                              const isPositive = isIncreasePositive(metricType);

                              return (
                                <View
                                  key={label}
                                  style={[
                                    styles.tableRow,
                                    {
                                      borderBottomColor:
                                        paperTheme.colors.surfaceVariant,
                                    },
                                  ]}
                                >
                                  <Text
                                    style={[
                                      styles.tableCellText,
                                      { color: paperTheme.colors.onSurface },
                                    ]}
                                  >
                                    {label}
                                  </Text>
                                  <Text
                                    style={[
                                      styles.tableCellText,
                                      { color: paperTheme.colors.onSurface },
                                    ]}
                                  >
                                    {initialValue} cm
                                  </Text>
                                  <Text
                                    style={[
                                      styles.tableCellText,
                                      { color: paperTheme.colors.onSurface },
                                    ]}
                                  >
                                    {currentValue} cm
                                  </Text>
                                  <Text
                                    style={[
                                      styles.tableCellDiff,
                                      {
                                        color:
                                          diff === 0
                                            ? paperTheme.colors.onSurfaceVariant
                                            : diff > 0 === isPositive
                                              ? paperTheme.colors.primary
                                              : paperTheme.colors.error,
                                      },
                                    ]}
                                  >
                                    {diff > 0 ? '+' : ''}
                                    {diff.toFixed(1)}
                                  </Text>
                                </View>
                              );
                            })}
                          </View>

                          {/* Visual Bar Representation */}
                          <View style={styles.measurementsBars}>
                            {bodyMeasurements.labels.map((label, index) => {
                              const initialValue =
                                bodyMeasurements.initialValues[index];
                              const currentValue =
                                bodyMeasurements.currentValues[index];
                              const maxValue = Math.max(
                                ...bodyMeasurements.initialValues,
                                ...bodyMeasurements.currentValues,
                              );
                              const initialPercent =
                                (initialValue / maxValue) * 100;
                              const currentPercent =
                                (currentValue / maxValue) * 100;

                              return (
                                <View
                                  key={label}
                                  style={styles.measurementBarGroup}
                                >
                                  <Text
                                    style={[
                                      styles.measurementBarLabel,
                                      { color: paperTheme.colors.onSurface },
                                    ]}
                                  >
                                    {label}
                                  </Text>
                                  <View style={styles.measurementBarContainer}>
                                    <View
                                      style={[
                                        styles.measurementBar,
                                        {
                                          width: `${initialPercent}%`,
                                          backgroundColor: `${paperTheme.colors.error}80`,
                                        },
                                      ]}
                                    />
                                    <View
                                      style={[
                                        styles.measurementBar,
                                        {
                                          width: `${currentPercent}%`,
                                          backgroundColor:
                                            paperTheme.colors.primary,
                                          marginTop: 4,
                                        },
                                      ]}
                                    />
                                  </View>
                                </View>
                              );
                            })}
                          </View>
                        </View>
                      )}
                    </View>
                  </View>
                </>
              )}
              {pieChartData.length > 0 && (
                <>
                  <View style={styles.section}>
                    <Text
                      style={[
                        styles.sectionTitle,
                        { color: paperTheme.colors.onSurface },
                      ]}
                    >
                      Composição Corporal
                    </Text>
                    <View
                      style={[
                        styles.chartCard,
                        { backgroundColor: paperTheme.colors.surface },
                      ]}
                    >
                      <View style={styles.pieChartContainer}>
                        <PieChart
                          data={pieChartData.map((item) => ({
                            ...item,
                            color:
                              item.legend === 'Massa Magra'
                                ? paperTheme.colors.primary
                                : paperTheme.colors.error,
                          }))}
                          radius={120}
                          showText
                          textColor={paperTheme.colors.surface}
                          textSize={20}
                          fontWeight="bold"
                          focusOnPress
                          centerLabelComponent={() => (
                            <View style={styles.pieChartCenter}>
                              <Text
                                style={[
                                  styles.pieChartCenterText,
                                  { color: paperTheme.colors.onSurface },
                                ]}
                              >
                                {latestMetrics.weight !== undefined
                                  ? `${latestMetrics.weight}kg`
                                  : ''}
                              </Text>
                              <Text
                                style={[
                                  styles.pieChartCenterSubtext,
                                  { color: paperTheme.colors.onSurfaceVariant },
                                ]}
                              >
                                Peso Atual
                              </Text>
                            </View>
                          )}
                        />
                      </View>
                      <View style={styles.legendContainer}>
                        {pieChartData.map((item, index) => (
                          <View key={index} style={styles.legendItem}>
                            <View
                              style={[
                                styles.legendColor,
                                {
                                  backgroundColor:
                                    item.legend === 'Massa Magra'
                                      ? paperTheme.colors.primary
                                      : paperTheme.colors.error,
                                },
                              ]}
                            />
                            <Text
                              style={[
                                styles.legendText,
                                { color: paperTheme.colors.onSurfaceVariant },
                              ]}
                            >
                              {item.legend}: {item.text}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  </View>
                </>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

function AddMeasurement({
  academy,
  student,
  refresh,
}: {
  academy: string;
  student: number;
  refresh: () => Promise<void>;
}) {
  const [type, setType] = useState<MetricType>('weight');
  const [input, setInput] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const {
    paperTheme: { colors },
  } = useTheme();
  async function save() {
    if (saving) return;
    const value = input.trim().replace(',', '.');
    if (
      !/^\d+(\.\d+)?$/.test(value) ||
      !Number.isFinite(Number(value)) ||
      (type === 'weight' && Number(value) <= 0)
    ) {
      setMessage('Informe uma medida válida.');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      await recordMeasurement(academy, student, type, Number(value));
      setInput('');
      setExpanded(false);
      await refresh();
    } catch {
      setMessage(
        'Não foi possível registrar a medida. Confira o valor e sua conexão.',
      );
    } finally {
      setSaving(false);
    }
  }
  return (
    <View style={{ marginBottom: 16 }}>
      <Button
        mode="outlined"
        disabled={saving}
        onPress={() => setExpanded(!expanded)}
      >
        {expanded ? 'Cancelar' : 'Registrar medida'}
      </Button>
      {expanded && (
        <View style={{ gap: 10, marginTop: 12 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {(Object.keys(METRIC_LABELS) as MetricType[]).map((k) => (
              <Button
                key={k}
                disabled={saving}
                mode={k === type ? 'contained' : 'text'}
                onPress={() => {
                  setType(k);
                  setInput('');
                  setMessage('');
                }}
              >
                {METRIC_LABELS[k]}
              </Button>
            ))}
          </ScrollView>
          <Field
            mode="outlined"
            label={METRIC_LABELS[type] + ' (' + METRIC_UNITS[type] + ')'}
            value={input}
            onChangeText={setInput}
            keyboardType="decimal-pad"
            maxLength={10}
          />
          {message && <Text style={{ color: colors.error }}>{message}</Text>}
          <Button
            mode="contained"
            onPress={save}
            disabled={!input.trim() || saving}
            loading={saving}
          >
            Salvar medida
          </Button>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  hero: {
    padding: 20,
    paddingTop: 40,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
  },
  content: {
    padding: 20,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  metricCard: {
    width: (Platform.OS === 'web' ? 300 : SCREEN_WIDTH - 50) / 2,
    borderRadius: 15,
    padding: 15,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  metricTitle: {
    fontSize: 14,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  changeIndicator: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  changeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  chartCard: {
    borderRadius: 15,
    padding: 20,
  },
  noDataContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  noDataText: {
    fontSize: 16,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    marginBottom: 16,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 15,
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 12,
  },
  pieChartContainer: {
    alignItems: 'center',
    height: 260,
  },
  pieChartCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pieChartCenterText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  pieChartCenterSubtext: {
    fontSize: 12,
  },
  measurementsContainer: {
    paddingVertical: 10,
  },
  measurementsTable: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    paddingBottom: 8,
    marginBottom: 8,
  },
  tableHeaderText: {
    fontSize: 12,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
  },
  tableCellText: {
    fontSize: 14,
    flex: 1,
    textAlign: 'center',
  },
  tableCellDiff: {
    fontSize: 14,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  measurementsBars: {
    marginTop: 15,
  },
  measurementBarGroup: {
    marginBottom: 12,
  },
  measurementBarLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  measurementBarContainer: {
    height: 40,
    justifyContent: 'center',
  },
  measurementBar: {
    height: 16,
    borderRadius: 3,
  },
  categoryTabsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  categoryTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
  },
  categoryTabText: {
    fontSize: 14,
  },
  detailedMetricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  detailedMetricLabel: {
    fontSize: 14,
    flex: 1,
  },
  detailedMetricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  dateRangeContainer: {
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
  },
  dateRangeText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
