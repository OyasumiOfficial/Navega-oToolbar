import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

function ContactCard({ icon, title, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{title}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

export default function ContactScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Vamos conversar?</Text>
        <Text style={styles.headerText}>Estes são os canais de contato.</Text>
      </View>
      <ContactCard icon="☎" title="Telefone" value="(11) 98798-1234" />
      <ContactCard icon="✉" title="E-mail" value="contato@ArantesStudio.com" />
      <ContactCard icon="⌖" title="Endereço" value="Rua do limoeiro, 100 — São Paulo, SP" />
      <ContactCard icon="◷" title="Atendimento" value="Segunda a sexta, das 9h às 17h" />
      <Text style={styles.note}>Os dados acima são fictícios - Incluídos exclusivamente para a atividade acadêmica.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 22, 
    paddingBottom: 32 
  },

  header: { 
    backgroundColor: colors.mechriteRed, 
    borderRadius: 20, 
    padding: 22, 
    marginBottom: 18 
  },

  headerTitle: { 
    color: colors.ravine, 
    fontSize: 25, 
    fontWeight: '800' 
  },

  headerText: { 
    color: colors.ravine, 
    lineHeight: 22, 
    marginTop: 8 
  },

  card: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: colors.eclipse, 
    borderRadius: 16, 
    padding: 18, 
    borderWidth: 1, 
    borderColor: colors.youngNight, 
    marginBottom: 14 
  },

  icon: { 
    fontSize: 24, 
    color: colors.ravine, 
    marginRight: 16, 
    width: 34, 
    textAlign: 'center' 
  },

  label: { 
    color: colors.ravine, 
    fontWeight: '800', 
    marginBottom: 5 
  },

  value: { 
    color: colors.ravine, 
    lineHeight: 22 
  },

  note: { 
    color: colors.ravine, 
    fontSize: 12, 
    lineHeight: 18, 
    textAlign: 'center', 
    marginTop: 12 
  },
});
