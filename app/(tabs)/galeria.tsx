import {
  useRef,
  useState,
} from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import * as MediaLibrary from 'expo-media-library';

import {
  captureRef,
} from 'react-native-view-shot';

import ImageViewer from '@/app/components/ImageViewer';

import Button from '@/app/components/Button';

import EmojiPicker from '@/app/components/emojiPicker';

import EmojiList from '@/app/components/emojiList';

export default function Galeria() {
  const imageRef =
    useRef(null);

  const [selectedImage, setSelectedImage] =
    useState<
      string | undefined
    >(undefined);

  const [
    isEmojiPickerVisible,
    setIsEmojiPickerVisible,
  ] = useState(false);

  const [emojis, setEmojis] =
    useState<any[]>([]);

  const [
    selectedEmojiId,
    setSelectedEmojiId,
  ] = useState<
    string | null
  >(null);

  const [
    permissionResponse,
    requestPermission,
  ] =
    MediaLibrary.usePermissions();

  const pickImageAsync =
    async () => {
      const result =
        await ImagePicker.launchImageLibraryAsync(
          {
            mediaTypes: [
              'images',
            ],
            allowsEditing:
              true,
            quality: 1,
          }
        );

      if (
        !result.canceled
      ) {
        setSelectedImage(
          result.assets[0]
            .uri
        );
      }
    };

  const removeEmoji = (
    id: string
  ) => {
    setEmojis(
      (current) =>
        current.filter(
          (
            emoji
          ) =>
            emoji.id !==
            id
        )
    );

    setSelectedEmojiId(
      null
    );
  };

  const saveImage =
    async () => {
      try {
        if (
          permissionResponse?.status !==
          'granted'
        ) {
          const permission =
            await requestPermission();

          if (
            permission.status !==
            'granted'
          ) {
            Alert.alert(
              'Permissão necessária',
              'Permita acesso à galeria para salvar a imagem.'
            );

            return;
          }
        }

        const localUri =
          await captureRef(
            imageRef,
            {
              quality: 1,
              format:
                'png',
            }
          );

        await MediaLibrary.saveToLibraryAsync(
          localUri
        );

        Alert.alert(
          'Sucesso',
          'Imagem salva na galeria!'
        );
      } catch (error) {
        console.log(
          error
        );

        Alert.alert(
          'Erro',
          'Não foi possível salvar a imagem.'
        );
      }
    };

  return (
    <ScrollView
      contentContainerStyle={
        styles.container
      }
    >
      <Text
        style={
          styles.title
        }
      >
        Galeria de Fotos
      </Text>

      <Text
        style={
          styles.subtitle
        }
      >
        Compartilhe momentos
        especiais da
        Comunidade Recado
      </Text>

      <View
        style={
          styles.imageContainer
        }
      >
        <ImageViewer
          ref={imageRef}
          selectedImage={
            selectedImage
          }
          emojis={emojis}
          selectedEmojiId={
            selectedEmojiId
          }
          setSelectedEmojiId={
            setSelectedEmojiId
          }
          removeEmoji={
            removeEmoji
          }
        />
      </View>

      <Button
        theme="primary"
        label="Escolher Foto"
        onPress={
          pickImageAsync
        }
      />

      <View
        style={{
          height: 15,
        }}
      />

      <Button
        label="Adicionar Emoji"
        onPress={() =>
          setIsEmojiPickerVisible(
            true
          )
        }
      />

      <View
        style={{
          height: 15,
        }}
      />

      <Button
        label="Salvar Imagem"
        onPress={
          saveImage
        }
      />

      <EmojiPicker
        isVisible={
          isEmojiPickerVisible
        }
        onClose={() =>
          setIsEmojiPickerVisible(
            false
          )
        }
      >
        <EmojiList
          onSelect={(
            emoji
          ) => {
            setEmojis(
              (
                current
              ) => [
                ...current,
                {
                  id: Date.now().toString(),
                  source:
                    emoji,
                },
              ]
            );

            setIsEmojiPickerVisible(
              false
            );
          }}
        />
      </EmojiPicker>
    </ScrollView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flexGrow: 1,
      backgroundColor:
        '#F7FBFF',
      alignItems:
        'center',
      paddingVertical:
        30,
      paddingHorizontal:
        20,
    },

    title: {
      color:
        '#0F52BA',
      fontSize: 34,
      fontWeight:
        'bold',
      marginBottom: 10,
    },

    subtitle: {
      color:
        '#5B7FA6',
      fontSize: 16,
      textAlign:
        'center',
      marginBottom: 30,
    },

    imageContainer: {
      backgroundColor:
        '#FFFFFF',

      padding: 15,

      borderRadius: 30,

      shadowColor:
        '#000',

      shadowOffset: {
        width: 0,
        height: 3,
      },

      shadowOpacity:
        0.08,

      shadowRadius: 8,

      elevation: 6,

      marginBottom: 25,
    },
  });