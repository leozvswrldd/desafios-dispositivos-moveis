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
    backgroundColor: '#2980b9', marginTop: 10,
    height: 60, width: '100%', justifyContent: 'center', alignItems: 'center',
  },
  textoItem: { color: '#fff', fontSize: 16 },
  rodape: {
    height: 50, backgroundColor: '#34495e',
    alignItems: 'center', justifyContent: 'center',
  },
  textoRodape: { color: '#fff', fontSize: 12 },
});
