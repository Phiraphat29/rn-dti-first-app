import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function about() {
  return (
    <View>
      <Text style={styles.text}>About</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "green",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: "100%",
  },
});
