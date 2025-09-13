import '../global.css';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '../lib/context/app-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="project-form"
            options={{ presentation: 'modal' }}
          />
          <Stack.Screen name="project-details/[id]" />
        </Stack>
      </AppProvider>
    </SafeAreaProvider>
  );
}