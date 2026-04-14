import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';

export default function Missao() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://comunidaderecado.com/wp-content/uploads/2023/12/IMA_EFAC-358.jpg' }}
        style={styles.image}
      />

      <Text style={styles.text}>
        Nossa missão é anunciar e proclamar, através das artes, principalmente da música, a glória de Jesus Cristo ressuscitado, colocando-nos a serviço da Igreja e dos irmãos, levando-os a viver uma experiência pessoal com o Sagrado Coração de Jesus, contribuir na formação dos artistas católicos e propagar a espiritualidade do Sagrado Coração de Jesus, fonte de todo consolo.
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
    backgroundColor: '#3E1F16',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 20
  },
  text: {
    color: '#FFF5BF',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 22
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 10,
    borderRadius: 8,
    marginTop: 20
  },
  buttonText: {
    color: '#3E1F16',
    fontWeight: 'bold'
  }
});