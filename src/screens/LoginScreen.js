import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  Text,
  Alert
} from 'react-native';

import {
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';

import { auth } from '../config/firebase';

import * as LocalAuthentication from 'expo-local-authentication';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {

    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

      const user = userCredential.user;

      if (!user.emailVerified) {

        await signOut(auth);

        Alert.alert(
          'Verifikasi Email',
          'Cek email dan verifikasi terlebih dahulu.'
        );

        return;
      }

      Alert.alert(
        'Berhasil',
        'Welcome back!'
      );

    } catch (e) {

      Alert.alert(
        'Login gagal',
        e.message
      );

    }
  };

  const handleBiometric = async () => {

    try {

      const compatible =
        await LocalAuthentication.hasHardwareAsync();

      if (!compatible) {

        Alert.alert(
          'Error',
          'Perangkat tidak mendukung biometric'
        );

        return;
      }

      const enrolled =
        await LocalAuthentication.isEnrolledAsync();

      if (!enrolled) {

        Alert.alert(
          'Error',
          'Belum ada fingerprint / Face ID'
        );

        return;
      }

      const result =
        await LocalAuthentication.authenticateAsync({
          promptMessage:
            'Login dengan biometric',

          fallbackLabel:
            'Gunakan Password',

          cancelLabel:
            'Batal',
        });

      if (result.success) {

        Alert.alert(
          'Berhasil',
          'Fingerprint berhasil'
        );

      } else {

        Alert.alert(
          'Gagal',
          'Biometric dibatalkan'
        );

      }

    } catch (e) {

      Alert.alert(
        'Error',
        e.message
      );

    }
  };

  return (

    <View style={{ padding: 20 }}>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button
        title="Login"
        onPress={handleLogin}
      />

      <Button
        title="Biometric Login"
        onPress={handleBiometric}
      />

      <Text
        onPress={() =>
          navigation.navigate('Register')
        }
      >
        Belum punya akun? Daftar
      </Text>

      <Text
        onPress={() =>
          navigation.navigate(
            'ForgotPassword'
          )
        }
      >
        Lupa password?
      </Text>

    </View>
  );
}