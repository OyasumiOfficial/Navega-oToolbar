import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import { colors } from '../../styles/colors';

export default function HomeScreen({ onNavigate }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>ARANTES STUDIO</Text>
        <Text style={styles.title}>Um espaço para ideias digitais.</Text>
        <Text style={styles.description}>
          Bem-vindo ao nosso protótipo institucional. Explore as páginas e conheça um pouco mais sobre o projeto.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Explore</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>✦ Sobre o projeto</Text>
        <Text style={styles.cardText}>Conheça nossa proposta, missão e valores.</Text>
        <PrimaryButton label="Conhecer" onPress={() => onNavigate('Sobre')} />
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>✉ Contato</Text>
        <Text style={styles.cardText}>Confira nossos canais de contato fictícios.</Text>
        <PrimaryButton label="Entrar em contato" onPress={() => onNavigate('Contato')} />
      </View>
      <Text style={styles.footer}>Atividade acadêmica - toolbar</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 22, 
    paddingBottom: 32
  },

  hero: { 
    backgroundColor: colors.mechriteRed, 
    borderRadius: 22, 
    padding: 24, 
    marginBottom: 24 
  },

  eyebrow: { 
    color: colors.ravine, 
    letterSpacing: 2, 
    fontWeight: '700', 
    fontSize: 12 
  },

  title: { 
    color: colors.ravine, 
    fontSize: 28, 
    fontWeight: '800', 
    marginTop: 12 
  },

  description: { 
    color: '#F2EDFF', 
    fontSize: 15, 
    lineHeight: 23, 
    marginTop: 12 
  },

  sectionTitle: { 
    color: colors.ravine, 
    fontWeight: '800', 
    fontSize: 20, 
    marginBottom: 12 
  },

  card: { 
    backgroundColor: colors.eclipse, 
    borderRadius: 18, 
    borderWidth: 1, 
    borderColor: colors.youngNight, 
    padding: 18, 
    marginBottom: 16 
  },

  cardTitle: { 
    color: colors.ravine, 
    fontWeight: '800', 
    fontSize: 18 
  },

  cardText: { 
    color: colors.ravine, 
    fontSize: 15, 
    marginTop: 8, 
    lineHeight: 22 
  },

  footer: { 
    color: colors.ravine, 
    textAlign: 'center', 
    marginTop: 10, 
    fontSize: 12 
  },
});

