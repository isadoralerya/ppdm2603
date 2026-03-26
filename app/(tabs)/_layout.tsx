import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs 
    screenOptions={{
      headerStyle: {
        backgroundColor: "#ff381e"
      },
      headerTintColor: "#fff",
      headerTitleStyle: {
        fontWeight: "bold"
      }
    }}
    >
    <Tabs.Screen
    name="index"
    options={{
      title: "Home"
    }}
    />
    <Tabs.Screen
    name="explore"
    options={{
      title: "Explorar"
    }}
    />
    </Tabs>
  );
}