import { ScrollView } from 'react-native';
import { estilos } from './styleSheet/estilos';
import Noticia from './Noticia';

export default function Conteudo() {
  const arrayTitulos = ['Consoles', 'Portáteis', 'Realidade Virtual', 'eSports', 'Retrô'];
  const arrayManchetes = [
    'Nova geração de consoles aposta em jogos em 4K e 120 fps',
    'Consoles portáteis voltam a ganhar espaço entre os jogadores',
    'Jogos em realidade virtual ficam mais acessíveis ao público',
    'Campeonatos de eSports atraem milhões de espectadores',
    'Fliperamas e jogos clássicos voltam à moda entre colecionadores',
  ];
  const arrayDatas = ['20/11/2026', '18/11/2026', '15/11/2026', '12/11/2026', '10/11/2026'];
  const arrayImagens = [
    require('../assets/img/console.png'),
    require('../assets/img/portatil.png'),
    require('../assets/img/vr.png'),
    require('../assets/img/esports.png'),
    require('../assets/img/retro.png'),
  ];
  const itens = [];

  for (let i = 0; i < arrayTitulos.length; i++) {
    itens.push(
      <Noticia
        key={i}
        titulo={arrayTitulos[i]}
        manchete={arrayManchetes[i]}
        data={arrayDatas[i]}
        imagem={arrayImagens[i]}
      />
    );
  }

  return <ScrollView id="conteudo" style={estilos.conteudo}>{itens}</ScrollView>;
}
