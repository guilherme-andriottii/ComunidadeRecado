 import { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import ImageViewer from '@/app/components/ImageViewer';
import Button from '@/app/components/Button';

export default function Galeria() {
  const [selectedImage, setSelectedImage] =
    useState<string | undefined>(undefined);

  const pickImageAsync = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Galeria de Fotos</Text>

      <Text style={styles.subtitle}>
        Compartilhe momentos especiais da Comunidade Recado
      </Text>

      <View style={styles.imageContainer}>
        <ImageViewer selectedImage={selectedImage} />
      </View>

      <Button
        theme="primary"
        label="Escolher Foto"
        onPress={pickImageAsync}
      />

      <View style={{ height: 20 }} />

      <Button
        label="Enviar para Galeria"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F7FBFF',
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },

  title: {
    color: '#0F52BA',
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  subtitle: {
    color: '#5B7FA6',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
  },

  imageContainer: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 30,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 6,

    marginBottom: 25,
  },
});