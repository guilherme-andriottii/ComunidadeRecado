import React from 'react';

import {
  Modal,
  View,
  StyleSheet,
  Pressable,
  Text,
} from 'react-native';

interface EmojiPickerProps {
  isVisible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function EmojiPicker({
  isVisible,
  onClose,
  children,
}: EmojiPickerProps) {
  return (
    <Modal
      animationType="slide"
      transparent
      visible={isVisible}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>
            Escolha um Emoji
          </Text>

          {children}

          <Pressable
            style={styles.closeButton}
            onPress={onClose}
          >
            <Text style={styles.closeText}>
              Fechar
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor:
      'rgba(0,0,0,0.4)',
  },

  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F52BA',
    textAlign: 'center',
    marginBottom: 20,
  },

  closeButton: {
    marginTop: 20,
    alignSelf: 'center',
    backgroundColor: '#87CEEB',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 15,
  },

  closeText: {
    color: '#0F52BA',
    fontWeight: 'bold',
  },
});