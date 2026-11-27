import { View, Text } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Rodape(props) {
  const nome = props.nome;
  const data = props.data;

  return (
    <View id="rodape" style={estilos.rodape}>
      <Text style={estilos.textoRodape}>{nome} - {data}</Text>
    </View>
  );
}
