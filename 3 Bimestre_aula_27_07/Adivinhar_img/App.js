import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

// Lista de imagens e respostas corretas
// Você pode trocar as URLs por imagens locais usando require('./assets/nome.png')
const perguntas = [
  {
    imagem: 'https://static.vecteezy.com/ti/vetor-gratis/p1/4636733-apple-icon-drop-shadow-maduro-apple-silhouette-symbol-season-agricultural-fruit-vector-isolated-illustration-vetor.jpg',
    resposta: 'maçã',
  },
  {
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYe412lEFM5d5TAztrThCVdZalK16Anwql2kduu_JESrZG1D5Z-teDFlw&s=10',
    resposta: 'banana',
  },
  {
    imagem: 'https://static.vecteezy.com/ti/vetor-gratis/p1/4359271-orange-fruit-icon-drop-shadow-silhouette-symbol-negative-space-vector-isolated-illustration-vetor.jpg',
    resposta: 'laranja',
  },
];

export default function App() {
  const [indice, setIndice] = useState(0);
  const [resposta, setResposta] = useState('');
  const [pontos, setPontos] = useState(0);

  const perguntaAtual = perguntas[indice];

  const verificarResposta = () => {
    const respostaCorreta = perguntaAtual.resposta.toLowerCase().trim();
    const respostaUsuario = resposta.toLowerCase().trim();

    if (respostaUsuario === respostaCorreta) {
      setPontos(pontos + 1);
      Alert.alert('Acertou! 🎉', 'Parabéns, resposta correta!');
    } else {
      Alert.alert('Errou 😕', `A resposta certa era: ${perguntaAtual.resposta}`);
    }

    proximaImagem();
  };

  const proximaImagem = () => {
    setResposta('');
    const proximo = (indice + 1) % perguntas.length;
    setIndice(proximo);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Texto explicando o jogo */}
      <Text style={styles.titulo}>Jogo de Adivinhar Imagens</Text>
      <Text style={styles.explicacao}>
        Observe a imagem abaixo e escreva no campo de texto o que você acha
        que ela representa. Depois, clique no botão "Verificar" para saber se
        acertou!
      </Text>

      <Text style={styles.pontuacao}>Pontos: {pontos}</Text>

      {/* Imagem */}
      <Image source={{ uri: perguntaAtual.imagem }} style={styles.imagem} />

      {/* Campo de texto para escrever a resposta */}
      <TextInput
        style={styles.input}
        placeholder="Digite sua resposta aqui..."
        value={resposta}
        onChangeText={setResposta}
        onSubmitEditing={verificarResposta}
      />

      {/* Botão para verificar a resposta */}
      <View style={styles.botao}>
        <Button title="Verificar" color="#5A371F" onPress={verificarResposta} />
      </View>
<br></br>
      <View style={styles.botao}>
        <Button title="Pular imagem" color="#8C5E3C" onPress={proximaImagem} />
      </View>
    </ScrollView>
  );
}

const cores = {
  fundo: '#F3E9E1',      // bege pastel claro
  cartao: '#FBF6F2',     // quase branco amarronzado
  bordaSuave: '#D8C3B2', // marrom claro (bordas)
  marromForte: '#6B4226',// marrom forte para destaque (texto/título)
  marromMedio: '#8C5E3C',// marrom médio (botão principal)
  marromEscuroPress: '#5A371F', // marrom escuro (botão pressionado)
  textoSuave: '#5C4A3D', // marrom acinzentado para parágrafos
};
 
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: cores.fundo,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
    color: cores.marromForte,
  },
  explicacao: {
    fontSize: 15,
    color: cores.textoSuave,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  pontuacao: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
    color: cores.marromForte,
  },
  imagem: {
    width: 260,
    height: 260,
    resizeMode: 'contain',
    borderRadius: 14,
    marginBottom: 20,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.bordaSuave,
  },
  input: {
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: cores.bordaSuave,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: cores.cartao,
    color: cores.marromForte,
  },
  botaoPrincipal: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: cores.marromMedio,
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  botaoPrincipalPressionado: {
    backgroundColor: cores.marromEscuroPress,
  },
  textoBotaoPrincipal: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  botaoSecundario: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: 'transparent',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: cores.marromMedio,
    alignItems: 'center',
  },
  botaoSecundarioPressionado: {
    backgroundColor: cores.bordaSuave,
  },
  textoBotaoSecundario: {
    color: cores.marromForte,
    fontSize: 15,
    fontWeight: '600',
  },
});
 