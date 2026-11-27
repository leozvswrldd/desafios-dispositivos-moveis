import { View } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Cabecalho from './src/Cabecalho';
import Conteudo from './src/Conteudo';
import Rodape from './src/Rodape';

export default function App() {
  return (
    <View style={estilos.tela}>
      <Cabecalho />
      <Conteudo />
      <Rodape />
    </View>
  );
}
