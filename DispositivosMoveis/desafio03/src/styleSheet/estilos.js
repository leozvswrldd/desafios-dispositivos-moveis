import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#ecf0f1' },
  cabecalho: {
    height: 120, backgroundColor: '#2c3e50',
    alignItems: 'center', justifyContent: 'center', paddingTop: 30,
  },
  logo: { width: 50, height: 50 },
  tituloCabecalho: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  conteudo: { flex: 1, padding: 10 },
  item: {
    flexDirection: 'row', alignItems: 'center',
    marginTop: 10, height: 80, width: '100%', paddingHorizontal: 10,
  },
  bandeira: { width: 60, height: 40, marginRight: 12 },
  textos: { flex: 1 },
  nomePais: { fontSize: 18, fontWeight: 'bold' },
  textoInfo: { fontSize: 13 },
  rodape: {
    height: 50, backgroundColor: '#34495e',
    alignItems: 'center', justifyContent: 'center',
  },
  textoRodape: { color: '#fff', fontSize: 12 },
});
