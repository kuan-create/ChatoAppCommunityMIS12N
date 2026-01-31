import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SECTIONS = [
  { title: 'Movies', emoji: '🎬', topics: ['Documentary', 'Superheros', 'Star Wars', 'Actors', 'Horror', 'Foreign Films', 'Mystery', 'Romance', 'Thriller', 'Drama'] },
  { title: 'Sports', emoji: '⚽', topics: ['Lebron James', 'Baseball', 'NBA', 'NCAA', 'Climbing'] },
  { title: 'Art', emoji: '🎨', topics: ['NFT', 'Painting', 'Drawing', 'Illustration', 'Graphic design'] },
];

export default function TopicsScreen({ onFinish }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}><Ionicons name="chevron-back" size={24} color="#2B68E6" /></TouchableOpacity>
        <View style={styles.logoRow}>
          <View style={styles.blueDot} />
          <Text style={styles.logoText}>Chato</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Pick 4 or more topics</Text>
        
        {SECTIONS.map((section, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.emoji} {section.title}</Text>
            <View style={styles.chipGrid}>
              {section.topics.map((topic, i) => (
                <TouchableOpacity key={i} style={styles.chip}>
                  <Text style={styles.chipText}>{topic}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.mainButton} onPress={onFinish}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
        <Text style={styles.skipText}>I'll do it later</Text>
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
  scroll: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 25 },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 15, color: '#1A1A1A' },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { borderWidth: 1, borderColor: '#E5E5E5', borderRadius: 25, paddingHorizontal: 16, paddingVertical: 8, marginRight: 10, marginBottom: 12 },
  chipText: { color: '#666', fontSize: 14, fontWeight: '500' },
  footer: { padding: 20 },
  mainButton: { backgroundColor: '#2B68E6', padding: 18, borderRadius: 18, alignItems: 'center', marginBottom: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  skipText: { color: '#8E8E93', textAlign: 'center' }
});