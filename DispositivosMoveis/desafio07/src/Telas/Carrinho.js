import { useContext } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { CarrinhoContext } from '../CarrinhoContext';
import { estilos } from '../styleSheet/estilos';

export default function Carrinho() {
  const { itens, remover } = useContext(CarrinhoContext);

  let total = 0;
  for (let i = 0; i < itens.length; i++) {
    total = total + itens[i].preco;
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Meu Carrinho</Text>
      <FlatList
        data={itens}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={<Text style={estilos.vazio}>Seu carrinho está vazio.</Text>}
        renderItem={({ item, index }) => (
          <View style={estilos.card}>
            <Text style={estilos.emoji}>{item.emoji}</Text>
            <View style={estilos.infoCard}>
              <Text style={estilos.nome}>{item.nome}</Text>
              <Text style={estilos.preco}>R$ {item.preco.toFixed(2).replace('.', ',')}</Text>
            </View>
            <Button title="REMOVER" color="#e74c3c" onPress={() => remover(index)} />
          </View>
        )}
      />
      <View style={estilos.totalArea}>
        <Text style={estilos.total}>Total: R$ {total.toFixed(2).replace('.', ',')}</Text>
      </View>
    </View>
  );
}
