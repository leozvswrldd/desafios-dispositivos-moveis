import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Cabecalho() {
  return (
    <View id="cabecalho" style={estilos.cabecalho}>
      <Text style={estilos.tituloCabecalho}>NOTÍCIAS DE VIDEOGAMES</Text>
    </View>
  );
}
