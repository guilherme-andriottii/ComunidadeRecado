import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';

import { Link } from 'expo-router';

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Comunidade Recado</Text>

      <Text style={styles.subtitle}>
        Louvor, Alegria e Espiritualidade
      </Text>

      <View style={styles.card}>
        <Image
          source={{
            uri: 'https://www.freemind.com.br/imgparceiros/Parceiros/Parceiro%203.png',
          }}
          style={styles.image}
        />

        <Text style={styles.text}>
          Temos como Carisma o Louvor e a Alegria, frutos da ação do Espírito Santo em nossas vidas.
        </Text>
      </View>

      <Link href="/missao" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Conheça a Missão</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F7FBFF',
    alignItems: 'center',
    padding: 25,
  },

  title: {
    color: '#0F52BA',
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 20,
  },

  subtitle: {
    color: '#5B7FA6',
    marginTop: 10,
    marginBottom: 30,
    fontSize: 18,
  },

  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 28,
    padding: 25,
    alignItems: 'center',

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },

  image: {
    width: 180,
    height: 180,
    borderRadius: 30,
    marginBottom: 20,
  },

  text: {
    color: '#4A6C8C',
    textAlign: 'center',
    lineHeight: 28,
    fontSize: 16,
  },

  button: {
    marginTop: 30,
    backgroundColor: '#87CEEB',
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 20,
  },

  buttonText: {
    color: '#0F52BA',
    fontWeight: 'bold',
    fontSize: 16,
  },
});