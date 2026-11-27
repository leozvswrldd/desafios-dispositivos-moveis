import { View, Text, Image } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Item(props) {
  const { nomePais, corFundo, corTexto, bandeira, habitantes, pib } = props;

  return (
    <View style={[estilos.item, { backgroundColor: corFundo }]}>
      <Image style={estilos.bandeira} source={{ uri: bandeira }} />
      <View style={estilos.textos}>
        <Text style={[estilos.nomePais, { color: corTexto }]}>{nomePais}</Text>
        <Text style={[estilos.textoInfo, { color: corTexto }]}>Habitantes: {habitantes}</Text>
        <Text style={[estilos.textoInfo, { color: corTexto }]}>PIB: {pib}</Text>
      </View>
    </View>
  );
}
