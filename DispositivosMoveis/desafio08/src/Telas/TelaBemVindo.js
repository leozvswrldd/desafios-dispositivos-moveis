import { View, Text, Button } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

export default function TelaBemVindo() {
  const nav = useNavigation();
  const route = useRoute();
  const usuario = route.params.usuario;

  const dados = [
    ['Nome', usuario.nome],
    ['E-mail', usuario.email],
    ['Telefone', usuario.telefone],
    ['Data nasc.', usuario.dataNasc],
    ['Login', usuario.login],
    ['Senha', '•'.repeat(usuario.senha.length)],
  ];

  function sair() {
    nav.navigate('Login');
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.boasVindas}>Olá {usuario.nome}!! Seja bem vindo!</Text>

      <View style={estilos.cartao}>
        {dados.map((linha, i) => (
          <View key={i} style={estilos.linhaDado}>
            <Text style={estilos.nomeDado}>{linha[0]}</Text>
            <Text style={estilos.valorDado}>{linha[1]}</Text>
          </View>
        ))}
      </View>

      <View style={estilos.areaBotao}>
        <Button title="SAIR" color="#2980b9" onPress={sair} />
      </View>
    </View>
  );
}
