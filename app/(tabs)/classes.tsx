import { useGym } from '@/src/context/GymContext';
import { useTheme } from '@/src/context/ThemeContext';
import {
  changeBooking,
  loadClasses,
  type SessionClass as Class,
} from '@/src/services/api';
import { useFocusEffect } from 'expo-router';
import type { ClassType } from '@/types';
import { differenceInMinutes, parseISO } from 'date-fns';
import {
  CheckCircle2,
  Clock,
  Dumbbell,
  Heart,
  MapPin,
  Music,
  Users as UsersIcon,
  XCircle,
  Cog as Yoga,
} from 'lucide-react-native';
import { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  AppState,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
const CLASS_ICONS: Record<ClassType, typeof Dumbbell> = {
  outro: Dumbbell,
  yoga: Yoga,
  pilates: Heart,
  zumba: Music,
  funcional: Dumbbell,
  jump: Dumbbell,
};

const CLASS_TYPE_DISPLAY_NAMES: Record<ClassType, string> = {
  yoga: 'Yoga',
  outro: 'Outra',
  pilates: 'Pilates',
  zumba: 'Zumba',
  funcional: 'Funcional',
  jump: 'Jump',
};

const CLASS_STATUS_DISPLAY: Record<
  Class['status'],
  { label: string; color: string }
> = {
  scheduled: { label: 'Agendada', color: '#2196F3' },
  confirmed: { label: 'Confirmada', color: '#4CAF50' },
  in_progress: { label: 'Em Andamento', color: '#FF9800' },
  completed: { label: 'Concluída', color: '#9E9E9E' },
  cancelled: { label: 'Cancelada', color: '#F44336' },
  no_show: { label: 'Não Compareceu', color: '#F44336' },
};

function time(date: string, timeZone: string, showDate = false) {
  return new Intl.DateTimeFormat('pt-BR', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    ...(showDate && { day: '2-digit', month: '2-digit' }),
  }).format(new Date(date));
}

