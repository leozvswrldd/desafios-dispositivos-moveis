import { View, Text, ScrollView } from 'react-native';
import { estilos } from './styleSheet/estilos';

export default function Conteudo() {
  const arrayPaises = [
    'Brasil', 'Argentina', 'Chile', 'Uruguai', 'Paraguai',
    'Portugal', 'Espanha', 'Itália', 'França', 'Alemanha',
  ];
  const itens = [];

  for (let i = 0; i < arrayPaises.length; i++) {
    itens.push(
      <View key={i} style={estilos.item}>
        <Text style={estilos.textoItem}>{arrayPaises[i]}</Text>
      </View>
    );
  }

  return (
    <ScrollView id="conteudo" style={estilos.conteudo}>
      {itens}
    </ScrollView>
  );
}
