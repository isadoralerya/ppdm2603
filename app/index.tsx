import { router } from "expo-router";
import { useEffect } from "react";
import { Text, View } from 'react-native';

export default function Splash() {

    useEffect(() => {

        setTimeout(() => {
        router.replace("/(tabs)");
    }, 3000);

}, []);

return (
    <View>
        <Text>Splash Tela - SENAI</Text>
    </View>
);
    }
