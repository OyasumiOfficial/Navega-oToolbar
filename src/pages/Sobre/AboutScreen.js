import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

function InfoBlock({ title, text }) {
  return (
    <View style={styles.block}>
      <Text style={styles.blockTitle}>{title}</Text>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.symbol}>✦</Text>
        <Text style={styles.name}>Arantes Studio</Text>
        <Text style={styles.tagline}>Ideias, tecnologia e criatividade.</Text>
      </View>
      <Text style={styles.intro}>
        A Arantes Studio é uma empresa fictícia criada para demonstrar organização de telas, navegação e componentes em uma aplicação mobile.
      </Text>

      <InfoBlock title="Nossa missão" text="Criar experiências digitais simples, acolhedoras e acessíveis, colocando a clareza e a criatividade em primeiro lugar." />

      <InfoBlock title="Nossa visão" text="Ser uma referência fictícia em experiências digitais que aproximam pessoas e tecnologia." />

      <InfoBlock title="Nossos valores" text="Criatividade, colaboração, simplicidade, responsabilidade e aprendizado contínuo." />
      <View style={styles.version}><Text style={styles.text}>Empresa: Arantes Studio</Text><Text style={styles.text}>Versão: 1.0.0</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 22, 
    paddingBottom: 32 
  },

  banner: { 
    alignItems: 'center', 
    backgroundColor: colors.mechriteRed, 
    padding: 24, 
    borderRadius: 22 
  },

  symbol: { 
    color: colors.ravine, 
    fontSize: 38 
  },

  name: { 
    color: colors.ravine, 
    fontSize: 24, 
    fontWeight: '800', 
    marginTop: 8 
  },

  tagline: { 
    color: colors.ravine, 
    marginTop: 8 
  },

  intro: { 
    color: colors.ravine, 
    lineHeight: 24, 
    fontSize: 15, 
    marginVertical: 20 
  },

  block: { 
    backgroundColor: colors.eclipse, 
    borderColor: colors.youngNight, 
    borderWidth: 1, 
    borderRadius: 16, 
    padding: 18, 
    marginBottom: 14 
  },

  blockTitle: { 
    color: colors.ravine, 
    fontWeight: '800', 
    fontSize: 17, 
    marginBottom: 8 
  },

  text: { 
    color: colors.ravine, 
    lineHeight: 22 
  },

  version: { 
    padding: 16, 
    marginTop: 4 
  },
});

