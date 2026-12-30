import { useProfile } from '@/src/context/ProfileContext';
import { useTenant } from '../context/TenantContext';
import { uploadImage as storeImage } from '../services/files';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalization } from '../context/LocalizationContext';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes

interface ImageUploaderProps {
  size?: number;
  borderColor?: string;
  iconColor?: string;
  image?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  size = 100,
  borderColor = '#fff',
  iconColor = '#fff',
  image,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const { membership } = useTenant();
  const { updateProfile } = useProfile();
  const { t } = useLocalization();

  const checkFileSize = (fileSize: number) => {
    if (fileSize > MAX_FILE_SIZE) {
      Alert.alert('Imagem muito grande', 'Escolha uma imagem de até 5 MB.');
      return false;
    }
    return true;
  };

  const uploadImage = async (asset: ImagePicker.ImagePickerAsset) => {
    if (!membership || !checkFileSize(asset.fileSize ?? 0)) return;
    try {
      setIsUploading(true);
      const fotoId = await storeImage(membership.academiaId, asset.uri);
      await updateProfile({ fotoId });
    } catch {
      Alert.alert('Erro', 'Falha ao enviar a imagem. Tente novamente.');
    } finally {
      setIsUploading(false);
    }
  };

  const takePhoto = async () => {
    if (
      Platform.OS !== 'web' &&
      !(await ImagePicker.requestCameraPermissionsAsync()).granted
    ) {
      Alert.alert(
        'Câmera indisponível',
        'Autorize o uso da câmera para tirar uma foto.',
      );
      return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0].uri) {
        await uploadImage(result.assets[0]);
      }
    } catch {
      Alert.alert('Erro', 'Não foi possível tirar a foto.');
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0].uri) {
        await uploadImage(result.assets[0]);
      }
    } catch {
      Alert.alert('Erro', 'Não foi possível escolher a foto.');
    }
  };

  const removePhoto = async () => {
    try {
      setIsUploading(true);
      await updateProfile({ fotoId: null });
    } catch {
      Alert.alert('Erro', 'Não foi possível remover a foto.');
    } finally {
      setIsUploading(false);
    }
  };

  const showUploadOptions = () => {
    const options = [
      {
        text: t('takePhoto'),
        onPress: async () => await takePhoto(),
      },
      {
        text: t('chooseFromGallery'),
        onPress: async () => await pickImage(),
      },
    ];

    // Only show remove option if there's an existing image
    if (image) {
      options.push({
        text: t('removePhoto'),
        onPress: async () => {
          Alert.alert(t('removePhoto'), t('removePhotoConfirmation'), [
            {
              text: t('cancel'),
              style: 'cancel',
            },
            {
              text: t('remove'),
              style: 'destructive',
              onPress: async () => await removePhoto(),
            },
          ]);
        },
      });
    }

    options.push({
      text: t('cancel'),
      onPress: async () => Promise.resolve(),
    });

    Alert.alert(t('uploadPhoto'), t('chooseAnOption'), options, {
      cancelable: true,
    });
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          width: size,
          height: size,
        },
      ]}
      onPress={showUploadOptions}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      disabled={isUploading}
    >
      {image && (
        <Image
          source={{ uri: image }}
          style={[
            styles.image,
            {
              width: size,
              height: size,
              opacity: isPressed ? 0.7 : 1,
            },
          ]}
        />
      )}
      {isUploading ? (
        <View style={[styles.overlay, { width: size, height: size }]}>
          <ActivityIndicator color={iconColor} />
        </View>
      ) : (
        <View
          style={[
            styles.overlay,
            {
              width: size,
              height: size,
              opacity: isPressed ? 1 : image ? 0 : 1,
            },
          ]}
        >
          <Ionicons name="camera" size={size * 0.4} color={iconColor} />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 50,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: 'rgba(255,20,147,0.7)',
  },
  image: {
    borderRadius: 50,
  },
  overlay: {
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
  },
});

export default ImageUploader;
