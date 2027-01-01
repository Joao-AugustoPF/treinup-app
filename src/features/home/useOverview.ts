import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'expo-router';
import { academyPath, pages, request } from '@/src/api/client';
import type { Api, Page } from '@/src/api/types';
import { useStudent } from '@/src/context/StudentContext';
import { useProfile } from '@/src/context/ProfileContext';
import { localDate } from '@/src/services/plan';
import { priorityWorkout, upcoming, weekDays } from './summary';

async function training(
  academy: string,
  student: number,
  timezone: string,
  signal: AbortSignal,
) {
  const path = academyPath(academy);
  const list = await pages<Api['ResumoTreino']>(
    path + '/alunos/' + student + '/treinos',
    signal,
  );
  const current = priorityWorkout(list);
  const completed = list.flatMap((w) =>
    w.concluidoEm ? [localDate(new Date(w.concluidoEm), timezone)] : [],
  );
  const week = weekDays(localDate(new Date(), timezone), completed);
  const detail = current
    ? await request<Api['Treino']>(path + '/treinos/' + current.id, { signal })
    : null;
  if (detail && detail.alunoId !== student)
    throw new Error('Treino indisponível.');
  return {
    week,
    target: (current ?? list[0])?.frequenciaSemanal,
    sessions: week.reduce((total, d) => total + d.count, 0),
    next:
      current && detail
        ? {
            id: current.id,
            name: current.nome,
            exercises: detail.exercicios.length,
            sets: detail.exercicios.reduce((n, item) => n + item.series, 0),
            started: current.status === 'em_andamento',
          }
        : null,
  };
}

type Resource<T> = { data?: T; failed: boolean; loading: boolean };
function useSection<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  enabled = true,
) {
  const visible = usePathname() === '/';
  const [state, setState] = useState<Resource<T>>({
    loading: true,
    failed: false,
  });
  const current = useRef<AbortController | null>(null);
  const load = useCallback(() => {
    current.current?.abort();
    if (!enabled) return;
    const controller = new AbortController();
    current.current = controller;
    return fetcher(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted)
          setState({ data, loading: false, failed: false });
      },
      () => {
        if (!controller.signal.aborted)
          setState({ failed: true, loading: false });
      },
    );
  }, [fetcher, enabled]);
  useEffect(() => {
    if (!visible) return;
    void load();
    return () => current.current?.abort();
  }, [load, visible]);
  function refresh() {
    setState((s) => ({ ...s, failed: false, loading: true }));
    return load();
  }
  return { ...state, load: refresh };
}

export function useOverview() {
  const { academy, student, timezone, canTrain, reload } = useStudent();
  const { profile } = useProfile();
  const showTrain = profile?.privacy.showWorkouts ?? true;
  const classes = profile?.privacy.showClasses ?? true;
  const evaluation = profile?.privacy.showEvaluation ?? true;
  const path = academyPath(academy);
  const workouts = useSection(
    useCallback(
      (signal: AbortSignal) => training(academy, student, timezone, signal),
      [academy, student, timezone],
    ),
    showTrain && canTrain,
  );
  const booking = useSection(
    useCallback(
      async (signal: AbortSignal) => {
        const [reservations, events] = await Promise.all([
          classes
            ? pages<Api['MinhaReserva']>(
                path + '/minhas-reservas?cancelada=false',
                signal,
              )
            : [],
          evaluation
            ? pages<Api['Avaliacao']>(
                path + '/alunos/' + student + '/avaliacoes',
                signal,
              )
            : [],
        ]);
        return upcoming(reservations, events, Date.now());
      },
      [classes, evaluation, path, student],
    ),
    classes || evaluation,
  );
  const posts = useSection(
    useCallback(
      async (signal: AbortSignal) => {
        const feed = await request<Page<Api['Publicacao']>>(
          path + '/comunidade/publicacoes?pageSize=1&page=0',
          { signal },
        );
        return feed.total;
      },
      [path],
    ),
  );
  const screening = useSection(
    useCallback(
      async (signal: AbortSignal) => {
        const stage = await request<Api['EtapaTriagem']>(
          path + '/minha-triagem',
          { signal },
        );
        return stage.estado === 'aberta';
      },
      [path],
    ),
    showTrain,
  );
  const [refreshing, setRefreshing] = useState(false);
  const refresh = async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        reload(),
        workouts.load(),
        booking.load(),
        posts.load(),
        screening.load(),
      ]);
    } finally {
      setRefreshing(false);
    }
  };
  return {
    workouts,
    booking,
    posts,
    screening,
    showTrain,
    showAgenda: classes || evaluation,
    refresh,
    refreshing,
  };
}
