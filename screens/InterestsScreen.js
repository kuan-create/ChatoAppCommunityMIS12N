import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const INTERESTS = [
  { id: '1', name: 'Movies', emoji: '🎬' },
  { id: '2', name: 'Finance', emoji: '📊' },
  { id: '3', name: 'Sports', emoji: '⚽' },
  { id: '4', name: 'Art', emoji: '🎨' },
  { id: '5', name: 'Crypto', emoji: '₿' },
  { id: '6', name: 'Music', emoji: '🎵' },
  { id: '7', name: 'Food', emoji: '🍟' },
  { id: '8', name: 'Games', emoji: '🕹️' },
  { id: '9', name: 'Tech', emoji: '💻' },
  { id: '10', name: 'News', emoji: '🗞️' },
  { id: '11', name: 'Health', emoji: '❤️' },
  { id: '12', name: 'Science', emoji: '🛸' },
];

export default function InterestsScreen({ onNext }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#2B68E6" />
        </TouchableOpacity>
        <View style={styles.logoRow}>
          <View style={styles.blueDot} />
          <Text style={styles.logoText}>Chato</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <Text style={styles.title}>Pick 3 or more interests</Text>

      <FlatList
        data={INTERESTS}
        numColumns={3}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.cardText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.mainButton} onPress={onNext}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onNext}>
          <Text style={styles.skipText}>I'll do it later</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15 },
  backBtn: { backgroundColor: '#F0F4F9', padding: 8, borderRadius: 12 },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  blueDot: { width: 18, height: 18, borderRadius: 6, backgroundColor: '#2B68E6', marginRight: 8 },
  logoText: { fontSize: 20, fontWeight: '800', color: '#2B68E6' },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  list: { paddingHorizontal: 15 },
  card: {
    flex: 1,
    aspectRatio: 1,
    margin: 8,
    backgroundColor: '#F8FAFF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: { fontSize: 32, marginBottom: 8 },
  cardText: { fontSize: 14, color: '#444', fontWeight: '500' },
  footer: { padding: 20 },
  mainButton: { backgroundColor: '#2B68E6', padding: 18, borderRadius: 18, alignItems: 'center', marginBottom: 15 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  skipText: { color: '#8E8E93', textAlign: 'center', fontSize: 14 }
});