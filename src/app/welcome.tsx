import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function Welcome() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/fotopam.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>
          Ótimo dia!
        </Text>

        <Text style={styles.subtitle}>
          Como deseja acessar?
        </Text>

        <TouchableOpacity
          style={styles.googleButton}
          onPress={() => router.push("/login")}
          activeOpacity={0.8}
        >
          <View style={styles.googleBox}>
            <Text style={styles.googleLetter}>
              G
            </Text>
          </View>

          <Text style={styles.googleText}>
            Como deseja acessar?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.otherButton}
          onPress={() => router.push("/login")}
          activeOpacity={0.8}
        >
          <Text style={styles.otherText}>
            Outras opções
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },

  imageContainer: {
    height: "53%",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 3,
  },

  image: {
    width: "92%",
    height: "92%",
  },

  content: {
    flex: 1,
    paddingHorizontal: 14,
    alignItems: "center",
  },

  title: {
    color: "#35404A",
    fontSize: 21,
    lineHeight: 25,
    fontWeight: "700",
    marginTop: 2,
  },

  subtitle: {
    color: "#35404A",
    fontSize: 7,
    fontWeight: "600",
    marginTop: 1,
    marginBottom: 18,
  },

  googleButton: {
    width: "100%",
    height: 31,
    borderRadius: 4,
    backgroundColor: "#14C86B",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginBottom: 7,
  },

  googleBox: {
    position: "absolute",
    left: 5,
    top: 4,
    width: 23,
    height: 23,
    borderRadius: 2,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  googleLetter: {
    color: "#4285F4",
    fontSize: 16,
    fontWeight: "700",
  },

  googleText: {
    color: "#FFFFFF",
    fontSize: 7,
    fontWeight: "500",
  },

  otherButton: {
    width: "100%",
    height: 31,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#14C86B",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  otherText: {
    color: "#3F454C",
    fontSize: 7,
    fontWeight: "500",
  },
});