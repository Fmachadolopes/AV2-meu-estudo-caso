import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Alunos' }} />
      <Stack.Screen name="detalhes/[id]" options={{ title: 'Detalhes' }} />
    </Stack>
  );
}