import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import { CarrinhoProvider } from './src/CarrinhoContext';
import Produtos from './src/Telas/Produtos';
import Carrinho from './src/Telas/Carrinho';
import Conta from './src/Telas/Conta';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <CarrinhoProvider>
      <StatusBar barStyle="light-content" backgroundColor="#1e1e2f" />
      <NavigationContainer>
        <Tab.Navigator
          initialRouteName="Produtos"
          screenOptions={{
            headerStyle: { backgroundColor: '#1e1e2f' },
            headerTintColor: '#fff',
            tabBarStyle: { backgroundColor: '#1e1e2f', height: 60 },
            tabBarActiveTintColor: '#f1c40f',
            tabBarInactiveTintColor: '#aaa',
            tabBarLabelStyle: { fontSize: 13, fontWeight: 'bold' },
          }}
        >
          <Tab.Screen
            name="Produtos"
            component={Produtos}
            options={{
              tabBarIcon: ({ color }) => <MaterialIcons name="store" size={26} color={color} />,
            }}
          />
          <Tab.Screen
            name="Carrinho"
            component={Carrinho}
            options={{
              tabBarIcon: ({ color }) => <MaterialIcons name="shopping-cart" size={26} color={color} />,
            }}
          />
          <Tab.Screen
            name="Conta"
            component={Conta}
            options={{
              tabBarIcon: ({ color }) => <MaterialIcons name="person" size={26} color={color} />,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </CarrinhoProvider>
  );
}
