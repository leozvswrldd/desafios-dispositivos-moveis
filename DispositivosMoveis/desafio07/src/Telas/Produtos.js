import { useContext } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { CarrinhoContext } from '../CarrinhoContext';
import { estilos } from '../styleSheet/estilos';

const produtos = [
  { id: '1', emoji: '🎮', nome: 'Controle Retrô', preco: 129.9 },
  { id: '2', emoji: '👕', nome: 'Camiseta Pixel Art', preco: 69.9 },
  { id: '3', emoji: '☕', nome: 'Caneca Gamer', preco: 39.9 },
  { id: '4', emoji: '🗡️', nome: 'Action Figure Samurai', preco: 199.9 },
  { id: '5', emoji: '🖱️', nome: 'Mousepad XL', preco: 59.9 },
  { id: '6', emoji: '🍄', nome: 'Chaveiro Cogumelo', preco: 14.9 },
];

export default function Produtos() {
  const { adicionar } = useContext(CarrinhoContext);

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>Loja Geek</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={estilos.card}>
            <Text style={estilos.emoji}>{item.emoji}</Text>
            <View style={estilos.infoCard}>
              <Text style={estilos.nome}>{item.nome}</Text>
              <Text style={estilos.preco}>R$ {item.preco.toFixed(2).replace('.', ',')}</Text>
            </View>
            <Button title="ADICIONAR" color="#2196F3" onPress={() => adicionar(item)} />
          </View>
        )}
      />
    </View>
  );
}
