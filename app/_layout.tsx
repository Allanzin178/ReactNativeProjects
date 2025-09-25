import { Drawer } from "expo-router/drawer";

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#021123",
        },
        headerTintColor: "#FFF",
        headerShadowVisible: false,
        drawerStyle: {
          backgroundColor: "#021123",
        },
        drawerLabelStyle: {
          color: "#FFF",
        },
      }}
    >
      <Drawer.Screen
        name={"(tabs)/index"}
        options={{
          headerShown: false,
          drawerItemStyle: { display: 'none' }
        }}
      />

      <Drawer.Screen 
        name={"(tabs)/pomodoro"}
        options={{
            drawerLabel: 'Timer',
            title: 'Timer'
        }}
      />

      <Drawer.Screen 
        name={"(tabs)/tasks/index"}
        options={{
            drawerLabel: 'Tarefas',
            title: 'Tarefas'
        }}
      />
    </Drawer>
  );
}
