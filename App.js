import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import LoginScreen from './src/pages/Login/LoginScreen';
import HomeScreen from './src/pages/Home/HomeScreen';
import AboutScreen from './src/pages/Sobre/AboutScreen';
import ContactScreen from './src/pages/Contato/ContactScreen';
import Toolbar from './src/components/Toolbar/Toolbar';
import { colors } from './src/styles/colors';

export default function App() {
  const [screen, setScreen] = useState('Login');

  function navigate(nextScreen) {
    setScreen(nextScreen);
  }

  function logout() {
    setScreen('Login');
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />
      {screen !== 'Login' && (
        <Toolbar
          title={screen}
          onHome={() => navigate('Home')}
          onLogout={logout}
          showHome={screen !== 'Home'}
        />
      )}
      {screen === 'Login' && <LoginScreen onLogin={() => navigate('Home')} />}
      {screen === 'Home' && <HomeScreen onNavigate={navigate} />}
      {screen === 'Sobre' && <AboutScreen />}
      {screen === 'Contato' && <ContactScreen />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
