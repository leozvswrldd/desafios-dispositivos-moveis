import { View, Text, Image, Button, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

export default function Tela01() {
  const nav = useNavigation();

  const fatos = [
    'JavaScript nasceu em 1995 e roda em navegadores e servidores.',
    'É a base do React Native, usado nesta disciplina.',
    'É uma linguagem de tipagem dinâmica.',
    'Possui bibliotecas e frameworks como React e Node.js.',
  ];

  function proximaTela() {
    nav.navigate('Tela02');
  }

  function voltar() {
    nav.goBack();
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>JavaScript</Text>
      <Image style={estilos.imagem} source={require('../../assets/img/javascript.png')} />
      <FlatList
        style={estilos.lista}
        data={fatos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={estilos.texto}>• {item}</Text>}
      />
      <View style={estilos.areaBotoes}>
        <Button title="VOLTAR" color="#2196F3" onPress={voltar} />
        <Button title="PRÓXIMO" color="#2196F3" onPress={proximaTela} />
      </View>
    </View>
  );
}
