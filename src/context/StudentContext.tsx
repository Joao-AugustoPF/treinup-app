import { StatusBar } from 'expo-status-bar';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AppState, View } from 'react-native';
import { academyPath, collectPages, request } from '../api/client';
import type { Api } from '../api/types';
import { localDate, membershipAccess } from '../services/plan';
import { useTenant } from './TenantContext';
import { Button, Screen, State, AppText, useColors } from '../ui';

type StudentSpace = {
  academy: string;
  student: number;
  name: string;
  timezone: string;
  access: Api['PaginaAssinatura']['acesso'];
  online: boolean;
  plans: Api['Assinatura'][];
} & ReturnType<typeof membershipAccess>;

type StudentState = StudentSpace & { reload: () => Promise<void> };
const Context = createContext<StudentState | null>(null);

export function StudentProvider({ children }: { children: ReactNode }) {
  const { membership, clearSelection } = useTenant();
  const [space, setSpace] = useState<StudentSpace | null>(null);
  const [failed, setFailed] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const colors = useColors();
  const academy = membership?.academiaId;
  const student = membership?.alunoId;

  const reload = useCallback(async () => {
    if (!academy || !student) return;
    controller.current?.abort();
    const task = new AbortController();
    controller.current = task;
    const path = academyPath(academy);
    await Promise.all([
      request<Api['Academia']>(path, { signal: task.signal }),
      collectPages<Api['PaginaAssinatura']>(
        path + '/alunos/' + student + '/assinaturas',
        task.signal,
      ),
    ])
      .then(([info, plans]) => {
        if (task.signal.aborted) return;
        setSpace({
          academy: String(academy),
          student,
          name: info.nome,
          timezone: info.fuso,
          plans: plans.items,
          access: plans.acesso,
          online: plans.pagamentoOnline,
          ...membershipAccess(
            plans.items,
            localDate(new Date(), info.fuso),
            plans.acesso,
          ),
        });
        setFailed(false);
      })
      .catch(() => {
        if (!task.signal.aborted) setFailed(true);
      });
  }, [academy, student]);

  useEffect(() => {
    if (!student) return;
    void reload();
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'active') void reload();
    });
    const timer = setInterval(() => {
      if (AppState.currentState === 'active') void reload();
    }, 120_000);
    return () => {
      controller.current?.abort();
      listener.remove();
      clearInterval(timer);
    };
  }, [student, reload]);

  if (!academy || !student) return children;
  if (!space || space.academy !== String(academy) || space.student !== student)
    return (
      <Screen style={{ justifyContent: 'center' }}>
        <StatusBar style={colors.statusBarStyle} />
        {failed ? (
          <>
            <State
              title="Não foi possível abrir seu espaço"
              message="Confira sua conexão ou escolha outro vínculo."
              onRetry={() => {
                setFailed(false);
                void reload();
              }}
            />
            <Button
              title="Meus espaços"
              variant="ghost"
              onPress={clearSelection}
            />
          </>
        ) : (
          <State loading title="Abrindo seu espaço" />
        )}
      </Screen>
    );
  return (
    <Context.Provider
      value={{
        ...space,
        canTrain: !failed && space.canTrain,
        online: !failed && space.online,
        status: failed ? 'Acesso não confirmado' : space.status,
        reload,
      }}
    >
      {failed && (
        <View style={{ backgroundColor: colors.soft, padding: 12 }}>
          <AppText accessibilityRole="alert" color={colors.text}>
            Falha ao atualizar a matrícula.
          </AppText>
          <Button title="Tentar novamente" onPress={reload} variant="ghost" />
        </View>
      )}
      {children}
    </Context.Provider>
  );
}

export function useStudent() {
  const student = useContext(Context);
  if (!student) throw new Error('Esta tela requer um vínculo de aluno.');
  return student;
}
