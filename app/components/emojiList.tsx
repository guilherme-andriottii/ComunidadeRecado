import React from 'react';

import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

const emojis = [
  require('../../assets/images/emojiCORACAO.png'),
  require('../../assets/images/emojiADORACAO.png'),
  require('../../assets/images/emojiRESSUSSITADO.png'),
  require('../../assets/images/emojiOSTENSORIO.png'),
  require('../../assets/images/emojiMARIA.png'),
  require('../../assets/images/emojiNOTAS.png'),
];

interface EmojiListProps {
  onSelect: (emoji: any) => void;
}

export default function EmojiList({
  onSelect,
}: EmojiListProps) {
  return (
    <FlatList
      data={emojis}
      numColumns={3}
      keyExtractor={(_, index) =>
        index.toString()
      }
      renderItem={({ item }) => (
        <Pressable
          style={styles.item}
          onPress={() =>
            onSelect(item)
          }
        >
          <Image
            source={item}
            style={styles.emoji}
          />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    margin: 10,
  },

  emoji: {
    width: 70,
    height: 70,
  },
});