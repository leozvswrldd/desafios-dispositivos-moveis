import { Alert, Platform } from 'react-native';

// Alert.alert não aparece no navegador (web), então usamos window.alert nesse caso
export function avisar(mensagem, titulo = 'Atenção') {
  if (Platform.OS === 'web') {
    window.alert(mensagem);
  } else {
    Alert.alert(titulo, mensagem);
  }
}
