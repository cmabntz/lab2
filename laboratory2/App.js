import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <View style={styles.card}>
        <Image source={require('./assets/astolfo.png')} style={styles.image} />

        <Text style={styles.label}>Name:</Text>
        <Text style={styles.info}>Clarence Michael A. Benitez</Text>

        <Text style={styles.label}>Age:</Text>
        <Text style={styles.info}>20</Text>

        <Text style={styles.label}>Course/Year/Section:</Text>
        <Text style={styles.info}>BS in Computer Science / 3rd Year / BSCS 3-3</Text>

        <Text style={styles.label}>About Me:</Text>
        <Text style={styles.info}>
          An aspiring Computer Science student with mediocre skills.
        </Text>

        <Text style={styles.label}>Achievements:</Text>
        <Text style={styles.info}>
          • Dean’s Lister (2023–2025){"\n"}
        </Text>

        <Text style={styles.label}>Skills:</Text>
        <Text style={styles.info}>
          • C++ / Java / JavaScript{"\n"}
          • Web Development{"\n"}
          • UI/UX Logic{"\n"}
          • Problem Solving
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#b05e5e',
    alignItems: 'center',      // centers horizontally
    justifyContent: 'center',  // centers vertically
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,

    // 👇 centers all items inside the card
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#c35f5f',
    marginTop: 10,
    textAlign: 'center',
  },
  info: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    lineHeight: 22,
    textAlign: 'center',
  },
});
