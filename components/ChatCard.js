import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export const ChatCard = ({ item }) => (
  <TouchableOpacity style={styles.container}>
    {item.isNotes ? (
      <View style={[styles.avatar, styles.notesIcon]}>
        <View style={styles.notesCircle}>
          <Ionicons name="document-text" size={30} color="#8e8e93" />
        </View>
      </View>
    ) : (
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
    )}
    
    <View style={styles.content}>
      <View style={styles.row}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.message} numberOfLines={1}>{item.message}</Text>
        {item.unread > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.unread}</Text>
          </View>
        )}
      </View>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 12, alignItems: 'center' },
  avatar: { width: 60, height: 60, borderRadius: 20 },
  notesIcon: { backgroundColor: '#F0F4F9', justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, marginLeft: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  name: { fontSize: 17, fontWeight: '700', color: '#1A1A1A' },
  time: { fontSize: 12, color: '#8e8e93' },
  message: { fontSize: 14, color: '#8e8e93', flex: 1, marginRight: 10 },
  badge: { backgroundColor: '#2B68E6', borderRadius: 10, minWidth: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
});