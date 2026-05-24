import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const [note, setNote] = useState<string>('');
  const [notes, setNotes] = useState<string[]>([]);

  // Load notes when app starts
  useEffect(() => {
    loadNotes();
  }, []);

  // Load notes from storage
  const loadNotes = async () => {
    try {
      const storedNotes = await AsyncStorage.getItem('@user_notes');

      if (storedNotes !== null) {
        setNotes(JSON.parse(storedNotes));
      }
    } catch (error) {
      console.log('Error loading notes:', error);
    }
  };

  // Save note
  const saveNote = async () => {
    if (note.trim() === '') {
      return;
    }

    try {
      const updatedNotes = [...notes, note];

      setNotes(updatedNotes);

      await AsyncStorage.setItem(
        '@user_notes',
        JSON.stringify(updatedNotes)
      );

      setNote('');
    } catch (error) {
      console.log('Error saving notes:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Offline Notes App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your note"
        value={note}
        onChangeText={setNote}
      />

      <Button title="Save Note" onPress={saveNote} />

      <FlatList
        data={notes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.noteItem}>
            <Text>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },

  noteItem: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginTop: 10,
  },
});