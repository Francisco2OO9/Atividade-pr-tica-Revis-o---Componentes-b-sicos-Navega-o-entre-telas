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

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberPassword, setRememberPassword] = useState(false);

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
        <Text style={styles.title}>Acesse</Text>

        <Text style={styles.subtitle}>
          com E-mail e senha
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

      <View style={styles.options}>
        <TouchableOpacity
          style={styles.rememberContainer}
          onPress={() =>
            setRememberPassword(!rememberPassword)
          }
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.checkbox,
              rememberPassword && styles.checkboxChecked,
            ]}
          >
            {rememberPassword && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </View>

          <Text style={styles.optionText}>
            Lembrar senha
          </Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.optionText}>
            Esqueci minha senha
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.accessButton}
          activeOpacity={0.8}
        >
          <Text style={styles.accessText}>
            Acessar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.registerButton}
          onPress={() => router.push("/register")}
          activeOpacity={0.8}
        >
          <Text style={styles.registerText}>
            Cadastrar
          </Text>
        </TouchableOpacity>
      </View>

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
    width: 24,
    height: 24,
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
    marginBottom: 4,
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

  options: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  rememberContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  checkbox: {
    width: 11,
    height: 11,
    borderWidth: 1,
    borderColor: "#14C86B",
    borderRadius: 2,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 5,
  },

  checkboxChecked: {
    backgroundColor: "#14C86B",
  },

  checkmark: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "700",
  },

  optionText: {
    color: "#555D66",
    fontSize: 6.5,
  },

  buttonsContainer: {
    width: "100%",
    flexDirection: "row",
    gap: 7,
  },

  accessButton: {
    flex: 1,
    height: 31,
    borderRadius: 4,
    backgroundColor: "#14C86B",
    justifyContent: "center",
    alignItems: "center",
  },

  accessText: {
    color: "#FFFFFF",
    fontSize: 7,
    fontWeight: "600",
  },

  registerButton: {
    flex: 1,
    height: 31,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#14C86B",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  registerText: {
    color: "#4C555E",
    fontSize: 7,
    fontWeight: "500",
  },

  dividerContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 38,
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