import { useState } from 'react';
import { View, Text, TextInput, Switch, Button } from 'react-native';
import { estilos } from '../styleSheet/estilos';
import { avisar } from '../avisar';

export default function Reserva() {
  const [nome, setNome] = useState('');
  const [pessoas, setPessoas] = useState('');
  const [areaExterna, setAreaExterna] = useState(false);

  function reservar() {
    if (nome.trim() === '' || pessoas.trim() === '') {
      avisar('Preencha o nome e o número de pessoas.');
      return;
    }
    avisar(
      'Reserva confirmada para ' + nome + ': ' + pessoas + ' pessoa(s)' +
        (areaExterna ? ' na área externa.' : ' no salão.'),
      'Reserva'
    );
    setNome('');
    setPessoas('');
    setAreaExterna(false);
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.tituloTela}>Reservar Mesa</Text>

      <Text style={estilos.rotulo}>Nome</Text>
      <TextInput style={estilos.input} placeholder="Seu nome" value={nome} onChangeText={setNome} />

      <Text style={estilos.rotulo}>Número de pessoas</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex: 4"
        keyboardType="numeric"
        value={pessoas}
        onChangeText={setPessoas}
      />

      <View style={[estilos.linhaSwitch, { marginTop: 20 }]}>
        <Text style={estilos.textoSwitch}>Área externa</Text>
        <Switch value={areaExterna} onValueChange={setAreaExterna} />
      </View>

      <View style={estilos.areaBotao}>
        <Button title="RESERVAR" color="#8b2b30" onPress={reservar} />
      </View>
    </View>
  );
}
