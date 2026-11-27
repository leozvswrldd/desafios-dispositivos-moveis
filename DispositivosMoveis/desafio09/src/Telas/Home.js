import { View, Text, Image } from 'react-native';
import { estilos } from '../styleSheet/estilos';

export default function Home() {
  return (
    <View style={estilos.telaCentro}>
      <Image style={estilos.logo} source={require('../../assets/img/logo.png')} />
      <Text style={estilos.titulo}>Sabor & Cia</Text>
      <Text style={estilos.texto}>
        Bem-vindo ao nosso restaurante!{'\n'}
        Abra o menu lateral para ver as receitas, o cardápio e fazer sua reserva.
      </Text>
    </View>
  );
}
