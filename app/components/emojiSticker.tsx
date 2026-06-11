import React from 'react';

import {
  Image,
  Pressable,
  Text,
  StyleSheet,
  View,
} from 'react-native';

import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

type Props = {
  id: string;
  source: any;
  selected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function EmojiSticker({
  id,
  source,
  selected,
  onSelect,
  onDelete,
}: Props) {
  const translateX =
    useSharedValue(100);

  const translateY =
    useSharedValue(100);

  const scale =
    useSharedValue(1);

  const rotation =
    useSharedValue(0);

  const startX =
    useSharedValue(0);

  const startY =
    useSharedValue(0);

  const startScale =
    useSharedValue(1);

  const startRotation =
    useSharedValue(0);

  const isZoomed =
    useSharedValue(false);

  // DRAG
  const dragGesture =
    Gesture.Pan()
      .onBegin(() => {
        startX.value =
          translateX.value;

        startY.value =
          translateY.value;
      })
      .onUpdate(
        (event) => {
          translateX.value =
            startX.value +
            event.translationX;

          translateY.value =
            startY.value +
            event.translationY;
        }
      );

  // PINÇA
  const pinchGesture =
    Gesture.Pinch()
      .onBegin(() => {
        startScale.value =
          scale.value;
      })
      .onUpdate(
        (event) => {
          scale.value =
            startScale.value *
            event.scale;
        }
      );

  // ROTAÇÃO
  const rotationGesture =
    Gesture.Rotation()
      .onBegin(() => {
        startRotation.value =
          rotation.value;
      })
      .onUpdate(
        (event) => {
          rotation.value =
            startRotation.value +
            event.rotation;
        }
      );

  // DUPLO TOQUE
  const doubleTapGesture =
    Gesture.Tap()
      .numberOfTaps(2)
      .onEnd(() => {
        if (
          isZoomed.value
        ) {
          scale.value = 1;
          isZoomed.value =
            false;
        } else {
          scale.value = 2;
          isZoomed.value =
            true;
        }
      });

  const composedGesture =
    Gesture.Simultaneous(
      dragGesture,
      pinchGesture,
      rotationGesture,
      doubleTapGesture
    );

  const animatedStyle =
    useAnimatedStyle(
      () => ({
        transform: [
          {
            translateX:
              translateX.value,
          },
          {
            translateY:
              translateY.value,
          },
          {
            scale:
              scale.value,
          },
          {
            rotate:
              `${rotation.value}rad`,
          },
        ],
      })
    );

  return (
    <GestureDetector
      gesture={
        composedGesture
      }
    >
      <Animated.View
        style={[
          styles.stickerContainer,
          animatedStyle,
        ]}
      >
        <Pressable
          onPress={() =>
            onSelect(id)
          }
        >
          <Image
            source={source}
            style={[
              styles.emoji,
              selected &&
                styles.selectedEmoji,
            ]}
          />
        </Pressable>

        {selected && (
          <>
            {/* BOTÃO EXCLUIR */}
            <Pressable
              onPress={() =>
                onDelete(id)
              }
              style={
                styles.deleteButton
              }
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                ×
              </Text>
            </Pressable>

            {/* INDICADOR DE ROTAÇÃO */}
            <View
              style={
                styles.rotateButton
              }
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                ↻
              </Text>
            </View>
          </>
        )}
      </Animated.View>
    </GestureDetector>
  );
}

const styles =
  StyleSheet.create({
    stickerContainer: {
      position:
        'absolute',
    },

    emoji: {
      width: 90,
      height: 90,
    },

    selectedEmoji: {
      borderWidth: 2,
      borderColor:
        '#0F52BA',
      borderRadius: 10,
    },

    deleteButton: {
      position:
        'absolute',

      top: -12,

      right: -12,

      width: 30,

      height: 30,

      borderRadius: 15,

      backgroundColor:
        '#c31f1c',

      alignItems:
        'center',

      justifyContent:
        'center',

      zIndex: 100,
    },

    rotateButton: {
      position:
        'absolute',

      bottom: -12,

      alignSelf:
        'center',

      width: 30,

      height: 30,

      borderRadius: 15,

      backgroundColor:
        '#0F52BA',

      alignItems:
        'center',

      justifyContent:
        'center',

      zIndex: 100,
    },

    buttonText: {
      color: 'white',

      fontWeight:
        'bold',

      fontSize: 18,
    },
  });