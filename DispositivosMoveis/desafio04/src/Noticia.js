import { View, Text, Image } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Noticia(props) {
  const { titulo, manchete, data, imagem } = props;

  return (
    <View style={estilos.item}>
      <View style={estilos.textos}>
        <Text style={estilos.titulo}>{titulo}</Text>
        <Text style={estilos.manchete}>{manchete}</Text>
        <Text style={estilos.data}>{data}</Text>
      </View>
      <Image style={estilos.imagem} source={imagem} />
    </View>
  );
}
