import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { estilos } from './styleSheet/estilos';

export default function Aviso(props) {
  const { icone, corFundo, corBorda, corTexto, texto, destaque } = props;

  return (
    <View style={[estilos.aviso, { backgroundColor: corFundo, borderColor: corBorda }]}>
      <Ionicons style={estilos.iconeAviso} name={icone} size={26} color={corTexto} />
      <Text style={[estilos.textoAviso, { color: corTexto }]}>
        {texto}
        <Text style={estilos.destaque}>{destaque}</Text>
      </Text>
    </View>
  );
}
