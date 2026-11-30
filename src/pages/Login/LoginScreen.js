import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import { colors } from '../../styles/colors';

// Credenciais de demonstração: aluno / 123456
export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin() {
    if (!username.trim()) {
      Alert.alert('Campo obrigatório', 'Informe o usuário.');
      return;
    }
    if (!password) {
      Alert.alert('Campo obrigatório', 'Informe a senha.');
      return;
    }
    if (username.trim() === 'aluno' && password === '123456') {
      setUsername('');
      setPassword('');
      onLogin();
    } else {
      Alert.alert('Login inválido', 'Usuário ou senha inválidos.');
    }
  }

  function clearFields() {
    setUsername('');
    setPassword('');
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        <View style={styles.logoCircle}><Text style={styles.logo}>AS</Text></View>
        <Text style={styles.brand}>Arantes Studio</Text>
        <Text style={styles.heading}>Bem-vindo</Text>
        <Text style={styles.subtitle}>Entre para conhecer nosso espaço digital.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Usuário</Text>
          <TextInput
            value={username} onChangeText={setUsername} placeholder="Digite seu usuário" placeholderTextColor="#8B8498"       
            autoCapitalize="none" style={styles.input} returnKeyType="next" />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            value={password} onChangeText={setPassword} placeholder="Digite sua senha" placeholderTextColor="#8B8498" 
            secureTextEntry={!showPassword} style={styles.input} onSubmitEditing={handleLogin} />

          <Text onPress={() => setShowPassword(!showPassword)} style={styles.toggle}>
            {showPassword ? 'Ocultar senha' : 'Mostrar senha'}

          </Text>
          <PrimaryButton label="Entrar" onPress={handleLogin} />
          <PrimaryButton label="Limpar campos" onPress={clearFields} secondary />
        </View>

        <Text style={styles.footnote}>Login demonstrativo</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    alignItems: 'center' 
    },

  logoCircle: { 
      width: 76,
      height: 72, 
      borderRadius: 40, 
    backgroundColor: colors.mechriteRed,
    alignItems: 'center',
    justifyContent: 'center' 
  },

  logo: { 
    color: colors.ravine, 
    fontSize: 40
  },

  brand: {
    color: colors.mechriteRed, 
    fontSize: 24, 
    fontWeight: '800', 
    marginTop: 10 
  },

  heading: { 
    fontSize: 27, 
    fontWeight: '800', 
    color: colors.ravine, 
    marginTop: 22 
  },

  subtitle: { 
    color: colors.ravine, 
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 22 
  },

  card: { 
    width: '100%', 
    backgroundColor: colors.eclipse, 
    padding: 20, 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: 
    colors.eclipse 
  },

  label: { 
    color: colors.ravine, 
    fontWeight: '700', 
    marginBottom: 8, 
    marginTop: 10 
  },

  input: { 
    borderWidth: 1, 
    borderColor: colors.eclipse, 
    borderRadius: 12,
    padding: 13, 
    color: colors.ravine, 
    fontSize: 16, 
    backgroundColor: colors.youngNight 
  },

  toggle: { 
    color: colors.ravine, 
    fontWeight: '600', 
    alignSelf: 'center', 
    marginTop: 10 
  },
  footnote: { 
    color: colors.ravine, 
    fontSize: 12, 
    marginTop: 18, 
    textAlign: 'center' 
  },
});
