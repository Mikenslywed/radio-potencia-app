import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Logo centrado arriba */}
      <Image source={require("../../assets/logo.png")} style={styles.logo} />

      {/* Texto principal */}
      <View style={styles.textContainer}>
        <Text style={styles.welcome}>Welcome to</Text>
        <Text style={styles.title}>Radio Tele Potencia</Text>
        <Text style={styles.subtitle}>International</Text>
      </View>

      {/* Slogan abajo */}
      <Text style={styles.slogan}>Your favorite radio station</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a", // color de fondo oscuro
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    marginBottom: 30,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 50,
  },
  welcome: {
    fontSize: 20,
    color: "#ccc",
    marginBottom: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 22,
    fontStyle: "italic",
    color: "#a5b4fc",
    marginTop: 5,
  },
  slogan: {
    position: "absolute",
    bottom: 40,
    fontSize: 16,
    color: "#ccc",
    textAlign: "center",
  },
});
