import '../global.css';
import { Stack } from 'expo-router';
import { AppProvider } from '../lib/context/app-context';

export default function RootLayout() {
  return (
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
  );
}