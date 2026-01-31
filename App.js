import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import ChatListScreen from './screens/ChatListScreen';
import InterestsScreen from './screens/InterestsScreen';
import TopicsScreen from './screens/TopicsScreen';
import CommunitiesMainScreen from './screens/CommunitiesMainScreen';
import CommunityChatScreen from './screens/CommunityChatScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('Chats');
  const [showPopup, setShowPopup] = useState(true);
  const [step, setStep] = useState('main'); // 'main', 'onboarding', 'communities', 'chat'
  const [onboardingSubStep, setOnboardingSubStep] = useState(1);

  // Логика навигации
  const renderScreen = () => {
    if (step === 'onboarding') {
      return onboardingSubStep === 1 ? (
        <InterestsScreen onNext={() => setOnboardingSubStep(2)} />
      ) : (
        <TopicsScreen onFinish={() => setStep('communities')} />
      );
    }

    if (step === 'chat') return <CommunityChatScreen onBack={() => setStep('communities')} />;

    if (activeTab === 'Communities' || step === 'communities') {
      return <CommunitiesMainScreen onJoinGroup={() => setStep('chat')} />;
    }

    return <ChatListScreen />;
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>{renderScreen()}</View>

      {/* Pop-up (показываем только на главном экране чатов) */}
      {showPopup && activeTab === 'Chats' && step === 'main' && (
        <View style={styles.overlay}>
          <View style={styles.popup}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setShowPopup(false)}>
              <Ionicons name="close" size={24} color="#2B68E6" />
            </TouchableOpacity>
            <Ionicons name="people-circle" size={100} color="#2B68E6" style={{marginVertical: 10}} />
            <Text style={styles.popupTitle}>Join a community</Text>
            <Text style={styles.popupSub}>Join your first community and get 50 coins!</Text>
            <TouchableOpacity style={styles.joinBtn} onPress={() => { setShowPopup(false); setStep('onboarding'); }}>
              <Text style={styles.joinBtnText}>Join now</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Навигация (скрываем, если мы внутри чата или онбординга) */}
      {step !== 'onboarding' && step !== 'chat' && (
        <View style={styles.tabBar}>
          <TabButton name="Chats" icon="chatbubble" label="Chats" active={activeTab} onPress={(t) => {setActiveTab(t); setStep('main')}} />
          <TabButton name="Calls" icon="call" label="Calls" active={activeTab} onPress={setActiveTab} />
          <View style={styles.mainBtnContainer}>
            <TouchableOpacity style={styles.mainBtn} onPress={() => {setActiveTab('Chats'); setStep('main')}}>
              <Ionicons name="chatbubble-ellipses" size={30} color="white" />
            </TouchableOpacity>
          </View>
          <TabButton name="Communities" icon="people" label="Groups" active={activeTab} onPress={(t) => {setActiveTab(t); setStep('communities')}} />
          <TabButton name="More" icon="menu" label="More" active={activeTab} onPress={setActiveTab} />
        </View>
      )}
    </View>
  );
}

const TabButton = ({ name, icon, label, active, onPress }) => (
  <TouchableOpacity style={styles.tabItem} onPress={() => onPress(name)}>
    <Ionicons name={active === name ? icon : `${icon}-outline`} size={24} color={active === name ? '#2B68E6' : '#8E8E93'} />
    <Text style={[styles.tabText, { color: active === name ? '#2B68E6' : '#8E8E93' }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  popup: { width: '85%', backgroundColor: '#fff', borderRadius: 30, padding: 25, alignItems: 'center' },
  closeBtn: { alignSelf: 'flex-end' },
  popupTitle: { fontSize: 22, fontWeight: 'bold' },
  popupSub: { textAlign: 'center', color: '#666', marginVertical: 15 },
  joinBtn: { backgroundColor: '#2B68E6', width: '100%', padding: 15, borderRadius: 15, alignItems: 'center' },
  joinBtnText: { color: '#fff', fontWeight: 'bold' },
  tabBar: { flexDirection: 'row', height: 90, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee', paddingBottom: 20 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabText: { fontSize: 10, marginTop: 4 },
  mainBtnContainer: { width: 70, alignItems: 'center', justifyContent: 'center' },
  mainBtn: { backgroundColor: '#2B68E6', width: 60, height: 60, borderRadius: 30, marginTop: -40, justifyContent: 'center', alignItems: 'center', elevation: 10 }
});