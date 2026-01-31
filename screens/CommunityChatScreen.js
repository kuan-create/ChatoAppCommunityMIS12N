import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CommunityChatScreen({ onBack }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}><Ionicons name="chevron-back" size={28} color="#2B68E6" /></TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>Crypto Winners</Text>
          <Text style={styles.subtitle}>4,412 Members</Text>
        </View>
        <Ionicons name="ellipsis-vertical" size={24} color="#666" />
      </View>

      <ScrollView contentContainerStyle={styles.chatArea}>
        <View style={styles.msgContainer}>
          <Image source={{ uri: 'https://i.pravatar.cc/100?u=9' }} style={styles.msgAvatar} />
          <View style={styles.messageBox}>
            <Text style={styles.msgText}>
              Quickprimetrade LTD is an Australian based investment company that trades Cryptocurrency and other Natural resources...
            </Text>
            <Text style={styles.msgTime}>08:30 AM</Text>
          </View>
        </View>

        <View style={styles.msgContainer}>
          <Image source={{ uri: 'https://i.pravatar.cc/100?u=12' }} style={styles.msgAvatar} />
          <View style={styles.messageBox}>
            <Text style={styles.msgText}>Congratulations..... Our company needs (Male & Female) working from home.</Text>
            <Text style={styles.msgTime}>08:30 AM</Text>
          </View>
        </View>
      </ScrollView>

      {/* Панель вступления */}
      <View style={styles.joinPanel}>
        <Text style={styles.joinTitle}>Crypto Winners</Text>
        <Text style={styles.joinDesc}>Let's talk about cryptocurrencies! Money, Bitcoin News, Updates, Trends!</Text>
        <TouchableOpacity style={styles.joinBtn}>
          <Text style={styles.joinBtnText}>Join Community</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFF' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#fff' },
  headerInfo: { flex: 1, marginLeft: 15 },
  title: { fontWeight: 'bold', fontSize: 16 },
  subtitle: { fontSize: 12, color: '#8E8E93' },
  chatArea: { padding: 15 },
  msgContainer: { flexDirection: 'row', marginBottom: 20 },
  msgAvatar: { width: 35, height: 35, borderRadius: 10 },
  messageBox: { flex: 1, marginLeft: 10, backgroundColor: '#fff', padding: 12, borderRadius: 15, borderTopLeftRadius: 0 },
  msgText: { fontSize: 14, color: '#333', lineHeight: 20 },
  msgTime: { fontSize: 10, color: '#8E8E93', marginTop: 5, textAlign: 'right' },
  joinPanel: { backgroundColor: '#fff', padding: 25, borderTopLeftRadius: 30, borderTopRightRadius: 30, elevation: 20 },
  joinTitle: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  joinDesc: { textAlign: 'center', color: '#666', marginVertical: 15, fontSize: 14 },
  joinBtn: { backgroundColor: '#2B68E6', padding: 16, borderRadius: 18, alignItems: 'center' },
  joinBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});