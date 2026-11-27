import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#ecf0f1', justifyContent: 'center', padding: 24 },
  telaScroll: { backgroundColor: '#ecf0f1', padding: 24 },
  icone: {
    width: 90, height: 90, borderRadius: 45, backgroundColor: '#2c3e50',
    alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginBottom: 16,
  },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#2c3e50', textAlign: 'center', marginBottom: 20 },
  rotulo: { fontSize: 14, color: '#555', marginBottom: 4, marginTop: 12 },
  input: {
    backgroundColor: '#fff', borderRadius: 6, borderWidth: 1, borderColor: '#bdc3c7',
    paddingHorizontal: 10, height: 44, fontSize: 16,
  },
  areaBotao: { marginTop: 24 },
  linkCriar: { color: '#2980b9', fontSize: 16, textAlign: 'center', marginTop: 20, textDecorationLine: 'underline' },
  boasVindas: { fontSize: 26, fontWeight: 'bold', color: '#27ae60', textAlign: 'center', marginBottom: 24 },
  cartao: { backgroundColor: '#fff', borderRadius: 8, padding: 16 },
  linhaDado: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  nomeDado: { width: 110, fontWeight: 'bold', color: '#2c3e50' },
  valorDado: { flex: 1, color: '#333' },
});
