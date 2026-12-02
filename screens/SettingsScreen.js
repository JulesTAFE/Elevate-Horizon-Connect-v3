import { Button, Text, View } from 'react-native';

export default function SettingsScreen() {
  return (
    <View>
      <Text style={{ fontSize: 30, marginBottom: 50, marginTop: 20, marginLeft: 10 }}>Settings</Text>
      <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginBottom: 5, marginLeft: 10, marginRight: 10 }}>
        <Button style={{ marginTop: 30 }} title="Toggle Night Mode" onPress={() => alert('Night Mode Toggled')}/>
      </View>
      <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginBottom: 5, marginLeft: 10, marginRight: 10 }}>
        <Button title="Toggle Sound" onPress={() => alert('Sound Toggled')}/>
      </View>
      <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginBottom: 5, marginLeft: 10, marginRight: 10 }}>
        <Button title="Toggle Larger Text Size" onPress={() => alert('Large Text Size Toggled')}/>      
      </View>
    </View>
  );
}