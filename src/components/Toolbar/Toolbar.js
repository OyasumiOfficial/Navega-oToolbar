import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, StatusBar } from 'react-native';
import { colors } from '../../styles/colors';

export default function Toolbar({ title, onHome, onLogout, showHome }) {
  return (
    <View style={styles.toolbarContainer}>
      <View style={styles.toolbar}>
        <View style={styles.left}>
          {showHome && (
            <TouchableOpacity onPress={onHome} style={styles.backButton}>
              <Text style={styles.backText}>‹ Home</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.title}>{title}</Text>
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.logout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  toolbarContainer: {
    backgroundColor: colors.kokushoku,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  toolbar: {
    minHeight: 64, 
    paddingHorizontal: 18, 
    paddingVertical: 12,
    backgroundColor: colors.kokushoku, 
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'space-between'
  },

  left: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1 
  },

  backButton: { 
    marginRight: 12 
  },

  backText: { 
    color: colors.ravine, 
    fontSize: 14, 
    fontWeight: '600' 
  },

  title: { 
    color: '#FFFFFF', 
    fontSize: 20, 
    fontWeight: '700' 
  },

  logout: { 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 10, 
    backgroundColor: colors.mechriteRed 
  },

  logoutText: { 
    color: '#FFFFFF', 
    fontWeight: '700' 
  },
});
