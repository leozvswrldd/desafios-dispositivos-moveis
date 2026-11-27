import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TelaLogin from './src/Telas/TelaLogin';
import TelaCadastro from './src/Telas/TelaCadastro';
import TelaBemVindo from './src/Telas/TelaBemVindo';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerTitleAlign: 'center' }}>
        <Stack.Screen name="Login" component={TelaLogin} />
        <Stack.Screen name="Cadastro" component={TelaCadastro} options={{ title: 'Criar Conta' }} />
        <Stack.Screen name="BemVindo" component={TelaBemVindo} options={{ title: 'Bem-vindo' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
