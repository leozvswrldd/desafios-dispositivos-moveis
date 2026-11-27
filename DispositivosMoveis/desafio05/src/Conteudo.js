import { View, Image, ScrollView } from 'react-native';
import { estilos } from './styleSheet/estilos';
import Aviso from './Aviso';
import Tag from './Tag';

export default function Conteudo() {
  const arrayIcones = ['logo-whatsapp', 'book', 'logo-google'];
  const arrayCoresFundo = ['#d9edd7', '#fcf3dc', '#d9eaf5'];
  const arrayCoresBorda = ['#c5e0c2', '#f1e3b8', '#c4dcec'];
  const arrayCoresTexto = ['#3c7a3f', '#8a6d3b', '#31708f'];
  const arrayTextos = [
    'Informações em primeira mão! Siga o canal do ICL Notícias no ',
    'Acesso total a mais de 300 cursos, materiais e séries! ',
    'Siga e acompanhe as atualizações do ICL Notícias também pelo ',
  ];
  const arrayDestaques = ['WhatsApp', 'Seja Membro ICL', 'Google News'];
  const arrayTags = ['Direito Autoral', 'Big Techs', 'Inteligência Artificial'];

  const avisos = [];
  for (let i = 0; i < arrayIcones.length; i++) {
    avisos.push(
      <Aviso
        key={i}
        icone={arrayIcones[i]}
        corFundo={arrayCoresFundo[i]}
        corBorda={arrayCoresBorda[i]}
        corTexto={arrayCoresTexto[i]}
        texto={arrayTextos[i]}
        destaque={arrayDestaques[i]}
      />
    );
  }

  const tags = [];
  for (let i = 0; i < arrayTags.length; i++) {
    tags.push(<Tag key={i} nome={arrayTags[i]} />);
  }

  return (
    <ScrollView contentContainerStyle={estilos.conteudo}>
      <Image style={estilos.banner} source={require('../assets/img/banner.png')} />
      {avisos}
      <View style={estilos.divisor} />
      <View style={estilos.areaTags}>{tags}</View>
    </ScrollView>
  );
}
