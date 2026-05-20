import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Linking
} from 'react-native';

export default function Espiritualidade() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpen(prev => (prev === id ? null : id));
  };

  const abrirVideo = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Espiritualidade</Text>

      {/* SAGRADO CORAÇÃO */}
      <TouchableOpacity onPress={() => toggle('1')} style={styles.card}>
        <View style={styles.row}>
          <View style={styles.imageContainer}>
            <Image
              source={{
                uri: 'https://portadeassis.com.br/images/publicacoes/permanentes/artigos/sagrado-coracao-de-jesus/sagrado-coracao-de-jesus-fonte-de-toda-consolacao.jpg'
              }}
              style={styles.image}
            />

            <Text style={styles.name}>
              Sagrado Coração de Jesus
            </Text>
          </View>

          <Text style={styles.description}>
            Amor infinito que se entrega por nós.
          </Text>
        </View>

        {open === '1' && (
          <>
            <Text style={styles.content}>
              O carisma é intimamente associado à espiritualidade do
              Sagrado Coração de Jesus (Mt 11,28). A experiência com a
              misericórdia do Coração Sagrado leva a retribuir a esse
              amor através da oferta de vida numa consagração que pode
              ser abraçada nas formas de Realidade de Aliança ou de
              Realidade de Vida, através dos conselhos evangélicos
              conforme o estado de vida próprio e os Estatutos da
              Comunidade.
            </Text>

            <Text
              style={styles.link}
              onPress={() =>
                abrirVideo(
                  'https://www.youtube.com/watch?v=s7eA9ROYuRU&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=6&pp=iAQB8AUB'
                )
              }
            >
              ▶ Uma música nossa sobre o Sagrado Coração
            </Text>
          </>
        )}
      </TouchableOpacity>

      {/* NOSSA SENHORA */}
      <TouchableOpacity onPress={() => toggle('2')} style={styles.card}>
        <View style={styles.row}>
          <View style={styles.imageContainer}>
            <Image
              source={{
                uri: 'https://arquiconquista.org.br/wp-content/uploads/2024/11/bandeira-nossa-senhora-das-gracas-1-50m-lar-x1m-alt-botafogo-1024x768-1.jpg'
              }}
              style={styles.image}
            />

            <Text style={styles.name}>
              Nossa Senhora das Graças
            </Text>
          </View>

          <Text style={styles.description}>
            Mãe que intercede e conduz ao Céu.
          </Text>
        </View>

        {open === '2' && (
          <>
            <Text style={styles.content}>
              Cultivamos a devoção a Nossa Senhora das Graças e usamos
              a medalha milagrosa como sinal concreto do nosso amor
              filial a Maria Santíssima.
            </Text>

            <Text
              style={styles.link}
              onPress={() =>
                abrirVideo(
                  'https://www.youtube.com/watch?v=nrY0ewzPnuk&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=12&pp=iAQB8AUB'
                )
              }
            >
              ▶ Música mariana da comunidade
            </Text>
          </>
        )}
      </TouchableOpacity>

      {/* SÃO FRANCISCO */}
      <TouchableOpacity onPress={() => toggle('3')} style={styles.card}>
        <View style={styles.row}>
          <View style={styles.imageContainer}>
            <Image
              source={{
                uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz0siz7UKPLmMcvVoVUQkuZWe45-ZwGoCKjw&s'
              }}
              style={styles.image}
            />

            <Text style={styles.name}>
              São Francisco de Assis
            </Text>
          </View>

          <Text style={styles.description}>
            Simplicidade, pobreza e alegria.
          </Text>
        </View>

        {open === '3' && (
          <>
            <Text style={styles.content}>
              São Francisco de Assis nos conduz à alegria do Evangelho
              vivido de forma radical.
            </Text>

            <Text
              style={styles.link}
              onPress={() =>
                abrirVideo(
                  'https://www.youtube.com/watch?v=K7EKVoQDf14&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=2&pp=iAQB8AUB'
                )
              }
            >
              ▶ Música inspirada em São Francisco
            </Text>
          </>
        )}
      </TouchableOpacity>

      {/* SANTA TERESINHA */}
      <TouchableOpacity onPress={() => toggle('4')} style={styles.card}>
        <View style={styles.row}>
          <View style={styles.imageContainer}>
            <Image
              source={{
                uri: 'https://www.otaboanense.com.br/wp-content/uploads/2021/10/santa_terezinha.jpg'
              }}
              style={styles.image}
            />

            <Text style={styles.name}>
              Santa Teresinha do M. Jesus
            </Text>
          </View>

          <Text style={styles.description}>
            Pequeno caminho de amor.
          </Text>
        </View>

        {open === '4' && (
          <>
            <Text style={styles.content}>
              Santa Teresinha nos revela o segredo da Pequena Via:
              um caminho simples, escondido e profundamente
              transformador.
            </Text>

            <Text
              style={styles.link}
              onPress={() =>
                abrirVideo(
                  'https://www.youtube.com/watch?v=72MH4gSfMZY&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=7&pp=iAQB8AUB'
                )
              }
            >
              ▶ Música inspirada em Santa Teresinha
            </Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FBFF',
    padding: 20
  },

  title: {
    color: '#0F52BA',
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 25,
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 24,
    marginBottom: 18,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2
    },

    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 4
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  imageContainer: {
    alignItems: 'center',
    marginRight: 14
  },

  image: {
    width: 85,
    height: 85,
    borderRadius: 18
  },

  name: {
    color: '#0F52BA',
    marginTop: 6,
    fontSize: 12,
    textAlign: 'center',
    fontWeight: 'bold'
  },

  description: {
    flex: 1,
    color: '#5B7FA6',
    fontSize: 15,
    lineHeight: 22
  },

  content: {
    color: '#4A6C8C',
    marginTop: 14,
    lineHeight: 25,
    fontSize: 15
  },

  link: {
    color: '#1E5EFF',
    marginTop: 14,
    fontWeight: 'bold',
    fontSize: 15
  }
});