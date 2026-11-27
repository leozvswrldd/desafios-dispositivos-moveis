import { View, Text, Image } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Cabecalho(props) {
  const imagem = props.imagem;

  return (
    <View id="cabecalho" style={estilos.cabecalho}>
      <Image style={estilos.logo} source={{ uri: imagem }} />
      <Text style={estilos.tituloCabecalho}>PAÍSES</Text>
    </View>
  );
}
