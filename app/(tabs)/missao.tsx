import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';

export default function Missao() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://comunidaderecado.com/wp-content/uploads/2023/12/IMA_EFAC-358.jpg'
        }}
        style={styles.image}
      />

      <Text style={styles.title}>
        Nossa Missão
      </Text>

      <Text style={styles.text}>
        Nossa missão é anunciar e proclamar, através das artes,
        principalmente da música, a glória de Jesus Cristo
        ressuscitado, colocando-nos a serviço da Igreja e dos irmãos,
        levando-os a viver uma experiência pessoal com o Sagrado
        Coração de Jesus, contribuir na formação dos artistas católicos
        e propagar a espiritualidade do Sagrado Coração de Jesus,
        fonte de todo consolo.
      </Text>

      <Link href="/" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Voltar</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FBFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },

  image: {
    width: 180,
    height: 180,
    borderRadius: 24,
    marginBottom: 25
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0F52BA',
    marginBottom: 20
  },

  text: {
    color: '#4A6C8C',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 28,
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 24,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2
    },

    shadowOpacity: 0.06,
    shadowRadius: 6,

    elevation: 4
  },

  button: {
    backgroundColor: '#4DA6FF',
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 18,
    marginTop: 30
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  }
});