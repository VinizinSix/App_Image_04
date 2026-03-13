import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#b9b9b9ff' }}>

      <View style={{
        backgroundColor: '#000000ff', height: 70, justifyContent: 'center', alignItems: 'center'
      }}>
        <Text style={{ 
          color: 'white', fontSize: 20, fontWeight: 'bold' }}>
          SANTOS FUTEBOL CLUBE
        </Text>
        <Text style={{ 
          color: 'white', fontSize: 12 }}>
          FOR YOR MY FRIEND
        </Text>
      </View>
      <View style={{
        flex: 1, alignItems: 'center', justifyContent: 'center'
      }}>
        <View style={{
          backgroundColor: '#0c0c0cff', width: 150, height: 150, borderRadius: 75,
          alignItems: 'center',justifyContent: 'center',marginBottom: 30
        }}>
          <Image
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Santos_Logo.png' }}
            style={{ width: 100, height: 100  }}
          />
        </View>
        <Text style={{
          fontSize: 20, fontWeight: 'bold', marginBottom: 20,
          textAlign: 'center'
        }}>
          SEMPRE SANTOS 
        </Text>
        <Text style={{
          fontSize: 16,
          textAlign: 'center',
          width: '70%',
          color: '#444'
        }}>
          Seja SANTOS, trabalhe menos e ganhe bem mais. Dê um adeus ao seu chefe!
        </Text>

      </View>

      <View style={{
        backgroundColor: '#000000ff',
        height: 50
      }} />

    </View>
  );
}

export default App;