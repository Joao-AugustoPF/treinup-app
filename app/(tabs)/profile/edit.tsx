import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useProfile } from '@/src/context/ProfileContext';
import { ImageUploader } from '@/src/components/ImageUploader';
import {
  birth,
  cep,
  digits,
  isoBirth,
  lookupCep,
  phone,
} from '@/src/features/profile/format';
import {
  AppText,
  Button,
  Card,
  Field,
  Header,
  Screen,
  State,
  useColors,
} from '@/src/ui';

export default function EditProfile() {
  const router = useRouter();
  const { profile, loading, error, refreshProfile } = useProfile();
  if (loading || error || !profile)
    return (
      <Screen>
        <Header title="Editar perfil" onBack={() => router.back()} />
        <State
          title={loading ? 'Carregando perfil' : 'Perfil indisponível'}
          loading={loading}
          message={error ?? undefined}
          onRetry={() => void refreshProfile()}
        />
      </Screen>
    );
  return <EditForm key={profile.tenantId + ':' + profile.id} />;
}

function EditForm() {
  const router = useRouter();
  const c = useColors();
  const { profile, updateProfile } = useProfile();
  const [form, setForm] = useState(() => ({
    name: profile?.displayName ?? '',
    phone: phone(profile?.phoneNumber ?? ''),
    birth: birth(profile?.birthDate ?? ''),
    cep: cep(profile?.addressZip ?? ''),
    street: profile?.addressStreet ?? '',
    number: profile?.addressNumber ?? '',
    complement: profile?.addressComplement ?? '',
    district: profile?.district ?? '',
    city: profile?.addressCity ?? '',
    state: profile?.addressState ?? '',
  }));
  const [busy, setBusy] = useState(false);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [searching, setSearching] = useState(false);
  const [message, setMessage] = useState('');
  const lookup = useRef<AbortController | null>(null);
  useEffect(() => () => lookup.current?.abort(), []);
  function change(key: keyof typeof form, value: string) {
    if (['cep', 'street', 'district', 'city', 'state'].includes(key)) {
      lookup.current?.abort();
      setSearching(false);
    }
    setMessage('');
    setForm((old) => ({ ...old, [key]: value }));
  }
  async function findAddress() {
    lookup.current?.abort();
    const controller = new AbortController();
    lookup.current = controller;
    setSearching(true);
    setMessage('');
    try {
      const result = await lookupCep(form.cep, controller.signal);
      if (!controller.signal.aborted)
        setForm((old) => ({
          ...old,
          street: result.street || old.street,
          district: result.district || old.district,
          city: result.city,
          state: result.state,
        }));
    } catch (e) {
      if (!controller.signal.aborted)
        setMessage(e instanceof Error ? e.message : 'Falha na consulta.');
    } finally {
      if (!controller.signal.aborted) setSearching(false);
    }
  }
  async function save() {
    if (busy || searching || photoBusy) return;
    if (!form.name.trim()) {
      setMessage('Informe seu nome.');
      return;
    }
    if (form.phone && ![10, 11].includes(digits(form.phone).length)) {
      setMessage('Informe um telefone com DDD.');
      return;
    }
    if (!form.phone && profile?.phoneNumber) {
      setMessage(
        'Para remover o telefone cadastrado, procure a equipe do espaço.',
      );
      return;
    }
    const date = isoBirth(form.birth);
    if (form.birth && !date) {
      setMessage('Informe uma data de nascimento válida.');
      return;
    }
    if (form.cep && digits(form.cep).length !== 8) {
      setMessage('Informe um CEP com 8 dígitos.');
      return;
    }
    if (form.state && !/^[A-Z]{2}$/.test(form.state)) {
      setMessage('Informe a sigla do estado.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      await updateProfile({
        nome: form.name.trim(),
        ...(form.phone ? { telefone: digits(form.phone) } : {}),
        ...(date ? { dataNascimento: date } : {}),
        endereco: {
          logradouro: form.street.trim(),
          numero: form.number.trim(),
          complemento: form.complement.trim(),
          bairro: form.district.trim(),
          cidade: form.city.trim(),
          estado: form.state,
          cep: digits(form.cep),
        },
      });
      router.back();
    } catch {
      setMessage('Não foi possível salvar o perfil. Tente novamente.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <Screen>
      <Header title="Editar perfil" onBack={() => router.back()} />
      <Card style={{ gap: 12 }}>
        <ImageUploader
          image={profile?.photoURL}
          hasPhoto={Boolean(profile?.photoId)}
          onBusyChange={setPhotoBusy}
        />
        {profile?.photoUnavailable && (
          <AppText color={c.danger}>
            Não foi possível carregar a foto cadastrada. Volte ao perfil e
            recarregue.
          </AppText>
        )}
      </Card>
      <Card style={{ gap: 16 }}>
        <AppText weight="bold" size={18}>
          Dados pessoais
        </AppText>
        <Field
          label="Nome"
          value={form.name}
          onChangeText={(v) => change('name', v)}
        />
        <Field
          label="Telefone"
          value={form.phone}
          keyboardType="phone-pad"
          onChangeText={(v) => change('phone', phone(v))}
        />
        <Field
          label="Nascimento"
          value={form.birth}
          placeholder="DD/MM/AAAA"
          keyboardType="number-pad"
          onChangeText={(v) => change('birth', birth(v))}
        />
      </Card>
      <Card style={{ gap: 16 }}>
        <AppText weight="bold" size={18}>
          Endereço
        </AppText>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'flex-end',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <View style={{ flex: 1, minWidth: 124 }}>
            <Field
              label="CEP"
              value={form.cep}
              keyboardType="number-pad"
              onChangeText={(v) => change('cep', cep(v))}
            />
          </View>
          <Button
            title="Buscar CEP"
            variant="secondary"
            style={{ minHeight: 50 }}
            loading={searching}
            disabled={digits(form.cep).length !== 8 || busy}
            onPress={() => void findAddress()}
          />
        </View>
        <Field
          label="Rua"
          value={form.street}
          onChangeText={(v) => change('street', v)}
        />
        <Field
          label="Número"
          value={form.number}
          onChangeText={(v) => change('number', v)}
        />
        <Field
          label="Complemento"
          value={form.complement}
          onChangeText={(v) => change('complement', v)}
        />
        <Field
          label="Bairro"
          value={form.district}
          onChangeText={(v) => change('district', v)}
        />
        <Field
          label="Cidade"
          value={form.city}
          onChangeText={(v) => change('city', v)}
        />
        <Field
          label="Estado"
          value={form.state}
          maxLength={2}
          autoCapitalize="characters"
          onChangeText={(v) => change('state', v.toUpperCase())}
        />
      </Card>
      {message ? (
        <AppText color={c.danger} accessibilityRole="alert">
          {message}
        </AppText>
      ) : null}
      <Button
        title="Salvar alterações"
        loading={busy}
        disabled={searching || photoBusy}
        onPress={() => void save()}
      />
    </Screen>
  );
}
