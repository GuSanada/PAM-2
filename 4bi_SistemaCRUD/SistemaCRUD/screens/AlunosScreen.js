
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  ActivityIndicator
} from "react-native";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore";

import { db } from "../firebase";
import Layout from "../components/Layout";

export default function AlunosScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [curso, setCurso] = useState("");

  const [alunos, setAlunos] = useState([]);
  const [editando, setEditando] = useState(null);

  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  // READ
  async function carregarAlunos() {
    try {
      setCarregando(true);

      const resultado = await getDocs(
        collection(db, "alunos")
      );

      const lista = resultado.docs.map((item) => ({
        id: item.id,
        ...item.data()
      }));

      setAlunos(lista);

    } catch (error) {
      console.error("Erro ao carregar alunos:", error);
      setMensagem("Erro ao carregar alunos: " + error.message);

    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarAlunos();
  }, []);

  // LIMPAR FORMULÁRIO
  function limparFormulario() {
    setNome("");
    setEmail("");
    setCurso("");
    setEditando(null);
    setMensagem("");
  }

  // CREATE E UPDATE
  async function salvarAluno() {
    setMensagem("");

    if (!nome.trim() || !email.trim() || !curso.trim()) {
      setMensagem("Preencha todos os campos!");
      return;
    }

    try {
      setSalvando(true);

      if (editando) {
        await updateDoc(doc(db, "alunos", editando), {
          nome: nome.trim(),
          email: email.trim(),
          curso: curso.trim()
        });

        setMensagem("Aluno atualizado com sucesso!");

      } else {
        await addDoc(collection(db, "alunos"), {
          nome: nome.trim(),
          email: email.trim(),
          curso: curso.trim()
        });

        setMensagem("Aluno cadastrado com sucesso!");
      }

      limparFormulario();
      await carregarAlunos();

    } catch (error) {
      console.error("Erro ao salvar aluno:", error);

      setMensagem(
        "Erro ao salvar: " +
        error.code +
        " - " +
        error.message
      );

    } finally {
      setSalvando(false);
    }
  }

  // DELETE
  async function excluirAluno(id) {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Deseja realmente excluir este aluno?")
    ) {
      return;
    }

    try {
      await deleteDoc(doc(db, "alunos", id));

      setMensagem("Aluno excluído com sucesso!");
      await carregarAlunos();

    } catch (error) {
      console.error("Erro ao excluir:", error);
      setMensagem("Erro ao excluir: " + error.message);
    }
  }

  // PREPARAR EDIÇÃO
  function editarAluno(aluno) {
    setNome(aluno.nome || "");
    setEmail(aluno.email || "");
    setCurso(aluno.curso || "");
    setEditando(aluno.id);
    setMensagem("Editando: " + aluno.nome);
  }

  return (
    <Layout
      navigation={navigation}
      active="Alunos"
      title="Gestão de Alunos"
      subtitle="Cadastre, consulte, edite e gerencie os alunos da instituição."
    >

      <View style={styles.container}>

        {/* FORMULÁRIO */}
        <View style={styles.formulario}>

          <Text style={styles.tituloFormulario}>
            {editando ? "Editar aluno" : "Cadastrar novo aluno"}
          </Text>

          <Text style={styles.label}>Nome completo</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite o nome do aluno"
            placeholderTextColor="#A18A75"
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>E-mail</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite o e-mail"
            placeholderTextColor="#A18A75"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Curso</Text>

          <TextInput
            style={styles.input}
            placeholder="Digite o curso"
            placeholderTextColor="#A18A75"
            value={curso}
            onChangeText={setCurso}
          />

          {mensagem !== "" && (
            <Text style={styles.mensagem}>
              {mensagem}
            </Text>
          )}

          <View style={styles.botoesFormulario}>

            <Pressable
              style={styles.botaoPrincipal}
              onPress={salvarAluno}
              disabled={salvando}
            >
              <Text style={styles.textoBotao}>
                {salvando
                  ? "Salvando..."
                  : editando
                    ? "Atualizar aluno"
                    : "Cadastrar aluno"}
              </Text>
            </Pressable>

            {editando && (
              <Pressable
                style={styles.botaoCancelar}
                onPress={limparFormulario}
              >
                <Text style={styles.textoBotao}>
                  Cancelar
                </Text>
              </Pressable>
            )}

          </View>
        </View>

        {/* LISTAGEM */}
        <View style={styles.areaLista}>

          <View style={styles.cabecalhoLista}>
            <Text style={styles.tituloLista}>
              Alunos cadastrados
            </Text>

            <Text style={styles.contador}>
              {alunos.length} registro(s)
            </Text>
          </View>

          {carregando ? (
            <ActivityIndicator
              size="large"
              color="#725942"
            />
          ) : (
            <FlatList
              data={alunos}
              keyExtractor={(item) => item.id}
              style={styles.lista}
              contentContainerStyle={styles.listaConteudo}
              ListEmptyComponent={
                <Text style={styles.vazio}>
                  Nenhum aluno cadastrado.
                </Text>
              }
              renderItem={({ item }) => (
                <View style={styles.cardAluno}>

                  <View style={styles.dadosAluno}>
                    <Text style={styles.nomeAluno}>
                      {item.nome}
                    </Text>

                    <Text style={styles.infoAluno}>
                      {item.email}
                    </Text>

                    <Text style={styles.infoAluno}>
                      Curso: {item.curso}
                    </Text>
                  </View>

                  <View style={styles.acoes}>

                    <Pressable
                      style={styles.botaoEditar}
                      onPress={() => editarAluno(item)}
                    >
                      <Text style={styles.textoAcao}>
                        Editar
                      </Text>
                    </Pressable>

                    <Pressable
                      style={styles.botaoExcluir}
                      onPress={() => excluirAluno(item.id)}
                    >
                      <Text style={styles.textoAcao}>
                        Excluir
                      </Text>
                    </Pressable>

                  </View>
                </View>
              )}
            />
          )}
        </View>

      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 25
  },

  formulario: {
    width: "100%",
    maxWidth: 650,
    alignSelf: "center",
    backgroundColor: "#FFFCF7",
    padding: 24,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5D8C8"
  },

  tituloFormulario: {
    color: "#594638",
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 20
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
    padding: 12,
    borderRadius: 8,
    fontSize: 14,
    color: "#594638",
    marginBottom: 15
  },

  mensagem: {
    color: "#725942",
    backgroundColor: "#E5D8C8",
    padding: 11,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 12
  },

  botoesFormulario: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 5
  },

  botaoPrincipal: {
    backgroundColor: "#594638",
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 8,
    alignItems: "center"
  },

  botaoCancelar: {
    backgroundColor: "#A18A75",
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 8,
    alignItems: "center"
  },

  textoBotao: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold"
  },

  areaLista: {
    width: "100%",
    maxWidth: 850,
    alignSelf: "center"
  },

  cabecalhoLista: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    flexWrap: "wrap",
    gap: 8
  },

  tituloLista: {
    color: "#594638",
    fontSize: 20,
    fontWeight: "bold"
  },

  contador: {
    color: "#92745D",
    fontSize: 12
  },

  lista: {
    width: "100%"
  },

  listaConteudo: {
    paddingBottom: 25
  },

  vazio: {
    color: "#92745D",
    padding: 15
  },

  cardAluno: {
    backgroundColor: "#FFFCF7",
    borderWidth: 1,
    borderColor: "#E5D8C8",
    borderRadius: 11,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12
  },

  dadosAluno: {
    flex: 1,
    minWidth: 180
  },

  nomeAluno: {
    color: "#594638",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5
  },

  infoAluno: {
    color: "#92745D",
    fontSize: 12,
    marginBottom: 3
  },

  acoes: {
    flexDirection: "row",
    gap: 8
  },

  botaoEditar: {
    backgroundColor: "#92745D",
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 7
  },

  botaoExcluir: {
    backgroundColor: "#A66F62",
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 7
  },

  textoAcao: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold"
  }
});
