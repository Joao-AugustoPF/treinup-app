import { useState } from 'react';
import { Image, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useTenant } from '@/src/context/TenantContext';
import { useProfile } from '@/src/context/ProfileContext';
import { uploadImage } from '@/src/services/files';
import { AppText, Button, Icon, useColors } from '@/src/ui';

export function ImageUploader({
  image,
  hasPhoto = Boolean(image),
  onBusyChange,
}: {
  image?: string | null;
  hasPhoto?: boolean;
  onBusyChange?: (busy: boolean) => void;
}) {
  const c = useColors();
  const { membership } = useTenant();
  const { updateProfile } = useProfile();
  const [busy, setBusy] = useState(false);
  const [options, setOptions] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [message, setMessage] = useState('');
  async function choose(camera: boolean) {
    if (!membership || busy) return;
    setBusy(true);
    onBusyChange?.(true);
    setMessage('');
    try {
      if (
        camera &&
        !(await ImagePicker.requestCameraPermissionsAsync()).granted
      ) {
        setMessage('Autorize a câmera nas configurações do aparelho.');
        return;
      }
      const settings: ImagePicker.ImagePickerOptions = {
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      };
      const result = camera
        ? await ImagePicker.launchCameraAsync(settings)
        : await ImagePicker.launchImageLibraryAsync(settings);
      if (result.canceled || !result.assets[0]) return;
      if ((result.assets[0].fileSize ?? 0) > 10 * 1024 * 1024) {
        setMessage('Escolha uma imagem de até 10 MB.');
        return;
      }
      const id = await uploadImage(membership.academiaId, result.assets[0].uri);
      await updateProfile({ fotoId: id });
      setOptions(false);
      setMessage('Foto atualizada.');
    } catch {
      setMessage(
        'Não foi possível enviar a foto. Confira o tamanho e tente novamente.',
      );
    } finally {
      setBusy(false);
      onBusyChange?.(false);
    }
  }
  async function remove() {
    if (busy) return;
    setBusy(true);
    onBusyChange?.(true);
    setMessage('');
    try {
      await updateProfile({ fotoId: null });
      setOptions(false);
      setConfirmRemove(false);
      setMessage('Foto removida.');
    } catch {
      setMessage('Não foi possível remover a foto.');
    } finally {
      setBusy(false);
      onBusyChange?.(false);
    }
  }
  return (
    <View style={{ gap: 12 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        {image ? (
          <Image
            source={{ uri: image }}
            accessibilityLabel="Foto de perfil"
            style={{ width: 68, height: 68, borderRadius: 34 }}
          />
        ) : (
          <View
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: c.soft,
            }}
          >
            <Icon name="solar:user-bold-duotone" size={32} color={c.primary} />
          </View>
        )}
        <Button
          title={
            options
              ? 'Fechar opções'
              : hasPhoto
                ? 'Alterar foto'
                : 'Adicionar foto'
          }
          icon={options ? 'solar:close-linear' : 'solar:camera-bold'}
          variant="secondary"
          onPress={() => {
            setConfirmRemove(false);
            setOptions(!options);
          }}
          disabled={busy}
        />
      </View>
      {options && (
        <>
          <Button
            title="Escolher da galeria"
            icon="solar:gallery-edit-linear"
            onPress={() => void choose(false)}
            disabled={busy}
          />
          <Button
            title="Tirar foto"
            icon="solar:camera-bold"
            variant="secondary"
            onPress={() => void choose(true)}
            disabled={busy}
          />
          {hasPhoto &&
            (confirmRemove ? (
              <>
                <Button
                  title="Confirmar remoção"
                  variant="danger"
                  onPress={() => void remove()}
                  disabled={busy}
                />
                <Button
                  title="Cancelar remoção"
                  variant="ghost"
                  onPress={() => setConfirmRemove(false)}
                  disabled={busy}
                />
              </>
            ) : (
              <Button
                title="Remover foto"
                variant="danger"
                onPress={() => setConfirmRemove(true)}
                disabled={busy}
              />
            ))}
        </>
      )}
      {message ? <AppText color={c.sub}>{message}</AppText> : null}
    </View>
  );
}
