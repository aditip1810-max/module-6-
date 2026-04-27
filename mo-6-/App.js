import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import * as Network from 'expo-network';

export default function App() {
  const [isConnected, setIsConnected] = useState(true);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkNetworkAndFetch();
  }, []);

  const checkNetworkAndFetch = async () => {
    const state = await Network.getNetworkStateAsync();
    setIsConnected(state.isConnected);

    if (state.isConnected) {
      fetchCharacters();
    }
  };

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://swapi.dev/api/people/');
      const data = await response.json();
      setCharacters(data.results);
    } catch (error) {
      console.log('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // 🚫 No Internet UI
  if (!isConnected) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          No internet connection. Please check your network.
        </Text>
        <Button title="Retry" onPress={checkNetworkAndFetch} />
      </View>
    );
  }

  // ⏳ Loading UI
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading Star Wars characters...</Text>
      </View>
    );
  }

  // ✅ Main App UI
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Star Wars Characters</Text>

      <FlatList
        data={characters}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name}</Text>
        )}
      />

      <Button title="Refresh" onPress={checkNetworkAndFetch} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  item: {
    fontSize: 18,
    padding: 8,
    borderBottomWidth: 1,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
});