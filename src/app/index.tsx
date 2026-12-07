import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const lifts = [
  { name: 'SQUAT', weight: 385 },
  { name: 'BENCH', weight: 275 },
  { name: 'DEADLIFT', weight: 525 },
];

export default function HomeScreen() {
  const router = useRouter();
  const total = lifts.reduce((sum, lift) => sum + lift.weight, 0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.logo}>StrengthIQ</Text>

        <Text style={styles.subtitle}>YOUR TRAINING DASHBOARD</Text>
        <Text style={styles.heading}>Welcome, Rafan.</Text>
        <Text style={styles.description}>Let's get stronger hagoo boy!</Text>

        <View style={styles.cardRow}>
          {lifts.map((lift) => (
            <View key={lift.name} style={styles.card}>
              <Text style={styles.label}>{lift.name}</Text>
              <Text style={styles.weight}>{lift.weight}</Text>
              <Text style={styles.label}>lbs</Text>
            </View>
          ))}
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.label}>POWERLIFTING TOTAL</Text>
          <Text style={styles.total}>{total.toLocaleString()} lbs</Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/workout')}        >
          <Text style={styles.buttonText}>+ Log Workout</Text>
        </Pressable>

        <Text style={styles.sectionTitle}>Strength Progression</Text>

        <View style={styles.totalCard}>
          <Text style={styles.description}>
            Your training analytics will appear here.
          </Text>
        </View>

        <Text style={styles.footer}>STRENGTHIQ · PROTOTYPE V0.1</Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101114',
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  logo: {
    color: '#B6F34A',
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 35,
  },
  subtitle: {
    color: '#999DA5',
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 8,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },
  description: {
    color: '#999DA5',
    fontSize: 14,
    marginTop: 6,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 28,
  },
  card: {
    flex: 1,
    backgroundColor: '#1C1E24',
    borderRadius: 16,
    padding: 12,
  },
  label: {
    color: '#999DA5',
    fontSize: 11,
    fontWeight: '600',
  },
  weight: {
    color: '#B6F34A',
    fontSize: 30,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  totalCard: {
    backgroundColor: '#1C1E24',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  total: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#B6F34A',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: '#101114',
    fontSize: 17,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 30,
  },
  footer: {
    color: '#666A73',
    fontSize: 10,
    textAlign: 'center',
    letterSpacing: 2,
    marginTop: 35,
  },
});
