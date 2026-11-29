
import React from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet
} from "react-native";

import Layout from "../components/Layout";

export default function HomeScreen({ navigation }) {
  return (
    <Layout
      navigation={navigation}
      active="Home"
      title="Visão geral"
      subtitle="Bem-vindo ao painel administrativo do EducaSystem."
    >

      <View style={styles.container}>

        <View style={styles.boasVindas}>
          <Text style={styles.boasVindasTitulo}>
            Bem-vindo ao EducaSystem!
          </Text>

          <Text style={styles.boasVindasTexto}>
            Gerencie as informações da sua instituição
            em um único lugar.
          </Text>
        </View>

        <Text style={styles.secaoTitulo}>
          Painel administrativo
        </Text>

        <View style={styles.cartoes}>

          <View style={styles.card}>
            <Text style={styles.cardIcone}>♙</Text>
            <Text style={styles.cardTitulo}>
              Gestão de alunos
            </Text>
            <Text style={styles.cardDescricao}>
              Cadastre e gerencie os alunos.
            </Text>

            <Pressable
              style={styles.botao}
              onPress={() => navigation.navigate("Alunos")}
            >
              <Text style={styles.botaoTexto}>
                Acessar
              </Text>
            </Pressable>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardIcone}>♧</Text>
            <Text style={styles.cardTitulo}>
              Professores
            </Text>
            <Text style={styles.cardDescricao}>
              Área para gestão de professores.
            </Text>

            <View style={styles.botaoIndisponivel}>
              <Text style={styles.botaoIndisponivelTexto}>
                Em desenvolvimento
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardIcone}>▤</Text>
            <Text style={styles.cardTitulo}>
              Turmas
            </Text>
            <Text style={styles.cardDescricao}>
              Organização das turmas escolares.
            </Text>

            <View style={styles.botaoIndisponivel}>
              <Text style={styles.botaoIndisponivelTexto}>
                Em desenvolvimento
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardIcone}>▣</Text>
            <Text style={styles.cardTitulo}>
              Notas
            </Text>
            <Text style={styles.cardDescricao}>
              Área para acompanhamento de notas.
            </Text>

            <View style={styles.botaoIndisponivel}>
              <Text style={styles.botaoIndisponivelTexto}>
                Em desenvolvimento
              </Text>
            </View>
          </View>

        </View>
      </View>

    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%"
  },

  boasVindas: {
    backgroundColor: "#E5D8C8",
    padding: 25,
    borderRadius: 14,
    marginBottom: 28
  },

  boasVindasTitulo: {
    color: "#594638",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8
  },

  boasVindasTexto: {
    color: "#806B59",
    fontSize: 14
  },

  secaoTitulo: {
    color: "#594638",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 16
  },

  cartoes: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16
  },

  card: {
    width: 240,
    maxWidth: "100%",
    backgroundColor: "#FFFCF7",
    borderWidth: 1,
    borderColor: "#E5D8C8",
    borderRadius: 13,
    padding: 19
  },

  cardIcone: {
    color: "#92745D",
    fontSize: 29,
    marginBottom: 12
  },

  cardTitulo: {
    color: "#594638",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 7
  },

  cardDescricao: {
    color: "#92745D",
    fontSize: 12,
    minHeight: 35,
    marginBottom: 15
  },

  botao: {
    backgroundColor: "#725942",
    alignSelf: "flex-start",
    paddingVertical: 9,
    paddingHorizontal: 20,
    borderRadius: 7
  },

  botaoTexto: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 12
  },

  botaoIndisponivel: {
    backgroundColor: "#E5D8C8",
    alignSelf: "flex-start",
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 7
  },

  botaoIndisponivelTexto: {
    color: "#806B59",
    fontSize: 11,
    fontWeight: "bold"
  }
});
