import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Avatar } from '@/src/components/Avatar';
import type { Trainer } from '@/src/services/schedule';
import {
  AppText,
  Button,
  Icon,
  IconButton,
  State,
  font,
  useColors,
} from '@/src/ui';
import { attendanceDays, matchingTrainers } from './evaluationOptions';

function Specialties({
  trainer,
  compact,
}: {
  trainer: Trainer;
  compact?: boolean;
}) {
  const c = useColors();
  const { specialties } = trainer;
  if (!specialties.length) {
    return (
      <AppText color={c.sub} size={13} numberOfLines={2}>
        {compact && trainer.bio ? trainer.bio : 'Avaliação física'}
      </AppText>
    );
  }
  return (
    <View style={styles.tags}>
      {(compact ? specialties.slice(0, 2) : specialties).map((label, i) => (
        <View key={i} style={[styles.tag, { backgroundColor: c.soft }]}>
          <AppText
            weight="semibold"
            color={c.primary}
            size={12}
            numberOfLines={compact ? 2 : undefined}
          >
            {label}
          </AppText>
        </View>
      ))}
      {compact && specialties.length > 2 && (
        <AppText size={12} weight="semibold" color={c.sub}>
          +{specialties.length - 2}
        </AppText>
      )}
    </View>
  );
}

function TrainerRow({
  trainer,
  choose,
}: {
  trainer: Trainer;
  choose: () => void;
}) {
  const c = useColors();
  const days = attendanceDays(trainer.weekdays);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[trainer.name, ...trainer.specialties, days]
        .filter(Boolean)
        .join(', ')}
      accessibilityHint="Ver perfil e horários para avaliação"
      onPress={choose}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: pressed ? c.muted : c.surface,
          borderColor: pressed ? c.primary : c.line,
        },
      ]}
    >
      <Avatar photo={trainer.photo} name={trainer.name} size={68} />
      <View style={styles.details}>
        <AppText weight="bold" size={16}>
          {trainer.name}
        </AppText>
        <Specialties trainer={trainer} compact />
        {!!days && (
          <View style={styles.week}>
            <Icon name="solar:calendar-bold-duotone" color={c.sub} size={16} />
            <AppText size={13} color={c.sub} style={styles.flex}>
              {days}
            </AppText>
          </View>
        )}
      </View>
      <Icon name="solar:alt-arrow-right-linear" color={c.sub} size={18} />
    </Pressable>
  );
}

export function TrainerDirectory({
  trainers,
  choose,
}: {
  trainers: Trainer[];
  choose: (trainer: Trainer) => void;
}) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const c = useColors();
  const active = matchingTrainers(trainers, '');
  const visible = query.trim() ? matchingTrainers(active, query) : active;
  if (!active.length)
    return (
      <State
        icon="solar:calendar-bold-duotone"
        title="Sem profissionais com agenda aberta"
        message="Consulte a equipe da academia."
      />
    );
  return (
    <View style={styles.list}>
      <AppText size={19} weight="bold" accessibilityRole="header">
        Escolha o profissional
      </AppText>
      {(active.length > 1 || !!query) && (
        <View
          style={[
            styles.search,
            {
              backgroundColor: c.muted,
              borderColor: focused ? c.primary : c.muted,
            },
          ]}
        >
          <Icon name="solar:magnifier-linear" color={c.sub} size={20} />
          <TextInput
            accessibilityLabel="Buscar por nome ou especialidade"
            placeholder="Nome ou especialidade"
            value={query}
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setQuery}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            returnKeyType="search"
            placeholderTextColor={c.sub}
            style={[styles.input, { color: c.text }]}
          />
          {!!query && (
            <IconButton
              name="solar:close-circle-bold"
              label="Limpar busca"
              color={c.sub}
              onPress={() => setQuery('')}
            />
          )}
        </View>
      )}
      {!visible.length && (
        <State
          title="Nenhum profissional encontrado"
          message="Tente outro nome ou especialidade."
        />
      )}
      {visible.map((trainer) => (
        <TrainerRow
          key={trainer.id}
          trainer={trainer}
          choose={() => choose(trainer)}
        />
      ))}
    </View>
  );
}

export function TrainerProfile({ trainer }: { trainer: Trainer }) {
  const c = useColors();
  const [expanded, setExpanded] = useState(false);
  const long =
    (trainer.bio?.length ?? 0) > 160 ||
    trainer.credentials.length > 0 ||
    trainer.specialties.length > 3;
  return (
    <View style={[styles.profile, { backgroundColor: c.muted }]}>
      <View style={styles.identity}>
        <Avatar name={trainer.name} photo={trainer.photo} size={76} />
        <View style={styles.details}>
          <AppText size={19} weight="bold">
            {trainer.name}
          </AppText>
          <Specialties
            trainer={trainer}
            compact={!expanded && trainer.specialties.length > 3}
          />
        </View>
      </View>
      {!!trainer.bio && (
        <AppText
          color={c.sub}
          numberOfLines={long && !expanded ? 3 : undefined}
        >
          {trainer.bio}
        </AppText>
      )}
      {expanded && trainer.credentials.length > 0 && (
        <View style={{ gap: 4 }}>
          <AppText weight="semibold">Certificações</AppText>
          {trainer.credentials.map((name, i) => (
            <AppText key={i} color={c.sub}>
              {name}
            </AppText>
          ))}
        </View>
      )}
      {long && (
        <Button
          title={expanded ? 'Recolher perfil' : 'Ver perfil completo'}
          variant="ghost"
          style={{ alignSelf: 'flex-start' }}
          onPress={() => setExpanded(!expanded)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 12 },
  flex: { flex: 1 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 12,
    borderRadius: 13,
    gap: 9,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    minHeight: 46,
    fontSize: 15,
    fontFamily: font.regular,
    paddingVertical: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  profile: { padding: 16, borderRadius: 18, gap: 12 },
  details: { flex: 1, gap: 7, minWidth: 0 },
  tags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexWrap: 'wrap',
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
    maxWidth: '100%',
  },
  week: { flexDirection: 'row', alignItems: 'center', gap: 5 },
});
