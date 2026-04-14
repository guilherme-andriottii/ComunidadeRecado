import React from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useConsagrados } from '../hooks/useConsagrados';

export default function App() {
  const {
    consagrados,
    novoConsagrado,
    setNovoConsagrado,
    adicionarConsagrado,
    removerConsagrado
  } = useConsagrados();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Consagrados</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite um nome..."
          placeholderTextColor="#FFF5BF"
          value={novoConsagrado}
          onChangeText={setNovoConsagrado}
        />

        <TouchableOpacity style={styles.button} onPress={adicionarConsagrado}>
          <Text style={styles.buttonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={consagrados}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum consagrado ainda </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.text}>{item.texto}</Text>

            <TouchableOpacity onPress={() => removerConsagrado(item.id)}>
              <Text style={styles.remove}>✖</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#3E1F16'
  },
  titulo: {
    fontSize: 24,
    textAlign: 'center',
    color: '#FFF5BF',
    marginBottom: 20,
    fontWeight: 'bold'
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 15
  },
  input: {
    flex: 1,
    backgroundColor: '#7A4A3A',
    color: '#FFF5BF',
    padding: 10,
    borderRadius: 8,
    marginRight: 10
  },
  button: {
    backgroundColor: '#FFD700',
    padding: 10,
    borderRadius: 8
  },
  buttonText: {
    color: '#3E1F16',
    fontWeight: 'bold'
  },
  item: {
    backgroundColor: '#5A2A27',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  text: {
    color: '#FFF5BF',
    fontSize: 16
  },
  remove: {
    color: '#FFD700',
    fontSize: 18
  },
  empty: {
    color: '#FFF5BF',
    textAlign: 'center',
    marginTop: 20
  }
});