import { View, Text, Image } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Cabecalho() {
  return (
    <View id="cabecalho" style={estilos.cabecalho}>
      <Image style={estilos.logo} source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} />
      <Text style={estilos.tituloCabecalho}>PAÍSES</Text>
    </View>
  );
}
