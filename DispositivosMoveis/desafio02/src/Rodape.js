import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Rodape() {
  return (
    <View id="rodape" style={estilos.rodape}>
      <Text style={estilos.textoRodape}>Leo - 26/11/2026</Text>
    </View>
  );
}
