import { View, Text, Image, Button, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { estilos } from '../styleSheet/estilos';

export default function Tela03() {
  const nav = useNavigation();

  const fatos = [
    'SQL é a linguagem padrão para consultar bancos de dados relacionais.',
    'Comandos básicos: SELECT, INSERT, UPDATE e DELETE.',
    'É usada em SQL Server, MySQL, PostgreSQL e outros.',
    'Essencial para quem trabalha com dados e administração de bancos.',
  ];

  function voltar() {
    nav.goBack();
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.titulo}>SQL</Text>
      <Image style={estilos.imagem} source={require('../../assets/img/sql.png')} />
      <FlatList
        style={estilos.lista}
        data={fatos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={estilos.texto}>• {item}</Text>}
      />
      <View style={estilos.areaBotoes}>
        <Button title="VOLTAR" color="#2196F3" onPress={voltar} />
      </View>
    </View>
  );
}
