import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const FOR_YOU = [
  { id: '1', title: 'Stars Wars Torrent', members: '14,440 Members', tag: 'Movies', image: 'https://picsum.photos/seed/sw/200/120' },
  { id: '2', title: 'Crypto Art NFT', members: '6,510 Members', tag: 'Art', image: 'https://picsum.photos/seed/nft/200/120' },
];

export default function CommunitiesMainScreen({ onJoinGroup }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Рекламный баннер сверху */}
        <View style={styles.banner}>
          <View style={styles.bannerText}>
            <Text style={styles.bannerTitle}>Get 50 Coins</Text>
            <Text style={styles.bannerSub}>for your first community</Text>
            <View style={styles.pagination}><View style={styles.dotActive}/><View style={styles.dot}/><View style={styles.dot}/></View>
          </View>
          <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/5163/5163900.png' }} style={styles.bannerImg} />
        </View>

        <Text style={styles.sectionTitle}>For you</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {FOR_YOU.map(item => (
            <TouchableOpacity key={item.id} style={styles.card} onPress={onJoinGroup}>
              <Image source={{ uri: item.image }} style={styles.cardImg} />
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardMembers}>{item.members}</Text>
              <View style={styles.tag}><Text style={styles.tagText}>{item.tag}</Text></View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Communities by Interests</Text>
        <View style={styles.filterRow}>
          {['All', 'Movies', 'Art', 'Sports', 'Crypto'].map((f, i) => (
            <Text key={i} style={[styles.filterText, f === 'All' && styles.filterActive]}>{f}</Text>
          ))}
        </View>

        <View style={styles.grid}>
           <TouchableOpacity style={styles.gridItem} onPress={onJoinGroup}>
              <Image source={{ uri: 'https://picsum.photos/seed/tech/150/100' }} style={styles.gridImg} />
              <Text style={styles.gridTitle}>Tech World</Text>
              <View style={styles.tag}><Text style={styles.tagText}>Tech</Text></View>
           </TouchableOpacity>
           <TouchableOpacity style={styles.gridItem} onPress={onJoinGroup}>
              <Image source={{ uri: 'https://picsum.photos/seed/crypto/150/100' }} style={styles.gridImg} />
              <Text style={styles.gridTitle}>Crypto Insiders</Text>
              <View style={styles.tag}><Text style={styles.tagText}>Crypto</Text></View>
           </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  banner: { flexDirection: 'row', backgroundColor: '#F8FAFF', margin: 20, borderRadius: 25, padding: 20, alignItems: 'center' },
  bannerText: { flex: 1 },
  bannerTitle: { fontSize: 18, fontWeight: 'bold', color: '#2B68E6' },
  bannerSub: { fontSize: 14, color: '#666' },
  bannerImg: { width: 80, height: 80 },
  pagination: { flexDirection: 'row', marginTop: 10 },
  dotActive: { width: 15, height: 5, borderRadius: 5, backgroundColor: '#2B68E6', marginRight: 5 },
  dot: { width: 5, height: 5, borderRadius: 5, backgroundColor: '#D1D1D1', marginRight: 5 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 20, marginTop: 10 },
  horizontalScroll: { paddingLeft: 20, marginTop: 15 },
  card: { marginRight: 15, width: 160 },
  cardImg: { width: 160, height: 100, borderRadius: 15 },
  cardTitle: { fontWeight: 'bold', marginTop: 8 },
  cardMembers: { fontSize: 11, color: '#8E8E93' },
  tag: { alignSelf: 'flex-start', backgroundColor: '#F0F4F9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginTop: 5 },
  tagText: { fontSize: 10, color: '#2B68E6' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 20, marginTop: 20 },
  filterText: { marginRight: 20, color: '#8E8E93' },
  filterActive: { color: '#2B68E6', fontWeight: 'bold' },
  grid: { flexDirection: 'row', padding: 15 },
  gridItem: { flex: 1, margin: 5 },
  gridImg: { width: '100%', height: 90, borderRadius: 15 },
  gridTitle: { fontWeight: 'bold', fontSize: 13, marginTop: 5 }
});