import { View } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Cabecalho from './src/Cabecalho';
import Conteudo from './src/Conteudo';
import Rodape from './src/Rodape';

export default function App() {
  return (
    <View style={estilos.tela}>
      <Cabecalho imagem="https://picsum.photos/id/1015/100/100" />
      <Conteudo />
      <Rodape nome="Leo" data="26/11/2026" />
    </View>
  );
}
