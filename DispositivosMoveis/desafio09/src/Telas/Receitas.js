import { useState } from 'react';
import { View, Text, Switch, FlatList } from 'react-native';
import { estilos } from '../styleSheet/estilos';

const receitas = [
  { id: '1', nome: 'Risoto de Cogumelos', tempo: '40 min', vegetariana: true },
  { id: '2', nome: 'Lasanha à Bolonhesa', tempo: '1h 10min', vegetariana: false },
  { id: '3', nome: 'Salada Caprese', tempo: '10 min', vegetariana: true },
  { id: '4', nome: 'Frango Grelhado com Legumes', tempo: '35 min', vegetariana: false },
  { id: '5', nome: 'Panqueca de Espinafre', tempo: '30 min', vegetariana: true },
  { id: '6', nome: 'Feijoada Completa', tempo: '3h', vegetariana: false },
];

export default function Receitas() {
  const [soVegetarianas, setSoVegetarianas] = useState(false);

  const dados = soVegetarianas ? receitas.filter((r) => r.vegetariana) : receitas;

  return (
    <View style={estilos.tela}>
      <Text style={estilos.tituloTela}>Nossas Receitas</Text>
      <View style={estilos.linhaSwitch}>
        <Text style={estilos.textoSwitch}>Mostrar apenas vegetarianas</Text>
        <Switch value={soVegetarianas} onValueChange={setSoVegetarianas} />
      </View>
      <FlatList
        data={dados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={estilos.card}>
            <Text style={estilos.nome}>{item.nome}</Text>
            <Text style={estilos.detalhe}>
              Preparo: {item.tempo} {item.vegetariana ? '• Vegetariana' : ''}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
