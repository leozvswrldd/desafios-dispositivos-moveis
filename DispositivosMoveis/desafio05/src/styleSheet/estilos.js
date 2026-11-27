import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#fff', paddingTop: 40 },
  conteudo: { paddingHorizontal: 14, paddingBottom: 30 },
  banner: { width: '100%', height: 330, borderRadius: 16, marginBottom: 24 },
  aviso: {
    flexDirection: 'row', alignItems: 'center',
    padding: 14, borderRadius: 4, borderWidth: 1, marginBottom: 12,
  },
  iconeAviso: { marginRight: 14 },
  textoAviso: { flex: 1, fontSize: 15, lineHeight: 22 },
  destaque: { fontWeight: 'bold' },
  divisor: { height: 1, backgroundColor: '#ddd', marginVertical: 14 },
  areaTags: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: {
    backgroundColor: '#2d8fd5', paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: 3, marginRight: 8, marginBottom: 8,
  },
  textoTag: { color: '#fff', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' },
});
