import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function index() {
  return (
    <View>
      <Text style={styles.text}>Welcome to SAU</Text>
      <Text style={styles.subtext}>Hello</Text>
      <Link href="/about" style={styles.link}>
        About
      </Link>
      <Link href="/contact" style={styles.link}>
        Contact
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "black",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: "80%",
  },
  subtext: {
    color: "black",
    fontSize: 20,
    fontWeight: "normal",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  link: {
    color: "blue",
    fontSize: 16,
    fontWeight: "normal",
    textAlign: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "blue",
    padding: 10,
    borderRadius: 20,
    marginHorizontal: 20,
    backgroundColor: "transparent",
  },
});
