import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#2b2b40', padding: 14 },
  titulo: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#3a3a55',
    borderRadius: 8, padding: 12, marginBottom: 10,
  },
  emoji: { fontSize: 36, marginRight: 14 },
  infoCard: { flex: 1 },
  nome: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  preco: { color: '#f1c40f', fontSize: 14, marginTop: 2 },
  vazio: { color: '#aaa', fontSize: 16, textAlign: 'center', marginTop: 40 },
  totalArea: {
    borderTopWidth: 1, borderTopColor: '#555', paddingTop: 12, marginTop: 6,
  },
  total: { color: '#fff', fontSize: 20, fontWeight: 'bold', textAlign: 'right' },
  avatar: {
    width: 100, height: 100, borderRadius: 50, backgroundColor: '#f1c40f',
    alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginVertical: 16,
  },
  rotulo: { color: '#ccc', fontSize: 14, marginBottom: 4, marginTop: 12 },
  input: {
    backgroundColor: '#fff', borderRadius: 6, paddingHorizontal: 10, height: 44, fontSize: 16,
  },
  linhaSwitch: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20,
  },
  textoSwitch: { color: '#fff', fontSize: 16 },
  saudacao: { color: '#fff', fontSize: 18, textAlign: 'center', marginTop: 24 },
});
