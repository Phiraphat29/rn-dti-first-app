import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Home",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#104AF6" },
          headerTitleStyle: {
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
          },
        }}
      />
      <Stack.Screen
        name="about"
        options={{
          title: "About",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#104AF6" },
          headerTitleStyle: {
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
          },
        }}
      />
      <Stack.Screen
        name="contact"
        options={{
          title: "Contact",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#104AF6" },
          headerTitleStyle: {
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
          },
        }}
      />
    </Stack>
  );
}
