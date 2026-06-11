import React, { forwardRef } from 'react';

import {
  Image,
  StyleSheet,
  View,
} from 'react-native';

import EmojiSticker from './emojiSticker';

const PlaceholderImage =
  require('../../assets/images/icon.png');

type Props = {
  selectedImage?: string;

  emojis?: any[];

  selectedEmojiId:
    | string
    | null;

  setSelectedEmojiId: (
    id: string
  ) => void;

  removeEmoji: (
    id: string
  ) => void;
};

const ImageViewer = forwardRef<any, Props>(
  (
    {
      selectedImage,
      emojis = [],
      selectedEmojiId,
      setSelectedEmojiId,
      removeEmoji,
    },
    viewRef
  ) => {
    const imageSource = selectedImage
      ? { uri: selectedImage }
      : PlaceholderImage;

    return (
      <View
        ref={viewRef}
        collapsable={false}
        style={styles.container}
      >
        <Image
          source={imageSource}
          style={styles.image}
        />

        {emojis.map((emoji) => (
          <EmojiSticker
            key={emoji.id}
            id={emoji.id}
            source={emoji.source}
            selected={
              selectedEmojiId ===
              emoji.id
            }
            onSelect={
              setSelectedEmojiId
            }
            onDelete={
              removeEmoji
            }
          />
        ))}
      </View>
    );
  }
);

export default ImageViewer;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },

  image: {
    width: 320,
    height: 440,
    borderRadius: 20,
  },
});