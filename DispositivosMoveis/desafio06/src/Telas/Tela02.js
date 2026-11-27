import { useState } from 'react';
import { View, Text, Image, Button, FlatList, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

export default function Tela02() {
  const nav = useNavigation();
  const [mostrarExtra, setMostrarExtra] = useState(false);

  const fatos = [
    'Python foi criado por Guido van Rossum e lançado em 1991.',
    'Tem sintaxe simples e fácil de ler.',
    'É muito usado em análise de dados e inteligência artificial.',
  ];
  const extra = 'O nome vem do grupo de humor Monty Python, e não da cobra.';
  const dados = mostrarExtra ? [...fatos, extra] : fatos;

  function proximaTela() {
    nav.navigate('Tela03');
  }

  function voltar() {
    nav.goBack();
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Python</Text>
      <Image style={estilos.imagem} source={require('../../assets/img/python.png')} />
      <FlatList
        style={estilos.lista}
        data={dados}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={estilos.texto}>• {item}</Text>}
      />
      <View style={estilos.areaSwitch}>
        <Text style={estilos.textoSwitch}>Mostrar curiosidade extra</Text>
        <Switch value={mostrarExtra} onValueChange={setMostrarExtra} />
      </View>
      <View style={estilos.areaBotoes}>
        <Button title="VOLTAR" color="#2196F3" onPress={voltar} />
        <Button title="PRÓXIMO" color="#2196F3" onPress={proximaTela} />
      </View>
    </View>
  );
}