export default function ClassesScreen() {
  const { currentGym } = useGym();
  const { paperTheme } = useTheme();
  const [classes, setClasses] = useState<Class[]>([]);
  const [selectedType, setSelectedType] = useState<ClassType | 'all'>('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [changing, setChanging] = useState<number>();
  const controller = useRef<AbortController | null>(null);
  const classTypes = Array.from(new Set(classes.map((item) => item.type)));
  const visible =
    selectedType === 'all'
      ? classes
      : classes.filter((c) => c.type === selectedType);

  const fetchClasses = useCallback(
    async (silent = false) => {
      if (!currentGym) return;
      controller.current?.abort();
      const cancel = new AbortController();
      controller.current = cancel;
      if (!silent) setLoading(true);
      try {
        const items = await loadClasses(currentGym, cancel.signal);
        if (!cancel.signal.aborted) {
          setClasses(items);
          setError(null);
        }
      } catch (err) {
        if (!cancel.signal.aborted)
          setError(
            err instanceof Error ? err.message : 'Erro ao buscar as aulas.',
          );
      } finally {
        if (!cancel.signal.aborted) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [currentGym],
  );

  const onRefresh = () => {
    setRefreshing(true);
    void fetchClasses(true);
  };

  useFocusEffect(
    useCallback(() => {
      void fetchClasses();
      const interval = setInterval(() => {
        if (AppState.currentState === 'active') void fetchClasses(true);
      }, 30000);
      const sub = AppState.addEventListener('change', (state) => {
        if (state === 'active') void fetchClasses(true);
      });
      return () => {
        clearInterval(interval);
        sub.remove();
        controller.current?.abort();
      };
    }, [fetchClasses]),
  );

  const allowed = (item: Class) =>
    Boolean(
      currentGym?.studentId &&
        changing === undefined &&
        ['scheduled', 'confirmed'].includes(item.status) &&
        item.capacity > item.bookingsCount,
    );

  async function change(item: Class) {
    if (!currentGym) return;
    setChanging(item.id);
    try {
      await changeBooking(currentGym, item);
      await fetchClasses(true);
    } catch (err) {
      const failure =
        err instanceof Error
          ? err.message
          : 'Confira sua conexão e tente novamente.';
      if (Platform.OS === 'web') window.alert(failure);
      else Alert.alert('Reserva', failure);
      await fetchClasses(true);
    } finally {
      setChanging(undefined);
    }
  }

  function confirm(item: Class) {
    const title = item.reservation ? 'Cancelar reserva' : 'Reservar vaga';
    const message = item.name + ' · ' + time(item.start, item.timezone, true);
    if (Platform.OS === 'web') {
      if (window.confirm(title + ' · ' + message)) void change(item);
      return;
    }
    Alert.alert(title, message, [
      { text: 'Voltar', style: 'cancel' },
      { text: 'Confirmar', onPress: () => change(item) },
    ]);
  }

  const ClassTypeIcon = ({ type }: { type: ClassType }) => {
    const IconComponent = CLASS_ICONS[type] || Dumbbell; // Use Dumbbell as fallback
    return <IconComponent size={24} color="rgba(255,20,147,0.7)" />;
  };

  const formatDuration = (start: string, end: string) => {
    const minutes = differenceInMinutes(parseISO(end), parseISO(start));
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return `${hours}h${
        remainingMinutes > 0 ? ` ${remainingMinutes}min` : ''
      }`;
    }
    return `${minutes}min`;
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
            titleColor={paperTheme.colors.primary}
          />
        }
      >
        <View
          style={[
            styles.header,
            { backgroundColor: paperTheme.colors.surface },
          ]}
        >
          <Text style={[styles.title, { color: paperTheme.colors.onSurface }]}>
            Aulas
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: paperTheme.colors.onSurfaceVariant },
            ]}
          >
            Participe das nossas sessões em grupo
          </Text>
        </View>

        <View style={styles.content}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterContainer}
            contentContainerStyle={styles.filterContent}
          >
            <TouchableOpacity
              style={[
                styles.filterButton,
                { backgroundColor: paperTheme.colors.surfaceVariant },
                selectedType === 'all' && {
                  backgroundColor: paperTheme.colors.primary,
                },
              ]}
              onPress={() => setSelectedType('all')}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: paperTheme.colors.onSurfaceVariant },
                  selectedType === 'all' && {
                    color: paperTheme.colors.onPrimary,
                  },
                ]}
              >
                Todas as Aulas
              </Text>
            </TouchableOpacity>
            {classTypes &&
              classTypes.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.filterButton,
                    { backgroundColor: paperTheme.colors.surfaceVariant },
                    selectedType === type && {
                      backgroundColor: paperTheme.colors.primary,
                    },
                  ]}
                  onPress={() => setSelectedType(type)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      { color: paperTheme.colors.onSurfaceVariant },
                      selectedType === type && {
                        color: paperTheme.colors.onPrimary,
                      },
                    ]}
                  >
                    {CLASS_TYPE_DISPLAY_NAMES[type]}
                  </Text>
                </TouchableOpacity>
              ))}
          </ScrollView>

          <View style={styles.classesContainer}>
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator
                  size="large"
                  color={paperTheme.colors.primary}
                />
              </View>
            ) : error ? (
              <View style={styles.errorContainer}>
                <Text
                  style={[styles.errorText, { color: paperTheme.colors.error }]}
                >
                  {error}
                </Text>
                <TouchableOpacity
                  style={[
                    styles.retryButton,
                    { backgroundColor: paperTheme.colors.primary },
                  ]}
                  onPress={() => fetchClasses()}
                >
                  <Text
                    style={[
                      styles.retryButtonText,
                      { color: paperTheme.colors.onPrimary },
                    ]}
                  >
                    Tentar Novamente
                  </Text>
                </TouchableOpacity>
              </View>
            ) : visible.length === 0 ? (
              <View
                style={[
                  styles.noClassesContainer,
                  { backgroundColor: paperTheme.colors.surface },
                ]}
              >
                <Text
                  style={[
                    styles.noClassesText,
                    { color: paperTheme.colors.onSurfaceVariant },
                  ]}
                >
                  Nenhuma aula disponível
                </Text>
              </View>
            ) : (
              visible.map((fitnessClass) => (
                <View
                  key={fitnessClass.id}
                  style={[
                    styles.classCard,
                    { backgroundColor: paperTheme.colors.surface },
                  ]}
                >
                  <View style={styles.classCardContent}>
                    <View style={styles.classInfo}>
                      <View style={styles.classTypeContainer}>
                        <ClassTypeIcon type={fitnessClass.type} />
                        <Text
                          style={[
                            styles.className,
                            { color: paperTheme.colors.onSurface },
                          ]}
                        >
                          {fitnessClass.name}
                        </Text>
                        <View
                          style={[
                            styles.statusBadge,
                            {
                              backgroundColor:
                                CLASS_STATUS_DISPLAY[fitnessClass.status]
                                  .color + '20',
                            },
                          ]}
                        >
                          <Text
                            style={[
                              styles.statusText,
                              {
                                color:
                                  CLASS_STATUS_DISPLAY[fitnessClass.status]
                                    .color,
                              },
                            ]}
                          >
                            {CLASS_STATUS_DISPLAY[fitnessClass.status].label}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.detailRow}>
                        <View style={styles.detailItem}>
                          <Clock
                            size={14}
                            color={paperTheme.colors.onSurfaceVariant}
                          />
                          <Text
                            style={[
                              styles.detailText,
                              { color: paperTheme.colors.onSurfaceVariant },
                            ]}
                          >
                            {time(
                              fitnessClass.start,
                              fitnessClass.timezone,
                              true,
                            )}{' '}
                            - {time(fitnessClass.end, fitnessClass.timezone)}
                          </Text>
                        </View>

                        <View style={styles.detailItem}>
                          <Text
                            style={[
                              styles.durationText,
                              { color: paperTheme.colors.primary },
                            ]}
                          >
                            {formatDuration(
                              fitnessClass.start,
                              fitnessClass.end,
                            )}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.detailRow}>
                        <View style={styles.detailItem}>
                          <MapPin
                            size={14}
                            color={paperTheme.colors.onSurfaceVariant}
                          />
                          <Text
                            style={[
                              styles.detailText,
                              { color: paperTheme.colors.onSurfaceVariant },
                            ]}
                          >
                            {fitnessClass.location}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.detailRow}>
                        <View style={styles.detailItem}>
                          <UsersIcon
                            size={14}
                            color={paperTheme.colors.onSurfaceVariant}
                          />
                          <Text
                            style={[
                              styles.detailText,
                              { color: paperTheme.colors.onSurfaceVariant },
                            ]}
                          >
                            {fitnessClass.bookingsCount}/{fitnessClass.capacity}{' '}
                            vagas ocupadas
                          </Text>
                        </View>
                        {fitnessClass.capacity - fitnessClass.bookingsCount <=
                          3 &&
                          fitnessClass.capacity >
                            fitnessClass.bookingsCount && (
                            <Text
                              style={[
                                styles.limitedSpotsText,
                                { color: paperTheme.colors.error },
                              ]}
                            >
                              {fitnessClass.capacity -
                                fitnessClass.bookingsCount ===
                              1
                                ? 'Última vaga disponível'
                                : 'Restam ' +
                                  (fitnessClass.capacity -
                                    fitnessClass.bookingsCount) +
                                  ' vagas'}
                            </Text>
                          )}
                      </View>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.instructorRow,
                      { borderTopColor: paperTheme.colors.surfaceVariant },
                    ]}
                  >
                    <Dumbbell color={paperTheme.colors.primary} size={20} />
                    <Text
                      style={[
                        styles.instructorName,
                        { color: paperTheme.colors.onSurface },
                      ]}
                    >
                      {fitnessClass.trainer}
                    </Text>
                  </View>

                  {fitnessClass.reservation?.presenca ? (
                    <Text style={{ color: paperTheme.colors.primary }}>
                      Presença confirmada
                    </Text>
                  ) : fitnessClass.reservation ? (
                    <TouchableOpacity
                      style={[
                        styles.cancelButton,
                        { backgroundColor: paperTheme.colors.errorContainer },
                      ]}
                      disabled={
                        changing !== undefined ||
                        !['scheduled', 'confirmed'].includes(
                          fitnessClass.status,
                        )
                      }
                      onPress={() => confirm(fitnessClass)}
                    >
                      <XCircle size={20} color={paperTheme.colors.error} />
                      <Text
                        style={[
                          styles.cancelButtonText,
                          { color: paperTheme.colors.error },
                        ]}
                      >
                        Cancelar reserva
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={[
                        styles.checkInButton,
                        {
                          backgroundColor: allowed(fitnessClass)
                            ? paperTheme.colors.primary
                            : paperTheme.colors.surfaceVariant,
                          opacity: allowed(fitnessClass) ? 1 : 0.5,
                        },
                      ]}
                      onPress={() => confirm(fitnessClass)}
                      disabled={!allowed(fitnessClass)}
                    >
                      <CheckCircle2
                        size={20}
                        color={
                          allowed(fitnessClass)
                            ? paperTheme.colors.onPrimary
                            : paperTheme.colors.onSurfaceVariant
                        }
                      />
                      <Text
                        style={[
                          styles.checkInButtonText,
                          {
                            color: allowed(fitnessClass)
                              ? paperTheme.colors.onPrimary
                              : paperTheme.colors.onSurfaceVariant,
                          },
                        ]}
                      >
                        {allowed(fitnessClass)
                          ? 'Reservar vaga'
                          : 'Reserva indisponível'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  content: {
    padding: 20,
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterContent: {
    paddingRight: 20,
    gap: 10,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
  },
  classesContainer: {
    flex: 1,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  errorContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  errorText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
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
  noClassesContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  noClassesText: {
    fontSize: 16,
    textAlign: 'center',
  },
  classCard: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    padding: 12,
  },
  classCardContent: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  classImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  classInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  classTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  className: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    flexShrink: 1,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
  },
  durationText: {
    fontSize: 13,
    fontWeight: '500',
  },
  limitedSpotsText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  instructorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    gap: 8,
  },
  instructorImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  instructorName: {
    fontSize: 14,
    fontWeight: '500',
  },
  checkInButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
    gap: 8,
  },
  checkInButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
    gap: 8,
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 'auto',
    flexShrink: 0,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
