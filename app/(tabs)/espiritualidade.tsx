import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Linking } from 'react-native';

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
              source={{ uri: 'https://portadeassis.com.br/images/publicacoes/permanentes/artigos/sagrado-coracao-de-jesus/sagrado-coracao-de-jesus-fonte-de-toda-consolacao.jpg' }}
              style={styles.image}
            />
            <Text style={styles.name}>Sagrado Coração de Jesus</Text>
          </View>

          <Text style={styles.description}>
            Amor infinito que se entrega por nós.
          </Text>
        </View>

        {open === '1' && (
          <>
            <Text style={styles.content}>
              O carisma é intimamente associado à espiritualidade do Sagrado Coração de Jesus (Mt 11,28). A experiência com a misericórdia do Coração Sagrado leva a retribuir a esse amor através da oferta de vida numa consagração que pode ser abraçada nas formas de Realidade de Aliança ou de Realidade de Vida, através dos conselhos evangélicos conforme o estado de vida próprio e os Estatutos da Comunidade.
            </Text>

            <Text style={styles.link} onPress={() => abrirVideo('https://www.youtube.com/watch?v=s7eA9ROYuRU&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=6&pp=iAQB8AUB')}>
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
              source={{ uri: 'https://arquiconquista.org.br/wp-content/uploads/2024/11/bandeira-nossa-senhora-das-gracas-1-50m-lar-x1m-alt-botafogo-1024x768-1.jpg' }}
              style={styles.image}
            />
            <Text style={styles.name}>Nossa Senhora das Graças</Text>
          </View>

          <Text style={styles.description}>
            Mãe que intercede e conduz ao Céu.
          </Text>
        </View>

        {open === '2' && (
          <>
            <Text style={styles.content}>
              Cultivamos a devoção a Nossa Senhora das Graças e usamos a medalha milagrosa como sinal concreto do nosso amor filial a Maria Santíssima. A Ela somos consagrados e acreditamos que tudo o que temos recebido de Deus vem por meio de suas mãos intercessoras. Ela conhece nossas necessidades e intercede por nós. A Ela, “medianeira de todas as graças”, pedimos em primeiro lugar a graça da santidade e fidelidade ao chamado de Deus na vida de cada um de nós. Recorremos à Mãe com confiança e amor, certos de que por suas mãos santas, canais livres da providência divina, recebemos os benefícios que nos são necessários. Seu exemplo de perfeito louvor e alegria em Deus nos ensina e anima a crescer na vivência do nosso carisma vocacional. Ela, que engrandece continuamente o nome do Senhor, é Mestra e Maestrina do louvor por excelência, e quer ensinar todos os seus filhos a também exaltá-Lo continuamente e com alegria. Nossa Mãe querida será para nós um verdadeiro modelo do louvor que agrada a Deus.
            </Text>

            <Text style={styles.link} onPress={() => abrirVideo('https://www.youtube.com/watch?v=nrY0ewzPnuk&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=12&pp=iAQB8AUB')}>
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
              source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz0siz7UKPLmMcvVoVUQkuZWe45-ZwGoCKjw&s' }}
              style={styles.image}
            />
            <Text style={styles.name}>São Francisco de Assis</Text>
          </View>

          <Text style={styles.description}>
            Simplicidade, pobreza e alegria.
          </Text>
        </View>

        {open === '3' && (
          <>
            <Text style={styles.content}>
              São Francisco de Assis nos conduz à alegria do Evangelho vivido de forma radical. Com sua vida pobre, simples e cheia de louvor, ele nos ensina a amar a Igreja com todo o coração, a evangelizar com a própria vida e a reconhecer Deus em toda a criação. Nele encontramos o convite a viver uma fé leve, alegre e totalmente entregue.
            </Text>

            <Text style={styles.link} onPress={() => abrirVideo('https://www.youtube.com/watch?v=K7EKVoQDf14&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=2&pp=iAQB8AUB')}>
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
              source={{ uri: 'https://www.otaboanense.com.br/wp-content/uploads/2021/10/santa_terezinha.jpg' }}
              style={styles.image}
            />
            <Text style={styles.name}>Santa Teresinha do M. Jesus</Text>
          </View>

          <Text style={styles.description}>
            Pequeno caminho de amor.
          </Text>
        </View>

        {open === '4' && (
          <>
            <Text style={styles.content}>
              Santa Teresinha nos revela o segredo da Pequena Via: um caminho simples, escondido e profundamente transformador, onde o amor se manifesta nas pequenas coisas. Dela aprendemos o ardor missionário que ultrapassa fronteiras e o desejo ardente pela salvação das almas, vivendo tudo com confiança total no amor misericordioso de Deus.
            </Text>

            <Text style={styles.link} onPress={() => abrirVideo('https://www.youtube.com/watch?v=72MH4gSfMZY&list=PLfF2faHXRSEPdHqbnsFueT4YujRgCYiB9&index=7&pp=iAQB8AUB')}>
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
    backgroundColor: '#3E1F16',
    padding: 20
  },
  title: {
    color: '#FFF5BF',
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: '#5A2A27',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  imageContainer: {
    alignItems: 'center',
    marginRight: 10
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10
  },
  name: {
    color: '#FFD700',
    marginTop: 5,
    fontSize: 12,
    textAlign: 'center'
  },
  description: {
    flex: 1,
    color: '#FFF5BF',
    fontSize: 14
  },
  content: {
    color: '#FFF5BF',
    marginTop: 10,
    lineHeight: 22
  },
  link: {
    color: '#FFD700',
    marginTop: 10,
    fontWeight: 'bold'
  }
});