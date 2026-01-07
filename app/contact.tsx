import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function contact() {
  return (
    <View>
      <Text style={styles.text}>Contact</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "purple",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: "100%",
  },
});
