import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';

export default function Oracoes() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpen(prev => (prev === id ? null : id));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Orações</Text>

      {/* CONSAGRAÇÃO */}
      <TouchableOpacity
        onPress={() => toggle('1')}
        style={styles.card}
      >
        <Text style={styles.cardTitle}>
          Consagração ao Sagrado Coração
        </Text>

        {open === '1' && (
          <Text style={styles.cardText}>
            Sagrado Coração de Jesus, eu me consagro totalmente a Vós.
            {'\n\n'}
            Tomai o meu coração, a minha vontade, o meu corpo e toda a minha vida.
            {'\n\n'}
            Quero viver somente para Vós, amar o que Vós amais,
            e rejeitar tudo aquilo que Vos desagrada.
            {'\n\n'}
            Fazei de mim um instrumento do Vosso amor,
            e concedei-me a graça de perseverar até o fim. Amém.
          </Text>
        )}
      </TouchableOpacity>

      {/* MEDALHA MILAGROSA */}
      <TouchableOpacity
        onPress={() => toggle('2')}
        style={styles.card}
      >
        <Text style={styles.cardTitle}>
          Medalha Milagrosa
        </Text>

        {open === '2' && (
          <Text style={styles.cardText}>
            Ó Maria concebida sem pecado,
            {'\n'}
            rogai por nós que recorremos a vós.
            {'\n\n'}
            Amém.
          </Text>
        )}
      </TouchableOpacity>

      {/* ANGELUS */}
      <TouchableOpacity
        onPress={() => toggle('3')}
        style={styles.card}
      >
        <Text style={styles.cardTitle}>
          Angelus
        </Text>

        {open === '3' && (
          <Text style={styles.cardText}>
            O Anjo do Senhor anunciou a Maria.
            {'\n'}
            E ela concebeu do Espírito Santo.
            {'\n\n'}
            Ave Maria, cheia de graça...
          </Text>
        )}
      </TouchableOpacity>

      {/* COMPLETAS */}
      <TouchableOpacity
        onPress={() => toggle('4')}
        style={styles.card}
      >
        <Text style={styles.cardTitle}>
          Completas
        </Text>

        {open === '4' && (
          <Text style={styles.cardText}>
            Agora, Senhor, segundo a vossa palavra,
            {'\n'}
            deixai o vosso servo ir em paz.
          </Text>
        )}
      </TouchableOpacity>

      {/* OFÍCIO */}
      <TouchableOpacity
        onPress={() => toggle('5')}
        style={styles.card}
      >
        <Text style={styles.cardTitle}>
          Ofício da Imaculada Conceição
        </Text>

        {open === '5' && (
          <Text style={styles.cardText}>
            Deus vos salve, Virgem filha de Deus pai.
            {'\n\n'}
            Deus vos salve, Virgem mãe de Deus filho.
            {'\n\n'}
            Deus vos salve, Virgem esposa do Espírito Santo.
            {'\n\n'}
            Deus vos salve, Virgem e sacrário da Santíssima Trindade.
          </Text>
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
    padding: 20,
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

  cardTitle: {
    color: '#1E5EFF',
    fontWeight: 'bold',
    fontSize: 19
  },

  cardText: {
    color: '#4A6C8C',
    marginTop: 15,
    fontSize: 16,
    lineHeight: 28
  }
});