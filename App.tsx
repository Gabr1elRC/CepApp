import "react-native-gesture-handler";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./Src/Screens/HomeScreen";
import ListaScreen from "./Src/Screens/ListaScreen";

import ResultadoScreen from "./Src/Screens/ResultadoScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: "#0f172a",
          },
          headerTintColor: "white",
          contentStyle: {
            backgroundColor: "#0f172a",
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Buscar CEP",
          }}
        />

        <Stack.Screen
          name="Lista"
          component={ListaScreen}
          options={{
            title: "CEPs Salvos",
          }}
        />

        <Stack.Screen
            name="Resultado"
            component={ResultadoScreen}
            options={{ title: "Resultado" }}
            />
      </Stack.Navigator>
    </NavigationContainer>
  );
}