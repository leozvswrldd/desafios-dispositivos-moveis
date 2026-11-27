import { useState, useCallback } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { estilos } from '../styleSheet/estilos';
import { carregarUsuarios } from '../armazenamento';
import { avisar } from '../avisar';

export default function TelaLogin() {
  const nav = useNavigation();
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [usuarios, setUsuarios] = useState([]);

  // Sempre que a tela de login aparece, recarrega a lista (para incluir contas recém-criadas)
  useFocusEffect(
    useCallback(() => {
      carregarUsuarios().then(setUsuarios);
      setSenha('');
    }, [])
  );

  function acessar() {
    const encontrado = usuarios.find(
      (u) => u.login.toLowerCase() === login.trim().toLowerCase() && u.senha === senha
    );

    if (encontrado) {
      setLogin('');
      setSenha('');
      nav.navigate('BemVindo', { usuario: encontrado });
    } else {
      avisar('Login ou senha incorretos. Tente novamente.');
    }
  }

  function criarConta() {
    nav.navigate('Cadastro');
  }

  return (
    <View style={estilos.tela}>
      <View style={estilos.icone}>
        <MaterialIcons name="lock" size={48} color="#fff" />
      </View>
      <Text style={estilos.titulo}>Login</Text>

      <Text style={estilos.rotulo}>Login</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite seu login"
        autoCapitalize="none"
        value={login}
        onChangeText={setLogin}
      />

      <Text style={estilos.rotulo}>Senha</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite sua senha"
        secureTextEntry={true}
        value={senha}
        onChangeText={setSenha}
      />

      <View style={estilos.areaBotao}>
        <Button title="ACESSAR" color="#2980b9" onPress={acessar} />
      </View>

      <TouchableOpacity onPress={criarConta}>
        <Text style={estilos.linkCriar}>Criar Conta</Text>
      </TouchableOpacity>
    </View>
  );
}
