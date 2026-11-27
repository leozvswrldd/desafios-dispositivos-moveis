import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Item(props) {
  const nomePais = props.nomePais;
  const corFundo = props.corFundo;
  const corTexto = props.corTexto;

  return (
    <View style={[estilos.item, { backgroundColor: corFundo }]}>
      <Text style={[estilos.textoItem, { color: corTexto }]}>{nomePais}</Text>
    </View>
  );
}
