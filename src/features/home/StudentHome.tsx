import { unreadLabel } from '@/src/services/inboxPage';
import { Image, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useNotifications } from '@/src/context/NotificationContext';
import { useProfile } from '@/src/context/ProfileContext';
import { useStudent } from '@/src/context/StudentContext';
import {
  AppText,
  Brand,
  Card,
  Icon,
  IconButton,
  Screen,
  State,
  useColors,
} from '@/src/ui';
import { Training } from './Training';
import { useOverview } from './useOverview';

function Greeting() {
  const router = useRouter();
  const { profile } = useProfile();
  const { name, timezone } = useStudent();
  const { unreadCount } = useNotifications();
  const c = useColors();
  const displayName = profile?.displayName?.trim() ?? '';
  const first =
    displayName === 'Minha conta' ? '' : displayName.split(/\s+/)[0];
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toLocaleUpperCase('pt-BR');
  const hour = Number(
    new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      hourCycle: 'h23',
      timeZone: timezone,
    }).format(new Date()),
  );
  const greeting =
    hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  return (
    <View style={{ gap: 12 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 11,
          paddingBottom: 7,
        }}
      >
        <Brand />
        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
          {profile?.preferences.showNotificationIcon !== false && (
            <View>
              <IconButton
                name="solar:bell-bing-bold-duotone"
                label={
                  unreadCount ? 'Avisos não lidos, ' + unreadCount : 'Avisos'
                }
                color={c.sub}
                onPress={() => router.push('/notifications')}
              />
              {unreadCount > 0 && (
                <View
                  pointerEvents="none"
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: -2,
                    minWidth: 21,
                    minHeight: 21,
                    paddingHorizontal: 4,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 12,
                    borderColor: c.bg,
                    borderWidth: 2,
                    backgroundColor: '#195EC3',
                  }}
                >
                  <AppText
                    accessible={false}
                    color="#FFFFFF"
                    weight="bold"
                    size={11}
                    maxFontSizeMultiplier={1.25}
                  >
                    {unreadLabel(unreadCount)}
                  </AppText>
                </View>
              )}
            </View>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir perfil"
            onPress={() => router.navigate('/profile')}
            style={{
              minWidth: 44,
              minHeight: 44,
              justifyContent: 'center',
              alignItems: 'flex-end',
            }}
          >
            {profile?.photoURL ? (
              <Image
                source={{ uri: profile.photoURL }}
                style={{ width: 36, height: 36, borderRadius: 19 }}
              />
            ) : (
              <View
                style={{
                  backgroundColor: c.soft,
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: 19,
                }}
              >
                {initials ? (
                  <AppText weight="bold" size={13} color={c.primary}>
                    {initials}
                  </AppText>
                ) : (
                  <Icon name="solar:user-bold-duotone" color={c.primary} />
                )}
              </View>
            )}
          </Pressable>
        </View>
      </View>
      <View>
        <AppText accessibilityRole="header" weight="bold" size={26}>
          {greeting}
          {first ? ', ' + first : ''}!
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Trocar de espaço, ' + name}
          onPress={() => router.push('/academias')}
          style={{
            flexDirection: 'row',
            minHeight: 32,
            alignItems: 'center',
            gap: 6,
          }}
          hitSlop={6}
        >
          <AppText
            color={c.sub}
            weight="medium"
            size={13}
            numberOfLines={1}
            style={{ flexShrink: 1 }}
          >
            {name}
          </AppText>
          <Icon name="solar:alt-arrow-down-linear" size={14} color={c.sub} />
        </Pressable>
      </View>
    </View>
  );
}

