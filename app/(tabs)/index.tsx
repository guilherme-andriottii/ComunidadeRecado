import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>

      <Text style={styles.text}>
        Viver pra consolar Teu Coração, cantar Tuas maravilhas. Anunciar Tua glória, <br></br>Ó Cristo Ressuscitado. E sempre, sempre dar o Teu Recado
      </Text>

      <Link href="/about" style={styles.button}>
        Ir para tela About
      </Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgb(98, 38, 0)",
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




