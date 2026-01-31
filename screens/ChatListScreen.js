import React from 'react';
import { StyleSheet, View, FlatList, Text, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ChatCard } from '../components/ChatCard';

const MOCK_DATA = [
  { id: '1', name: 'Connor Frazier', message: 'What kind of music do you like and what app do you use?', time: '7:11 PM', unread: 16, avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Laura Levy', message: 'Hi Tina. How’s your night going?', time: '7:11 PM', unread: 2, avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'Ellen Lambert', message: 'Cool! 😊 let’s meet at 16:00 near the shopping mall', time: '7:11 PM', unread: 0, avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Timothy Steele', message: 'Yeas sure, but this is not something I like though', time: '7:11 PM', unread: 0, avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: '5', name: 'Lou Quinn', message: 'Congrats! after all this searches you finally made it!', time: '7:11 PM', unread: 0, avatar: 'https://i.pravatar.cc/150?u=5' },
  { id: '6', name: 'Josephine Gordon', message: 'I’m so tired of this day too much work to do!', time: '7:11 PM', unread: 0, avatar: 'https://i.pravatar.cc/150?u=6' },
  { id: '7', name: 'My Notes', message: 'Do not forget to take the dog out on Thursday night', time: '7:11 PM', unread: 0, isNotes: true },
];

export default function ChatListScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logoIcon}>
            <Ionicons name="chatbubbles" size={18} color="white" />
          </View>
          <Text style={styles.logoText}>Chato</Text>
        </View>
        <View style={styles.headerIcons}>
          <Ionicons name="camera-outline" size={26} color="black" style={styles.icon} />
          <Ionicons name="search-outline" size={26} color="black" />
        </View>
      </View>
      <FlatList
        data={MOCK_DATA}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ChatCard item={item} />}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15, alignItems: 'center' },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  logoIcon: { backgroundColor: '#2B68E6', width: 30, height: 30, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  logoText: { fontSize: 22, fontWeight: '800', color: '#2B68E6' },
  headerIcons: { flexDirection: 'row' },
  icon: { marginRight: 20 }
});