import AsyncStorage from '@react-native-async-storage/async-storage';
import usuariosIniciais from './dados/usuarios.json';

const CHAVE = '@usuarios_json';

// Lê a lista de usuários. Na primeira vez usa o arquivo usuarios.json (3 usuários iniciais).
// Depois, usa a lista salva (que inclui as contas criadas na tela de cadastro).
export async function carregarUsuarios() {
  try {
    const texto = await AsyncStorage.getItem(CHAVE);
    if (texto !== null) {
      return JSON.parse(texto);
    }
  } catch (erro) {
    console.log('Erro ao ler usuários', erro);
  }
  return usuariosIniciais;
}

// Grava a lista completa de usuários, em formato JSON
export async function salvarUsuarios(lista) {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(lista));
}
