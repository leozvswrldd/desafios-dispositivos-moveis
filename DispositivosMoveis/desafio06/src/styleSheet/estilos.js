import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  tela: {
    flex: 1, backgroundColor: '#1e272e',
    alignItems: 'center', padding: 20,
  },
  titulo: { color: '#fff', fontSize: 32, fontWeight: 'bold', marginTop: 10, textAlign: 'center' },
  imagem: {
    width: 150, height: 150, borderRadius: 75,
    borderWidth: 8, borderColor: '#000', marginVertical: 20,
  },
  subtitulo: { color: '#fff', fontSize: 18, textAlign: 'center', marginBottom: 20 },
  lista: { width: '100%', flexGrow: 0 },
  texto: { color: '#fff', fontSize: 16, marginBottom: 12 },
  areaSwitch: {
    flexDirection: 'row', alignItems: 'center', marginTop: 10,
  },
  textoSwitch: { color: '#fff', fontSize: 15, marginRight: 10 },
  areaBotoes: {
    position: 'absolute', bottom: 40, flexDirection: 'row', gap: 20,
  },
});
