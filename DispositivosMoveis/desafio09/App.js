import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { MaterialIcons } from '@expo/vector-icons';

import Home from './src/Telas/Home';
import Receitas from './src/Telas/Receitas';
import Cardapio from './src/Telas/Cardapio';
import Reserva from './src/Telas/Reserva';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#8b2b30' },
          headerTintColor: '#fff',
          drawerActiveTintColor: '#8b2b30',
          drawerLabelStyle: { fontSize: 16 },
        }}
      >
        <Drawer.Screen
          name="Home"
          component={Home}
          options={{ drawerIcon: ({ color }) => <MaterialIcons name="home" size={24} color={color} /> }}
        />
        <Drawer.Screen
          name="Receitas"
          component={Receitas}
          options={{ drawerIcon: ({ color }) => <MaterialIcons name="menu-book" size={24} color={color} /> }}
        />
        <Drawer.Screen
          name="Cardápio"
          component={Cardapio}
          options={{ drawerIcon: ({ color }) => <MaterialIcons name="restaurant-menu" size={24} color={color} /> }}
        />
        <Drawer.Screen
          name="Reserva"
          component={Reserva}
          options={{ drawerIcon: ({ color }) => <MaterialIcons name="event-seat" size={24} color={color} /> }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
