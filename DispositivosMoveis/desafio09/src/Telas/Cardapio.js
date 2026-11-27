import { View, Text, SectionList } from 'react-native';
import { estilos } from '../styleSheet/estilos';

const secoes = [
  {
    title: 'Entradas',
    data: [
      { id: '1', nome: 'Bruschetta', preco: 18.9 },
      { id: '2', nome: 'Bolinho de Bacalhau', preco: 24.9 },
    ],
  },
  {
    title: 'Pratos Principais',
    data: [
      { id: '3', nome: 'Risoto de Cogumelos', preco: 49.9 },
      { id: '4', nome: 'Lasanha à Bolonhesa', preco: 44.9 },
      { id: '5', nome: 'Frango Grelhado', preco: 39.9 },
    ],
  },
  {
    title: 'Sobremesas',
    data: [
      { id: '6', nome: 'Pudim de Leite', preco: 15.9 },
      { id: '7', nome: 'Petit Gâteau', preco: 22.9 },
    ],
  },
];

export default function Cardapio() {
  return (
    <View style={estilos.tela}>
      <Text style={estilos.tituloTela}>Cardápio</Text>
      <SectionList
        sections={secoes}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => <Text style={estilos.secao}>{section.title}</Text>}
        renderItem={({ item }) => (
          <View style={estilos.itemCardapio}>
            <Text style={estilos.nome}>{item.nome}</Text>
            <Text style={estilos.preco}>R$ {item.preco.toFixed(2).replace('.', ',')}</Text>
          </View>
        )}
      />
    </View>
  );
}
