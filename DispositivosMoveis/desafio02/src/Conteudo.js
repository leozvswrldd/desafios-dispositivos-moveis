import { ScrollView } from 'react-native';
import { estilos } from './styleSheet/estilos';
import Item from './Item';

export default function Conteudo() {
  const arrayPaises = [
    'Brasil', 'Argentina', 'Chile', 'Uruguai', 'Paraguai',
    'Portugal', 'Espanha', 'Itália', 'França', 'Alemanha',
  ];
  const arrayCoresFundo = [
    '#27ae60', '#2980b9', '#c0392b', '#8e44ad', '#f39c12',
    '#16a085', '#2c3e50', '#d35400', '#7f8c8d', '#1abc9c',
  ];
  const arrayCoresTexto = [
    '#fff', '#fff', '#fff', '#fff', '#000',
    '#fff', '#fff', '#fff', '#fff', '#000',
  ];
  const itens = [];

  for (let i = 0; i < arrayPaises.length; i++) {
    itens.push(
      <Item
        key={i}
        nomePais={arrayPaises[i]}
        corFundo={arrayCoresFundo[i]}
        corTexto={arrayCoresTexto[i]}
      />
    );
  }

  return <ScrollView id="conteudo" style={estilos.conteudo}>{itens}</ScrollView>;
}
