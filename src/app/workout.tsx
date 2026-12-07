
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type WorkoutSet = {
  weight: string;
  reps: string;
  rpe: string;
};

export default function WorkoutScreen() {
  const router = useRouter();

  const [exercise, setExercise] = useState('Squat');

  const [sets, setSets] = useState<WorkoutSet[]>([
    { weight: '', reps: '', rpe: '' },
  ]);

  function addSet() {
    setSets(previous => [
      ...previous,
      { weight: '', reps: '', rpe: '' },
    ]);
  }

  function removeSet(index: number) {
    setSets(previous =>
      previous.filter((_, i) => i !== index)
    );
  }

  function updateSet(
    index: number,
    field: keyof WorkoutSet,
    value: string
  ) {
    setSets(previous =>
      previous.map((set, i) =>
        i === index ? { ...set, [field]: value } : set
      )
    );
  }

  const estimatedMax = Math.max(
    0,
    ...sets.map(set => {
      const weight = Number(set.weight);
      const reps = Number(set.reps);

      if (weight <= 0 || reps <= 0) return 0;
      if (reps === 1) return weight;

      return weight * (1 + reps / 30);
    })
  );

  function saveWorkout() {
    const valid = sets.length > 0 && sets.every(set =>
      Number(set.weight) > 0 &&
      Number.isFinite(Number(set.weight)) &&
      Number(set.reps) > 0 &&
      Number.isInteger(Number(set.reps)) &&
      (set.rpe === '' ||
        (Number(set.rpe) >= 1 && Number(set.rpe) <= 10))
    );

    if (!valid) {
      Alert.alert(
        'Check your sets',
        'Enter valid weights, reps, and RPE values.'
      );
      return;
    }

    Alert.alert(
      'Workout complete!',
      `${exercise}: ${sets.length} sets.\nEstimated max: ${Math.round(estimatedMax)} lbs.\n\nPermanent saving is coming next.`
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable onPress={() => router.replace('/')}>
          <Text style={styles.back}>‹ Dashboard</Text>
        </Pressable>

        <Text style={styles.logo}>StrengthIQ</Text>
        <Text style={styles.heading}>Log Workout</Text>

        <Text style={styles.label}>SELECT EXERCISE</Text>

        <View style={styles.exerciseRow}>
          {['Squat', 'Bench', 'Deadlift'].map(lift => (
            <Pressable
              key={lift}
              onPress={() => setExercise(lift)}
              style={[
                styles.exerciseButton,
                exercise === lift && styles.selected,
              ]}
            >
              <Text style={[
                styles.exerciseText,
                exercise === lift && styles.selectedText,
              ]}>
                {lift}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.setRow}>
          <Text style={styles.setNumber}>SET</Text>
          <Text style={styles.columnLabel}>WEIGHT</Text>
          <Text style={styles.columnLabel}>REPS</Text>
          <Text style={styles.columnLabel}>RPE</Text>
          <View style={{ width: 24 }} />
        </View>

        {sets.map((set, index) => (
          <View key={index} style={styles.setRow}>
            <Text style={styles.setNumber}>
              {index + 1}
            </Text>

            <TextInput
              style={styles.input}
              placeholder="lbs"
              placeholderTextColor="#666A73"
              keyboardType="decimal-pad"
              value={set.weight}
              onChangeText={value =>
                updateSet(index, 'weight', value)
              }
            />

            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#666A73"
              keyboardType="number-pad"
              value={set.reps}
              onChangeText={value =>
                updateSet(index, 'reps', value)
              }
            />

            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#666A73"
              keyboardType="decimal-pad"
              value={set.rpe}
              onChangeText={value =>
                updateSet(index, 'rpe', value)
              }
            />

            <Pressable onPress={() => removeSet(index)}>
              <Text style={styles.remove}>×</Text>
            </Pressable>
          </View>
        ))}

        <Pressable style={styles.addButton} onPress={addSet}>
          <Text style={styles.addText}>+ Add Set</Text>
        </Pressable>

        <View style={styles.maxCard}>
          <Text style={styles.label}>
            ESTIMATED ONE-REP MAX
          </Text>
          <Text style={styles.maxValue}>
            {Math.round(estimatedMax)} lbs
          </Text>
          <Text style={styles.note}>
            Calculated using the Epley formula
          </Text>
        </View>

        <Pressable style={styles.saveButton} onPress={saveWorkout}>
          <Text style={styles.saveText}>Save Workout</Text>
        </Pressable>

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
  back: {
    color: '#B6F34A',
    fontSize: 16,
    marginBottom: 20,
  },
  logo: {
    color: '#B6F34A',
    fontSize: 22,
    fontWeight: '900',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 28,
  },
  label: {
    color: '#999DA5',
    fontSize: 11,
    letterSpacing: 1,
    fontWeight: '600',
  },
  exerciseRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
    marginBottom: 28,
  },
  exerciseButton: {
    flex: 1,
    backgroundColor: '#1C1E24',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  selected: {
    backgroundColor: '#B6F34A',
  },
  exerciseText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  selectedText: {
    color: '#101114',
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  setNumber: {
    color: '#B6F34A',
    width: 30,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  columnLabel: {
    flex: 1,
    color: '#999DA5',
    fontSize: 10,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#1C1E24',
    color: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 14,
    textAlign: 'center',
    fontSize: 17,
  },
  remove: {
    color: '#FF6B6B',
    fontSize: 24,
    width: 24,
    textAlign: 'center',
  },
  addButton: {
    borderWidth: 1,
    borderColor: '#45474D',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  addText: {
    color: '#B6F34A',
    fontWeight: '600',
  },
  maxCard: {
    backgroundColor: '#1C1E24',
    padding: 20,
    borderRadius: 16,
    marginTop: 24,
  },
  maxValue: {
    color: '#B6F34A',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 10,
  },
  note: {
    color: '#999DA5',
    fontSize: 12,
    marginTop: 6,
  },
  saveButton: {
    backgroundColor: '#B6F34A',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  saveText: {
    color: '#101114',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
