import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#fdf6ee', padding: 16 },
  telaCentro: { flex: 1, backgroundColor: '#fdf6ee', padding: 16, alignItems: 'center' },
  logo: { width: 180, height: 180, borderRadius: 90, marginTop: 30, marginBottom: 20 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#8b2b30', textAlign: 'center' },
  texto: { fontSize: 16, color: '#333', textAlign: 'center', marginTop: 12, lineHeight: 24 },
  tituloTela: { fontSize: 22, fontWeight: 'bold', color: '#8b2b30', marginBottom: 12 },
  linhaSwitch: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12,
  },
  textoSwitch: { fontSize: 16, color: '#333' },
  card: {
    backgroundColor: '#fff', borderRadius: 8, padding: 14, marginBottom: 10,
    borderLeftWidth: 5, borderLeftColor: '#8b2b30',
  },
  nome: { fontSize: 17, fontWeight: 'bold', color: '#222' },
  detalhe: { fontSize: 14, color: '#777', marginTop: 2 },
  secao: {
    fontSize: 18, fontWeight: 'bold', color: '#fff', backgroundColor: '#8b2b30',
    paddingVertical: 6, paddingHorizontal: 10, marginTop: 10,
  },
  itemCardapio: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#e5d9cc',
  },
  preco: { fontSize: 16, color: '#8b2b30', fontWeight: 'bold' },
  rotulo: { fontSize: 15, color: '#555', marginBottom: 4, marginTop: 14 },
  input: {
    backgroundColor: '#fff', borderRadius: 6, borderWidth: 1, borderColor: '#ccc',
    paddingHorizontal: 10, height: 44, fontSize: 16,
  },
  areaBotao: { marginTop: 24 },
});
