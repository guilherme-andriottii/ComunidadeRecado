import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface Props {
  label: string;
  theme?: 'primary';
  onPress?: () => void;
}

export default function Button({
  label,
  theme,
  onPress,
}: Props) {
  if (theme === 'primary') {
    return (
      <View
        style={[
          styles.buttonContainer,
          {
            borderWidth: 2,
            borderColor: '#87CEEB',
          },
        ]}
      >
        <Pressable
          style={[
            styles.button,
            {
              backgroundColor: '#87CEEB',
            },
          ]}
          onPress={onPress}
        >
          <Text
            style={[
              styles.buttonLabel,
              {
                color: '#0F52BA',
              },
            ]}
          >
            {label}
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.buttonContainer}>
      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.buttonLabel}>
          {label}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    marginHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
  },

  button: {
    borderRadius: 20,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',

    backgroundColor: '#DFF6FF',

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 4,
  },

  buttonLabel: {
    color: '#0F52BA',
    fontSize: 18,
    fontWeight: 'bold',
  },
});