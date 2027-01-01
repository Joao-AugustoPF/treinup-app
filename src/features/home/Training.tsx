import { Image, Pressable, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { AppText, Button, Card, Icon, State, useColors } from '@/src/ui';
import { useStudent } from '@/src/context/StudentContext';
import type { useOverview } from './useOverview';

type Section = ReturnType<typeof useOverview>['workouts'];

export function Training({ resource }: { resource: Section }) {
  const { canTrain, status } = useStudent();
  const router = useRouter();
  const c = useColors();
  const { data, failed, load } = resource;
  if (!canTrain)
    return (
      <Card style={{ gap: 10 }}>
        <Icon name="solar:calendar-bold-duotone" color={c.primary} size={30} />
        <AppText size={18} weight="bold">
          {status}
        </AppText>
        <Button
          title="Ver mensalidades"
          variant="secondary"
          onPress={() => router.push('/billing')}
        />
      </Card>
    );
  if (failed) return <State title="Treino indisponível" onRetry={load} />;
  if (!data) return <State loading title="Buscando seu treino" />;
  const { next, sessions, target, week } = data;
  const open = () => router.navigate('/workouts');
  return (
    <>
      <View
        style={{
          borderRadius: 19,
          overflow: 'hidden',
          backgroundColor: '#041637',
        }}
      >
        <Image
          source={require('@/assets/images/training.webp')}
          resizeMode="cover"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
          }}
        />
        <Svg
          width="100%"
          height="100%"
          style={{ position: 'absolute' }}
          accessible={false}
        >
          <Defs>
            <LinearGradient id="hero" x1="0%" x2="100%" y1="0%" y2="0%">
              <Stop offset="0" stopColor="#041637" stopOpacity={0.98} />
              <Stop offset="0.46" stopColor="#041637" stopOpacity={0.78} />
              <Stop offset="1" stopColor="#041637" stopOpacity={0.12} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#hero)" />
        </Svg>
        <View
          style={{
            padding: 20,
            minHeight: 204,
            alignItems: 'flex-start',
            gap: 8,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
            <Icon
              name="solar:dumbbell-large-linear"
              color="#D5EBFF"
              size={18}
            />
            <AppText
              weight="bold"
              size={11}
              color="#D5EBFF"
              style={{ letterSpacing: 1.2 }}
            >
              {next?.started ? 'EM ANDAMENTO' : 'MEUS TREINOS'}
            </AppText>
          </View>
          <View style={{ maxWidth: '78%', marginBottom: 12 }}>
            <AppText size={22} color="#FFFFFF" weight="bold" numberOfLines={2}>
              {next?.name ??
                (sessions ? 'Treino concluído' : 'Sem treino pendente')}
            </AppText>
            {next && (
              <AppText color="#E7EEFC" size={13} style={{ marginTop: 4 }}>
                {next.exercises}{' '}
                {next.exercises === 1 ? 'exercício' : 'exercícios'} ·{' '}
                {next.sets} {next.sets === 1 ? 'série' : 'séries'}
              </AppText>
            )}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={
              next
                ? () =>
                    router.navigate({
                      pathname: '/workouts',
                      params: { workout: String(next.id) },
                    })
                : open
            }
            style={({ pressed }) => ({
              minHeight: 45,
              backgroundColor: pressed ? '#DBEAFF' : 'white',
              paddingHorizontal: 14,
              paddingVertical: 10,
              borderRadius: 11,
              flexDirection: 'row',
              gap: 8,
              alignItems: 'center',
              marginTop: 'auto',
            })}
          >
            <Icon
              name={next ? 'solar:play-circle-linear' : 'solar:history-bold'}
              color="#0B284B"
              size={20}
            />
            <AppText weight="bold" color="#0B284B" style={{ flexShrink: 1 }}>
              {next
                ? next.started
                  ? 'Continuar treino'
                  : 'Iniciar treino'
                : 'Ver meus treinos'}
            </AppText>
          </Pressable>
        </View>
      </View>
      <View style={{ gap: 15 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}
        >
          <AppText weight="bold" size={18} accessibilityRole="header">
            Sua semana
          </AppText>
          <AppText size={13} color={c.sub}>
            <AppText size={13} weight="semibold">
              {sessions}
              {target ? ' de ' + target : ''}
            </AppText>{' '}
            {(target ?? sessions) === 1 ? 'treino' : 'treinos'}
          </AppText>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {week.map((day) => (
            <View
              key={day.date}
              accessible
              accessibilityLabel={
                day.label +
                ', ' +
                day.date.split('-').reverse().join('/') +
                (day.isToday ? ', hoje' : '') +
                ', ' +
                day.count +
                ' treinos concluídos'
              }
              style={{ alignItems: 'center', gap: 7, flexShrink: 1 }}
            >
              <AppText
                size={12}
                color={day.isToday ? c.primary : c.sub}
                weight={day.isToday ? 'bold' : 'medium'}
                maxFontSizeMultiplier={1.3}
              >
                {day.label}
              </AppText>
              <View
                style={{
                  minWidth: 33,
                  minHeight: 34,
                  borderRadius: 22,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: day.count
                    ? '#DCF7EC'
                    : day.isToday
                      ? '#195EC3'
                      : c.muted,
                }}
              >
                {day.count ? (
                  <Icon name="eva:checkmark-fill" size={20} color="#087550" />
                ) : (
                  <AppText
                    size={13}
                    color={day.isToday ? '#FFFFFF' : c.sub}
                    weight="semibold"
                  >
                    {day.date.slice(-2)}
                  </AppText>
                )}
              </View>
            </View>
          ))}
        </View>
      </View>
    </>
  );
}
