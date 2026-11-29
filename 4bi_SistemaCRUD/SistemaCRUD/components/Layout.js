
import React, { useState } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet
} from "react-native";

export default function Layout({
  children,
  navigation,
  active = "Home",
  title,
  subtitle
}) {
  const [recolhido, setRecolhido] = useState(false);

  const menu = [
    { nome: "Início", tela: "Home", simbolo: "⌂" },
    { nome: "Alunos", tela: "Alunos", simbolo: "♙" },
    { nome: "Professores", tela: "Professores", simbolo: "♧" },
    { nome: "Turmas", tela: "Turmas", simbolo: "▤" },
    { nome: "Notas", tela: "Notas", simbolo: "▣" }
  ];

  return (
    <View style={styles.plataforma}>

      {/* MENU LATERAL */}
      <View
        style={[
          styles.sidebar,
          recolhido && styles.sidebarRecolhida
        ]}
      >
        <View style={styles.logoArea}>
          <Text style={styles.logoIcon}>E</Text>

          {!recolhido && (
            <View>
              <Text style={styles.logoTexto}>EducaSystem</Text>
              <Text style={styles.logoSubtexto}>
                GESTÃO ESCOLAR
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.menuTitulo}>
          {recolhido ? "•••" : "MENU PRINCIPAL"}
        </Text>

        {menu.map((item) => (
          <Pressable
            key={item.tela}
            style={[
              styles.menuItem,
              active === item.tela && styles.menuAtivo
            ]}
            onPress={() => navigation.navigate(item.tela)}
          >
            <Text
              style={[
                styles.menuSimbolo,
                active === item.tela && styles.textoAtivo
              ]}
            >
              {item.simbolo}
            </Text>

            {!recolhido && (
              <Text
                style={[
                  styles.menuTexto,
                  active === item.tela && styles.textoAtivo
                ]}
              >
                {item.nome}
              </Text>
            )}
          </Pressable>
        ))}

        <View style={styles.sidebarRodape}>
          <Pressable
            style={styles.recolherBotao}
            onPress={() => setRecolhido(!recolhido)}
          >
            <Text style={styles.recolherTexto}>
              {recolhido ? "→" : "←  Recolher menu"}
            </Text>
          </Pressable>

          <Pressable
            style={styles.sairBotao}
            onPress={() => navigation.replace("Login")}
          >
            <Text style={styles.sairTexto}>
              {recolhido ? "↪" : "↪  Sair do sistema"}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* ÁREA PRINCIPAL */}
      <View style={styles.areaPrincipal}>

        {/* CABEÇALHO */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitulo}>
              EducaSystem
            </Text>
            <Text style={styles.headerSubtitulo}>
              Plataforma de gestão escolar
            </Text>
          </View>

          <View style={styles.administrador}>
            <Text style={styles.avatar}>A</Text>
            <View>
              <Text style={styles.adminNome}>
                Administrador
              </Text>
              <Text style={styles.adminCargo}>
                Painel administrativo
              </Text>
            </View>
          </View>
        </View>

        {/* CONTEÚDO CENTRALIZADO */}
        <View style={styles.areaConteudo}>
          <View style={styles.conteudo}>
            <Text style={styles.tituloPagina}>
              {title}
            </Text>

            {subtitle ? (
              <Text style={styles.subtituloPagina}>
                {subtitle}
              </Text>
            ) : null}

            {children}
          </View>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  plataforma: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#F5F0E8",
    minHeight: "100vh"
  },

  sidebar: {
    width: 245,
    backgroundColor: "#594638",
    padding: 20,
    minHeight: "100vh"
  },

  sidebarRecolhida: {
    width: 78,
    paddingHorizontal: 12
  },

  logoArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 45
  },

  logoIcon: {
    width: 42,
    height: 42,
    textAlign: "center",
    textAlignVertical: "center",
    backgroundColor: "#E5D8C8",
    color: "#594638",
    fontSize: 25,
    fontWeight: "bold",
    borderRadius: 10,
    overflow: "hidden"
  },

  logoTexto: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold"
  },

  logoSubtexto: {
    color: "#D2BEA9",
    fontSize: 9,
    letterSpacing: 1.5
  },

  menuTitulo: {
    color: "#C4AA91",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 15
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 13,
    borderRadius: 9,
    marginBottom: 7
  },

  menuAtivo: {
    backgroundColor: "#80674F"
  },

  menuSimbolo: {
    color: "#D8C7B5",
    fontSize: 21,
    width: 22,
    textAlign: "center"
  },

  menuTexto: {
    color: "#E5D8C8",
    fontSize: 14
  },

  textoAtivo: {
    color: "#FFFFFF",
    fontWeight: "bold"
  },

  sidebarRodape: {
    marginTop: 35,
    gap: 12
  },

  recolherBotao: {
    padding: 10
  },

  recolherTexto: {
    color: "#E5D8C8",
    fontSize: 12
  },

  sairBotao: {
    padding: 10
  },

  sairTexto: {
    color: "#E5D8C8",
    fontSize: 13
  },

  areaPrincipal: {
    flex: 1,
    minWidth: 0
  },

  header: {
    height: 82,
    backgroundColor: "#FFFCF7",
    borderBottomWidth: 1,
    borderBottomColor: "#E5D8C8",
    paddingHorizontal: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  headerTitulo: {
    color: "#594638",
    fontSize: 19,
    fontWeight: "bold"
  },

  headerSubtitulo: {
    color: "#92745D",
    fontSize: 11
  },

  administrador: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },

  avatar: {
    backgroundColor: "#E5D8C8",
    color: "#594638",
    fontWeight: "bold",
    fontSize: 17,
    padding: 10,
    borderRadius: 30
  },

  adminNome: {
    color: "#594638",
    fontSize: 13,
    fontWeight: "bold"
  },

  adminCargo: {
    color: "#92745D",
    fontSize: 10
  },

  areaConteudo: {
    flex: 1,
    padding: 30,
    alignItems: "center"
  },

  conteudo: {
    width: "100%",
    maxWidth: 1100
  },

  tituloPagina: {
    color: "#594638",
    fontSize: 27,
    fontWeight: "bold",
    marginBottom: 5
  },

  subtituloPagina: {
    color: "#92745D",
    fontSize: 13,
    marginBottom: 25
  }
});
