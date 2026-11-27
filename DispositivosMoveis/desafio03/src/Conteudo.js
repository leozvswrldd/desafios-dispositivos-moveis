import { ScrollView } from 'react-native';
import { estilos } from './styleSheet/estilos';
import Item from './Item';

export default function Conteudo() {
  const arrayPaises = ['Brasil', 'Argentina', 'Chile', 'Portugal', 'Espanha', 'Itália', 'França', 'Alemanha'];
  const arrayCodigos = ['br', 'ar', 'cl', 'pt', 'es', 'it', 'fr', 'de'];
  const arrayHabitantes = ['213 mi', '46 mi', '19 mi', '10 mi', '48 mi', '59 mi', '68 mi', '84 mi'];
  const arrayPib = ['US$ 2,2 tri', 'US$ 0,6 tri', 'US$ 0,3 tri', 'US$ 0,3 tri', 'US$ 1,6 tri', 'US$ 2,3 tri', 'US$ 3,1 tri', 'US$ 4,5 tri'];
  const arrayCoresFundo = ['#27ae60', '#3498db', '#e74c3c', '#c0392b', '#f1c40f', '#16a085', '#2980b9', '#7f8c8d'];
  const arrayCoresTexto = ['#fff', '#fff', '#fff', '#fff', '#000', '#fff', '#fff', '#fff'];
  const itens = [];

  for (let i = 0; i < arrayPaises.length; i++) {
    itens.push(
      <Item
        key={i}
        nomePais={arrayPaises[i]}
        corFundo={arrayCoresFundo[i]}
        corTexto={arrayCoresTexto[i]}
        bandeira={`https://flagcdn.com/w160/${arrayCodigos[i]}.png`}
        habitantes={arrayHabitantes[i]}
        pib={arrayPib[i]}
      />
    );
  }

  return <ScrollView id="conteudo" style={estilos.conteudo}>{itens}</ScrollView>;
}
