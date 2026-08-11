import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.topBar} />

      <Text style={styles.logo}>
        Gooday
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#14C86B",
    justifyContent: "center",
    alignItems: "center",
  },

  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 20,
    backgroundColor: "#07995A",
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "700",
  },
});