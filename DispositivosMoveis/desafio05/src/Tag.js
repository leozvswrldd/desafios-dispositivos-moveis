import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Tag(props) {
  return (
    <View style={estilos.tag}>
      <Text style={estilos.textoTag}>{props.nome}</Text>
    </View>
  );
}
