import VideoPlayer from '@/components/VideoPlayer';
import { SetEntry, MoveKitCredit } from '@/src/components/SetEntry';
import { Button } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import { useGym } from '@/src/context/GymContext';
import { useTheme } from '@/src/context/ThemeContext';
import {
  workoutPage,
  workoutDetails,
  finish,
  type WorkoutExercise,
  type Workout,
} from '@/src/services/workouts';
import {
  CircleCheck as CheckCircle2,
  ChevronRight,
  Dumbbell,
  Info,
  Play,
  Repeat,
  Timer,
  X,
} from 'lucide-react-native';
import { useRef, useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function WorkoutsScreen() {
  const { currentGym } = useGym();
  const { paperTheme } = useTheme();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [selected, setSelected] = useState<WorkoutExercise | null>(null);
  const [loading, setLoading] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [more, setMore] = useState(false);
  const [finishing, setFinishing] = useState<number | null>(null);
  const latest = useRef<AbortController | null>(null);
  const gym = currentGym?.id;
  const student = currentGym?.studentId;
  const selectedExercise = workouts
    .find((w) => w.id === selected?.workoutId)
    ?.exercises.find((e) => e.id === selected?.id);
  const loadWorkouts = useCallback(
    async (index = 0) => {
      latest.current?.abort();
      const controller = new AbortController();
      latest.current = controller;
      setError('');
      setLoading(true);
      try {
        if (!gym || !student) return;
        const result = await workoutPage(
          gym,
          student,
          index,
          controller.signal,
        );
        if (controller.signal.aborted) return;
        setWorkouts((prev) =>
          index === 0 ? result.items : [...prev, ...result.items],
        );
        setPage(index);
        setMore((index + 1) * 5 < result.total);
      } catch {
        if (!controller.signal.aborted)
          setError('Não foi possível carregar os treinos.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    },
    [gym, student],
  );
  useFocusEffect(
    useCallback(() => {
      void loadWorkouts();
      return () => latest.current?.abort();
    }, [loadWorkouts]),
  );
  async function reload(id: number) {
    if (!gym) return;
    const next = await workoutDetails(gym, id);
    setWorkouts((old) => old.map((w) => (w.id === id ? next : w)));
  }
  async function conclude(id: number) {
    if (!gym || finishing) return;
    setFinishing(id);
    try {
      await finish(gym, id);
      await reload(id);
    } catch {
      Alert.alert(
        'Não foi possível concluir o treino.',
        'Reabra o treino e confira as séries registradas.',
      );
    } finally {
      setFinishing(null);
    }
  }
  const handleExercisePress = (item: WorkoutExercise) => {
    setShowVideo(false);
    setSelected(item);
  };
  const handleWatchVideo = () => setShowVideo((value) => !value);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: paperTheme.colors.background },
      ]}
    >
      <ScrollView>
        <View
          style={[
            styles.header,
            { backgroundColor: paperTheme.colors.surface },
          ]}
        >
          <Text style={[styles.title, { color: paperTheme.colors.onSurface }]}>
            Plano de Treino
          </Text>
          <Text
            style={[
              styles.subtitle,
              { color: paperTheme.colors.onSurfaceVariant },
            ]}
          >
            Seu programa de treinamento personalizado
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.workoutsContainer}>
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
                  onPress={() => loadWorkouts()}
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
            ) : workouts.length === 0 ? (
              <View
                style={[
                  styles.noWorkoutsContainer,
                  { backgroundColor: paperTheme.colors.surface },
                ]}
              >
                <Text
                  style={[
                    styles.noWorkoutsText,
                    { color: paperTheme.colors.onSurfaceVariant },
                  ]}
                >
                  Nenhum treino disponível
                </Text>
              </View>
            ) : (
              workouts.map((workout) => (
                <View
                  key={workout.id}
                  style={[
                    styles.workoutCard,
                    { backgroundColor: paperTheme.colors.surface },
                  ]}
                >
                  <View
                    style={[
                      styles.workoutImage,
                      {
                        backgroundColor: paperTheme.colors.primary,
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        padding: 24,
                      },
                    ]}
                  >
                    <Dumbbell size={96} color="rgba(255,255,255,0.4)" />
                  </View>
                  <View
                    style={[
                      styles.workoutOverlay,
                      { backgroundColor: 'rgba(0,0,0,0.6)' },
                    ]}
                  />
                  <View style={styles.workoutContent}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.workoutName, { color: '#FFFFFF' }]}>
                        {workout.name}
                      </Text>
                      <Text style={[styles.workoutFocus, { color: '#FFFFFF' }]}>
                        {workout.focus}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.exerciseCount,
                        { backgroundColor: 'rgba(0,0,0,0.7)' },
                      ]}
                    >
                      <Text
                        style={[styles.exerciseCountText, { color: '#FFFFFF' }]}
                      >
                        {workout.exercises.length === 1
                          ? '1 exercício'
                          : workout.exercises.length + ' exercícios'}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.exerciseList}>
                    {!!workout.instructions && (
                      <Text
                        style={{
                          color: paperTheme.colors.onSurface,
                          marginBottom: 12,
                        }}
                      >
                        {workout.instructions}
                      </Text>
                    )}
                    {workout.exercises.map((exercise) => (
                      <TouchableOpacity
                        key={exercise.id}
                        style={styles.exerciseItem}
                        onPress={() => handleExercisePress(exercise)}
                      >
                        <View
                          style={[
                            styles.exerciseInfo,
                            {
                              backgroundColor: 'rgba(255,255,255,0.95)',
                              shadowColor: '#000',
                              shadowOffset: {
                                width: 0,
                                height: 2,
                              },
                              shadowOpacity: 0.25,
                              shadowRadius: 3.84,
                              elevation: 5,
                            },
                          ]}
                        >
                          <View
                            style={[
                              styles.exerciseImage,
                              {
                                alignItems: 'center',
                                justifyContent: 'center',
                              },
                            ]}
                          >
                            <Dumbbell color={paperTheme.colors.primary} />
                          </View>
                          <View style={styles.exerciseDetails}>
                            <Text
                              style={[
                                styles.exerciseName,
                                { color: '#000000' },
                              ]}
                            >
                              {exercise.name}
                            </Text>
                            <Text
                              style={[
                                styles.exerciseMuscle,
                                { color: '#666666' },
                              ]}
                            >
                              {exercise.muscle}
                            </Text>
                            <View
                              style={[
                                styles.exerciseStats,
                                { backgroundColor: 'rgba(0,0,0,0.05)' },
                              ]}
                            >
                              <View style={styles.statColumn}>
                                <Text
                                  style={[
                                    styles.statLabel,
                                    { color: '#666666' },
                                  ]}
                                >
                                  Séries
                                </Text>
                                <Text
                                  style={[
                                    styles.statValue,
                                    { color: '#000000' },
                                  ]}
                                >
                                  {exercise.done.length}/{exercise.sets}
                                </Text>
                              </View>
                              <View style={styles.statColumn}>
                                <Text
                                  style={[
                                    styles.statLabel,
                                    { color: '#666666' },
                                  ]}
                                >
                                  Repetições
                                </Text>
                                <Text
                                  style={[
                                    styles.statValue,
                                    { color: '#000000' },
                                  ]}
                                >
                                  {exercise.reps}
                                </Text>
                              </View>
                            </View>
                            <View style={styles.restContainer}>
                              <Timer
                                size={14}
                                color={paperTheme.colors.onSurfaceVariant}
                              />
                              <Text
                                style={[styles.restText, { color: '#666666' }]}
                              >
                                Descanso: {exercise.rest}
                              </Text>
                            </View>
                          </View>
                          <ChevronRight
                            size={20}
                            color={paperTheme.colors.onSurfaceVariant}
                          />
                        </View>
                      </TouchableOpacity>
                    ))}
                    <Button
                      mode="contained"
                      disabled={
                        workout.completed ||
                        finishing !== null ||
                        workout.exercises.some((e) => e.next !== undefined)
                      }
                      onPress={() => conclude(workout.id)}
                      loading={finishing === workout.id}
                    >
                      {workout.completed
                        ? 'Treino concluído'
                        : 'Concluir treino'}
                    </Button>
                  </View>
                </View>
              ))
            )}
          </View>
          {more && !loading && (
            <Button onPress={() => loadWorkouts(page + 1)}>
              Treinos anteriores
            </Button>
          )}
          <MoveKitCredit />
        </View>
      </ScrollView>

      <Modal
        visible={!!selectedExercise}
        onRequestClose={() => setSelected(null)}
        animationType="slide"
        transparent
      >
        <View
          style={[
            styles.modalContainer,
            { backgroundColor: 'rgba(0,0,0,0.9)' },
          ]}
        >
          <View
            style={[
              styles.modalContent,
              { backgroundColor: paperTheme.colors.background },
            ]}
          >
            <TouchableOpacity
              style={[
                styles.closeButton,
                { backgroundColor: 'rgba(0,0,0,0.5)' },
              ]}
              onPress={() => {
                setSelected(null);
                setShowVideo(false);
              }}
            >
              <X size={24} color={paperTheme.colors.onSurface} />
            </TouchableOpacity>

            {selectedExercise && (
              <ScrollView>
                {showVideo && selectedExercise.videoId && gym ? (
                  <VideoPlayer
                    academyId={Number(gym)}
                    fileId={selectedExercise.videoId}
                    style={styles.modalVideo}
                  />
                ) : (
                  <View
                    style={[
                      styles.modalImage,
                      { alignItems: 'center', justifyContent: 'center' },
                    ]}
                  >
                    <Dumbbell size={64} color={paperTheme.colors.primary} />
                  </View>
                )}

                <View style={styles.modalBody}>
                  <Text
                    style={[
                      styles.modalTitle,
                      { color: paperTheme.colors.onSurface },
                    ]}
                  >
                    {selectedExercise.name}
                  </Text>
                  <Text
                    style={[
                      styles.modalSubtitle,
                      { color: paperTheme.colors.onSurfaceVariant },
                    ]}
                  >
                    {selectedExercise.muscle}
                  </Text>

                  <View
                    style={[
                      styles.modalStats,
                      { backgroundColor: paperTheme.colors.surface },
                    ]}
                  >
                    <View style={styles.modalStatsRow}>
                      <View style={styles.modalStatItem}>
                        <Dumbbell size={24} color={paperTheme.colors.primary} />
                        <Text
                          style={[
                            styles.modalStatValue,
                            { color: paperTheme.colors.onSurface },
                          ]}
                        >
                          {selectedExercise.sets === 1
                            ? '1 série'
                            : selectedExercise.sets + ' séries'}
                        </Text>
                        <Text
                          style={[
                            styles.modalStatLabel,
                            { color: paperTheme.colors.onSurfaceVariant },
                          ]}
                        >
                          Séries
                        </Text>
                      </View>
                      <View style={styles.modalStatItem}>
                        <Repeat size={24} color={paperTheme.colors.primary} />
                        <Text
                          style={[
                            styles.modalStatValue,
                            { color: paperTheme.colors.onSurface },
                          ]}
                        >
                          {selectedExercise.reps} repetições
                        </Text>
                        <Text
                          style={[
                            styles.modalStatLabel,
                            { color: paperTheme.colors.onSurfaceVariant },
                          ]}
                        >
                          Repetições
                        </Text>
                      </View>
                    </View>
                    <View
                      style={[
                        styles.modalRestContainer,
                        { borderTopColor: paperTheme.colors.surfaceVariant },
                      ]}
                    >
                      <Timer size={24} color={paperTheme.colors.primary} />
                      <Text
                        style={[
                          styles.modalRestValue,
                          { color: paperTheme.colors.onSurface },
                        ]}
                      >
                        {selectedExercise.rest}
                      </Text>
                      <Text
                        style={[
                          styles.modalRestLabel,
                          { color: paperTheme.colors.onSurfaceVariant },
                        ]}
                      >
                        Descanso
                      </Text>
                    </View>
                  </View>

                  {gym && (
                    <SetEntry
                      gym={gym}
                      item={selectedExercise}
                      onChange={() => reload(selectedExercise.workoutId)}
                    />
                  )}
                  {!!selectedExercise.instructions.length && (
                    <View style={styles.section}>
                      <View style={styles.sectionHeader}>
                        <Info size={20} color={paperTheme.colors.primary} />
                        <Text
                          style={[
                            styles.sectionTitle,
                            { color: paperTheme.colors.onSurface },
                          ]}
                        >
                          Instruções
                        </Text>
                      </View>
                      {selectedExercise.instructions.map(
                        (instruction, index) => (
                          <View key={index} style={styles.instructionItem}>
                            <CheckCircle2
                              size={20}
                              color={paperTheme.colors.primary}
                            />
                            <Text
                              style={[
                                styles.instructionText,
                                { color: paperTheme.colors.onSurface },
                              ]}
                            >
                              {instruction}
                            </Text>
                          </View>
                        ),
                      )}
                    </View>
                  )}

                  {!!selectedExercise.tips.length && (
                    <View style={styles.section}>
                      <View style={styles.sectionHeader}>
                        <Info size={20} color={paperTheme.colors.primary} />
                        <Text
                          style={[
                            styles.sectionTitle,
                            { color: paperTheme.colors.onSurface },
                          ]}
                        >
                          Dicas
                        </Text>
                      </View>
                      {selectedExercise.tips.map((tip, index) => (
                        <View key={index} style={styles.tipItem}>
                          <Text
                            style={[
                              styles.tipText,
                              { color: paperTheme.colors.onSurface },
                            ]}
                          >
                            • {tip}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {!!selectedExercise.videoId && (
                    <TouchableOpacity
                      style={[
                        styles.watchButton,
                        { backgroundColor: paperTheme.colors.primary },
                      ]}
                      onPress={handleWatchVideo}
                    >
                      <Play size={20} color={paperTheme.colors.onPrimary} />
                      <Text
                        style={[
                          styles.watchButtonText,
                          { color: paperTheme.colors.onPrimary },
                        ]}
                      >
                        {showVideo ? 'Ocultar Tutorial' : 'Assistir Tutorial'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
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
    flex: 1,
  },
  workoutsContainer: {
    padding: 20,
    minHeight: 200,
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
  noWorkoutsContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  noWorkoutsText: {
    fontSize: 16,
    textAlign: 'center',
  },
  workoutCard: {
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
  },
  workoutImage: {
    width: '100%',
    height: 200,
  },
  workoutOverlay: {
    ...StyleSheet.absoluteFillObject,
    height: 200,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  workoutContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  workoutName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  workoutFocus: {
    fontSize: 18,
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  exerciseCount: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  exerciseCountText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  exerciseList: {
    padding: 20,
  },
  exerciseItem: {
    marginBottom: 15,
  },
  exerciseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.95)',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  exerciseImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  exerciseDetails: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000000',
  },
  exerciseMuscle: {
    fontSize: 14,
    marginBottom: 8,
    color: '#666666',
  },
  exerciseStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    borderRadius: 8,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  statColumn: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 4,
  },
  statLabel: {
    fontSize: 11,
    marginBottom: 4,
    textAlign: 'center',
    color: '#666666',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000000',
  },
  restContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  restText: {
    fontSize: 12,
    color: '#666666',
  },
  modalContainer: {
    flex: 1,
  },
  modalContent: {
    flex: 1,
    marginTop: Platform.OS === 'ios' ? 40 : 0,
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1,
    padding: 8,
    borderRadius: 20,
  },
  modalImage: {
    width: '100%',
    height: 300,
  },
  modalVideo: {
    width: '100%',
    height: 300,
  },
  modalBody: {
    padding: 20,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 18,
    marginBottom: 20,
  },
  modalStats: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  modalStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  modalStatItem: {
    alignItems: 'center',
    flex: 1,
  },
  modalStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  modalStatLabel: {
    fontSize: 14,
  },
  modalRestContainer: {
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 16,
  },
  modalRestValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  modalRestLabel: {
    fontSize: 14,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12,
  },
  instructionText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  tipItem: {
    marginBottom: 8,
  },
  tipText: {
    fontSize: 16,
    lineHeight: 24,
  },
  watchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  watchButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
