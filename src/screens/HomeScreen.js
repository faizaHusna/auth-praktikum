import React, { useEffect } from 'react';
import {
  View,
  Text,
  Button,
  Alert
} from 'react-native';

import { useAuth } from '../contexts/AuthContext';

export default function HomeScreen() {

  const { user, logout } = useAuth();

  useEffect(() => {

    const timer = setTimeout(() => {

      Alert.alert(
        'Session Habis',
        'Otomatis logout setelah 5 menit idle'
      );

      logout();

    }, 300000); 

    return () => clearTimeout(timer);

  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
      }}
    >

      <Text
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          marginBottom: 15
        }}
      >
        Halaman Home (Test)
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginBottom: 10
        }}
      >
        Selamat Datang
      </Text>

      <Text
        style={{
          marginBottom: 20
        }}
      >
        {user?.email}
      </Text>

      <Button
        title='Logout'
        onPress={logout}
      />

    </View>
  );
}