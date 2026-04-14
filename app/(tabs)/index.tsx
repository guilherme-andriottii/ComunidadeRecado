import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Link } from 'expo-router';

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Comunidade Recado</Text>

      <View style={styles.content}>
        <Image
          source={{ uri: 'https://www.freemind.com.br/imgparceiros/Parceiros/Parceiro%203.png' }}
          style={styles.image}
        />

        <Text style={styles.text}>
          Temos como Carisma o Louvor e a Alegria, frutos da ação do Espírito Santo em nossas vidas. O louvor brota de uma profunda experiência de reconhecimento da bondade de Deus, reconhecimento pelo que Ele é, Aquele que é fonte de todas as coisas e seu termo final: “O único Deus, o Pai, de quem tudo procede e para quem nós somos criados” (1Cor 8,6). A alegria é fruto da experiência com o Cristo Ressuscitado, alegria que é fruto do Espírito e que é vivida na harmonia com a natureza, no encontro, na partilha e na comunhão com o outro. O louvor e a alegria devem ser comunicados aos outros na busca da santidade, na evangelização e na missão.
        </Text>
      </View>

      <Link href="/missao" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Conheça a Missão</Text>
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
  title: {
    color: '#FFF5BF',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  image: {
    width: 120,
    height: 120
  },
  text: {
    color: '#FFF5BF',
    flex: 1,
    fontSize: 16,
    lineHeight: 22
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 12,
    borderRadius: 10,
    marginTop: 20
  },
  buttonText: {
    color: '#3E1F16',
    fontWeight: 'bold'
  }
});