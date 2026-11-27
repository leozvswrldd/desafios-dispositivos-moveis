import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#ecf0f1' },
  cabecalho: {
    height: 110, backgroundColor: '#1e272e',
    alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 12,
  },
  tituloCabecalho: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  conteudo: { flex: 1, padding: 10 },
  item: {
    flexDirection: 'row', backgroundColor: '#fff',
    marginBottom: 10, padding: 10, borderRadius: 6, alignItems: 'center',
  },
  textos: { flex: 1, paddingRight: 10 },
  titulo: { fontSize: 12, fontWeight: 'bold', color: '#e17055', textTransform: 'uppercase' },
  manchete: { fontSize: 16, fontWeight: 'bold', marginVertical: 4 },
  data: { fontSize: 12, color: '#888' },
  imagem: { width: 80, height: 80, borderRadius: 6 },
  rodape: { height: 45, backgroundColor: '#1e272e', alignItems: 'center', justifyContent: 'center' },
  textoRodape: { color: '#fff', fontSize: 12 },
});
