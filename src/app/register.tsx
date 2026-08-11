import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] =
    useState(false);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="dark" />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.7}
      >
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>
          Cadastre-se
        </Text>

        <Text style={styles.subtitle}>
          Informe seu E-mail e crie um senha
        </Text>
      </View>

      <Text style={styles.label}>
        E-mail
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu E-mail"
        placeholderTextColor="#B9BCD1"
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>
        Senha
      </Text>

      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Digite sua senha"
          placeholderTextColor="#B9BCD1"
          secureTextEntry={!showPassword}
        />

        <TouchableOpacity
          style={styles.eyeButton}
          onPress={() => setShowPassword(!showPassword)}
          activeOpacity={0.7}
        >
          <Text style={styles.eyeIcon}>
            {showPassword ? "◉" : "◎"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>
        Repita a senha
      </Text>

      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Digite sua senha"
          placeholderTextColor="#B9BCD1"
          secureTextEntry={!showRepeatPassword}
        />

        <TouchableOpacity
          style={styles.eyeButton}
          onPress={() =>
            setShowRepeatPassword(!showRepeatPassword)
          }
          activeOpacity={0.7}
        >
          <Text style={styles.eyeIcon}>
            {showRepeatPassword ? "◉" : "◎"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.registerButton}
        activeOpacity={0.8}
      >
        <Text style={styles.registerText}>
          Cadastrar
        </Text>
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <View style={styles.line} />

        <Text style={styles.dividerText}>
          Ou continue com
        </Text>

        <View style={styles.line} />
      </View>

      <View style={styles.socialContainer}>
        <TouchableOpacity
          style={styles.socialButton}
          activeOpacity={0.8}
        >
          <Text style={styles.google}>
            G
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.socialButton}
          activeOpacity={0.8}
        >
          <Text style={styles.facebook}>
            f
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 30,
  },

  backButton: {
    width: 25,
    height: 25,
    justifyContent: "center",
    alignItems: "flex-start",
    marginBottom: 2,
  },

  backIcon: {
    color: "#14C86B",
    fontSize: 25,
    lineHeight: 20,
  },

  header: {
    marginBottom: 17,
  },

  title: {
    color: "#35404A",
    fontSize: 21,
    lineHeight: 24,
    fontWeight: "700",
  },

  subtitle: {
    color: "#35404A",
    fontSize: 7,
    fontWeight: "500",
  },

  label: {
    color: "#3F454C",
    fontSize: 7,
    fontWeight: "500",
    marginBottom: 4,
  },

  input: {
    width: "100%",
    height: 32,
    backgroundColor: "#E6E8F5",
    borderRadius: 3,
    paddingHorizontal: 9,
    fontSize: 8,
    color: "#3F454C",
    marginBottom: 12,
  },

  passwordContainer: {
    width: "100%",
    height: 32,
    backgroundColor: "#E6E8F5",
    borderRadius: 3,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  passwordInput: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 9,
    fontSize: 8,
    color: "#3F454C",
  },

  eyeButton: {
    width: 32,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  eyeIcon: {
    color: "#647080",
    fontSize: 16,
  },

  registerButton: {
    width: "100%",
    height: 31,
    borderRadius: 4,
    backgroundColor: "#14C86B",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },

  registerText: {
    color: "#FFFFFF",
    fontSize: 7,
    fontWeight: "600",
  },

  dividerContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 27,
    marginBottom: 13,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#D7D7D7",
  },

  dividerText: {
    color: "#777777",
    fontSize: 6.5,
    marginHorizontal: 9,
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 13,
  },

  socialButton: {
    width: 42,
    height: 42,
    borderRadius: 5,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 1,
  },

  google: {
    color: "#4285F4",
    fontSize: 25,
    fontWeight: "700",
  },

  facebook: {
    color: "#1877F2",
    fontSize: 28,
    fontWeight: "700",
  },
});