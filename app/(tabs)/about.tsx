import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function AboutScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.text}>
        A Igreja do Deus vivo precisa de nós, e por isso eu me disponho. Com sangue suor e lágrimas eu farei, tudo que quiseres.
      </Text>

      <Link href="/" style={styles.button}>
        Voltar para a tela inicial
      </Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#rgb(98, 38, 0)",
  },
  text: {
    color: "#fff5bf",
    fontWeight: "bold",
    fontSize: 24,
  },
  button: {
    backgroundColor: "#fff5bf",
    padding: 10,
    borderRadius: 8,
    marginTop: 20,
  },
});