function NextEvent({
  booking,
}: {
  booking: ReturnType<typeof useOverview>['booking'];
}) {
  const c = useColors();
  const router = useRouter();
  const { timezone } = useStudent();
  const item = booking.data;
  const format = (options: Intl.DateTimeFormatOptions) =>
    item
      ? new Date(item.start).toLocaleString('pt-BR', {
          ...options,
          timeZone: timezone,
        })
      : '';
  const open = () =>
    router.navigate({
      pathname: '/classes',
      params: {
        section: item?.type === 'evaluation' ? 'evaluations' : 'classes',
      },
    });
  return (
    <View style={{ gap: 6 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <AppText
          size={18}
          weight="bold"
          accessibilityRole="header"
          style={{ flexShrink: 1 }}
        >
          {item?.type === 'class'
            ? 'Próxima aula'
            : item
              ? 'Próxima avaliação'
              : 'Agenda'}
        </AppText>
        <Pressable
          accessibilityRole="button"
          onPress={open}
          style={{ minHeight: 42, justifyContent: 'center' }}
        >
          <AppText weight="semibold" color={c.primary} size={13}>
            Ver agenda
          </AppText>
        </Pressable>
      </View>
      {booking.failed ? (
        <State title="Agenda indisponível" onRetry={booking.load} />
      ) : booking.loading && !item ? (
        <State title="Consultando agenda" loading />
      ) : (
        <Pressable accessibilityRole="button" onPress={open}>
          <Card style={{ flexDirection: 'row', gap: 11, alignItems: 'center' }}>
            <View
              style={{
                backgroundColor: c.soft,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 12,
                width: 48,
                minHeight: 48,
              }}
            >
              {item ? (
                <>
                  <AppText color={c.primary} size={18} weight="bold">
                    {format({ day: '2-digit' })}
                  </AppText>
                  <AppText color={c.primary} size={10} weight="bold">
                    {format({ month: 'short' }).replace('.', '').toUpperCase()}
                  </AppText>
                </>
              ) : (
                <Icon
                  name="solar:calendar-bold-duotone"
                  color={c.primary}
                  size={25}
                />
              )}
            </View>
            <View style={{ flex: 1, gap: 3 }}>
              <AppText weight="semibold" size={15}>
                {item?.name ?? 'Nenhum horário reservado'}
              </AppText>
              <AppText color={c.sub} size={13}>
                {item
                  ? [
                      format({ hour: '2-digit', minute: '2-digit' }),
                      item.location,
                    ]
                      .filter(Boolean)
                      .join(' · ')
                  : 'Consultar horários'}
              </AppText>
            </View>
            {item ? (
              <View
                style={{
                  backgroundColor: '#DFF8EC',
                  padding: 6,
                  borderRadius: 7,
                }}
              >
                <AppText weight="semibold" size={11} color="#087550">
                  {item.type === 'evaluation' ? 'Agendada' : 'Reservada'}
                </AppText>
              </View>
            ) : (
              <Icon
                name="solar:alt-arrow-right-linear"
                size={18}
                color={c.sub}
              />
            )}
          </Card>
        </Pressable>
      )}
    </View>
  );
}

export default function StudentHome() {
  const c = useColors();
  const router = useRouter();
  const {
    workouts,
    booking,
    posts,
    screening,
    showTrain,
    showAgenda,
    refresh,
    refreshing,
  } = useOverview();
  const { error, refreshProfile } = useProfile();
  return (
    <Screen onRefresh={refresh} refreshing={refreshing} style={{ gap: 22 }}>
      <Greeting />
      {error && <State title={error} onRetry={refreshProfile} />}
      {showTrain && screening.data && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Responder à triagem de treino"
          onPress={() => router.push('/screening')}
        >
          <Card
            style={{
              backgroundColor: c.soft,
              borderColor: c.soft,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Icon
              name="solar:clipboard-check-bold-duotone"
              color={c.primary}
              size={30}
            />
            <View style={{ flex: 1, gap: 2 }}>
              <AppText weight="bold" size={16}>
                Triagem de treino
              </AppText>
              <AppText color={c.primary} weight="semibold">
                Responder ficha
              </AppText>
            </View>
            <Icon
              name="solar:alt-arrow-right-linear"
              color={c.primary}
              size={20}
            />
          </Card>
        </Pressable>
      )}
      {showTrain && <Training resource={workouts} />}
      {showAgenda && <NextEvent booking={booking} />}
      <Pressable
        accessibilityRole="button"
        onPress={() => router.navigate('/community')}
        style={{
          flexDirection: 'row',
          gap: 12,
          alignItems: 'center',
          paddingHorizontal: 4,
          minHeight: 54,
        }}
      >
        <View
          style={{
            height: 44,
            width: 44,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: c.muted,
            borderRadius: 12,
          }}
        >
          <Icon
            name="solar:users-group-rounded-bold-duotone"
            color={c.sub}
            size={25}
          />
        </View>
        <View style={{ flex: 1 }}>
          <AppText weight="semibold" size={15}>
            Comunidade
          </AppText>
          <AppText color={c.sub} size={13}>
            {posts.failed
              ? 'Não foi possível consultar o mural'
              : posts.data
                ? posts.data +
                  (posts.data === 1 ? ' publicação' : ' publicações')
                : 'Ver mural e treinadores'}
          </AppText>
        </View>
        <Icon name="solar:alt-arrow-right-linear" color={c.sub} size={18} />
      </Pressable>
    </Screen>
  );
}
