import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Dashboard"
                }}
            />

            <Tabs.Screen 
                name="scanner"
                options={{
                    title: "Scanner"
                }}
            />

            <Tabs.Screen 
                name="history"
            />
        </Tabs>
    );
}