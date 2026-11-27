import { useState } from 'react';
import { ScrollView, Text, TextInput, Button, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';
import { carregarUsuarios, salvarUsuarios } from '../armazenamento';
import { avisar } from '../avisar';

export default function TelaCadastro() {
  const nav = useNavigation();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataNasc, setDataNasc] = useState('');
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  async function cadastrar() {
    if (
      nome.trim() === '' || email.trim() === '' || telefone.trim() === '' ||
      dataNasc.trim() === '' || login.trim() === '' || senha === ''
    ) {
      avisar('Preencha todos os campos.');
      return;
    }

    const lista = await carregarUsuarios();
    const jaExiste = lista.some((u) => u.login.toLowerCase() === login.trim().toLowerCase());
    if (jaExiste) {
      avisar('Esse login já está em uso. Escolha outro.');
      return;
    }

    const novoUsuario = {
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim(),
      dataNasc: dataNasc.trim(),
      login: login.trim(),
      senha: senha,
    };

    await salvarUsuarios([...lista, novoUsuario]);
    avisar('Conta criada com sucesso! Faça seu login.', 'Cadastro');
    nav.goBack();
  }

  return (
    <ScrollView contentContainerStyle={estilos.telaScroll}>
      <Text style={estilos.rotulo}>Nome</Text>
      <TextInput style={estilos.input} value={nome} onChangeText={setNome} />

      <Text style={estilos.rotulo}>E-mail</Text>
      <TextInput
        style={estilos.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={estilos.rotulo}>Telefone</Text>
      <TextInput style={estilos.input} keyboardType="phone-pad" value={telefone} onChangeText={setTelefone} />

      <Text style={estilos.rotulo}>Data de nascimento</Text>
      <TextInput
        style={estilos.input}
        placeholder="dd/mm/aaaa"
        value={dataNasc}
        onChangeText={setDataNasc}
      />

      <Text style={estilos.rotulo}>Login</Text>
      <TextInput style={estilos.input} autoCapitalize="none" value={login} onChangeText={setLogin} />

      <Text style={estilos.rotulo}>Senha</Text>
      <TextInput style={estilos.input} secureTextEntry={true} value={senha} onChangeText={setSenha} />

      <View style={estilos.areaBotao}>
        <Button title="CADASTRAR" color="#27ae60" onPress={cadastrar} />
      </View>
    </ScrollView>
  );
}
