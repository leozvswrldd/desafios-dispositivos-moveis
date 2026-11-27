import { View, Text, Image, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

export default function Principal() {
  const nav = useNavigation();

  function proximaTela() {
    nav.navigate('Tela01');
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Stack Navigation - parte 2</Text>
      <Image style={estilos.imagem} source={require('../../assets/img/codigo.png')} />
      <Text style={estilos.subtitulo}>LINGUAGENS DE PROGRAMAÇÃO</Text>
      <View style={estilos.areaBotoes}>
        <Button title="INICIAR" color="#2196F3" onPress={proximaTela} />
      </View>
    </View>
  );
}
