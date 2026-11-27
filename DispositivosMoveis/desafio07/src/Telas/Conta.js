import { useState } from 'react';
import { View, Text, TextInput, Switch } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { estilos } from '../styleSheet/estilos';

export default function Conta() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [receberOfertas, setReceberOfertas] = useState(true);

  return (
    <View style={estilos.tela}>
      <View style={estilos.avatar}>
        <MaterialIcons name="person" size={64} color="#1e1e2f" />
      </View>

      <Text style={estilos.rotulo}>Nome</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={estilos.rotulo}>E-mail</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <View style={estilos.linhaSwitch}>
        <Text style={estilos.textoSwitch}>Receber ofertas por e-mail</Text>
        <Switch value={receberOfertas} onValueChange={setReceberOfertas} />
      </View>

      <Text style={estilos.saudacao}>
        {nome === '' ? 'Olá, visitante!' : 'Olá, ' + nome + '!'}
      </Text>
    </View>
  );
}
