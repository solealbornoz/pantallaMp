import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>SA</Text>
        </View>
        <Text style={styles.greeting}>Hola Soledad</Text>
        <Ionicons name="notifications-outline" size={24} color="#fff" style={styles.bell} />
      </View>

      {/* Balance Card */}
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardLabel}>Disponible</Text>
          <Text style={styles.cardLink}>Mis movimientos</Text>
        </View>
        <View style={styles.cardRow}>
          <Text style={styles.balance}>$ 0,01</Text>
          <Ionicons name="eye-off-outline" size={20} color="#888" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    // Para un degradado real, usa expo-linear-gradient. Aquí solo color de fondo.
    backgroundColor: '#4FC3F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  avatar: {
    backgroundColor: '#90caf9',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  greeting: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  bell: {
    marginLeft: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 16,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardLabel: {
    color: '#888',
    fontSize: 14,
  },
  cardLink: {
    color: '#888',
    fontSize: 14,
  },
  balance: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
  },
});
