
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  async function fazerLogin() {
    setMensagem("");

    if (!email.trim() || !senha) {
      setMensagem("Preencha o e-mail e a senha.");
      return;
    }

    try {
      setCarregando(true);

      await signInWithEmailAndPassword(
        auth,
        email.trim(),
        senha
      );

      navigation.replace("Home");

    } catch (error) {
      console.error("Erro no login:", error);

      setMensagem(
        "Não foi possível entrar. Verifique seu e-mail e senha."
      );

    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.cartao}>

        <View style={styles.logo}>
          <Text style={styles.logoLetra}>E</Text>
        </View>

        <Text style={styles.nomeSistema}>
          EducaSystem
        </Text>

        <Text style={styles.subtitulo}>
          PLATAFORMA DE GESTÃO ESCOLAR
        </Text>

        <View style={styles.divisor} />

        <Text style={styles.titulo}>
          Bem-vindo de volta
        </Text>

        <Text style={styles.descricao}>
          Entre com sua conta administrativa.
        </Text>

        <Text style={styles.label}>E-mail</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#A18A75"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.label}>Senha</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#A18A75"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        {mensagem !== "" && (
          <Text style={styles.mensagem}>
            {mensagem}
          </Text>
        )}

        <Pressable
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado
          ]}
          onPress={fazerLogin}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.textoBotao}>
              Entrar no sistema
            </Text>
          )}
        </Pressable>

        <Text style={styles.rodape}>
          EducaSystem © 2026
        </Text>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: "100vh",
    backgroundColor: "#F5F0E8",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  cartao: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFCF7",
    padding: 35,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E5D8C8",
    alignItems: "stretch"
  },

  logo: {
    width: 58,
    height: 58,
    borderRadius: 14,
    backgroundColor: "#594638",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12
  },

  logoLetra: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "bold"
  },

  nomeSistema: {
    color: "#594638",
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center"
  },

  subtitulo: {
    color: "#92745D",
    fontSize: 10,
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 5
  },

  divisor: {
    height: 1,
    backgroundColor: "#E5D8C8",
    marginVertical: 25
  },

  titulo: {
    color: "#594638",
    fontSize: 23,
    fontWeight: "bold",
    marginBottom: 7
  },

  descricao: {
    color: "#92745D",
    fontSize: 13,
    marginBottom: 25
  },

  label: {
    color: "#594638",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 7
  },

  input: {
    backgroundColor: "#F5F0E8",
    borderWidth: 1,
    borderColor: "#E5D8C8",
    borderRadius: 9,
    padding: 13,
    fontSize: 14,
    color: "#594638",
    marginBottom: 18
  },

  botao: {
    backgroundColor: "#594638",
    padding: 15,
    borderRadius: 9,
    alignItems: "center",
    marginTop: 5
  },

  botaoPressionado: {
    opacity: 0.8
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold"
  },

  mensagem: {
    color: "#A66F62",
    fontSize: 12,
    marginBottom: 12
  },

  rodape: {
    color: "#A18A75",
    textAlign: "center",
    fontSize: 11,
    marginTop: 25
  }
});
