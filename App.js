import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from '@gluestack-ui/config'; 

import FormsScreen from './Screens/FormsScreen';

const Drawer = createDrawerNavigator();

const MI_NOMBRE = "Sharon Itzel López Delgado"; 
const COLOR_DE_BARRA = "darkorange"; 

function RootDrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Forms" // La pantalla de Forms será la principal
      screenOptions={{
        // Configuración de la barra de herramientas (header)
        headerStyle: {
          backgroundColor: COLOR_DE_BARRA, // Color elegido para la barra [cite: 4]
        },
        headerTintColor: '#fff', // Color del texto y del ícono del menú
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        drawerActiveTintColor: COLOR_DE_BARRA,
      }}
    >
      <Drawer.Screen
        name="Forms"
        component={FormsScreen}
        options={{
          title: MI_NOMBRE,
        }}
      />
      </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <GluestackUIProvider config={config}>
      <NavigationContainer>
        <RootDrawerNavigator />
      </NavigationContainer>
    </GluestackUIProvider>
  );
}