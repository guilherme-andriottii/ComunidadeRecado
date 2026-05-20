import { StyleSheet } from 'react-native';

import {
  Image,
} from 'expo-image';

interface Props {
  selectedImage?: string;
}

export default function ImageViewer({
  selectedImage,
}: Props) {

  const placeholderImage =
    require('@/assets/images/placeholder.png');

  const imageSource = selectedImage
    ? { uri: selectedImage }
    : placeholderImage;

  return (
    <Image
      source={imageSource}
      style={styles.image}
      contentFit="cover"
      transition={1000}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 24,
    marginBottom: 20,
  },
});