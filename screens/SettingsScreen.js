import { Button, Text, View } from 'react-native';

export default function SettingsScreen() {
  return (
    <View>
      <Text style={{ fontSize: 30, marginBottom: 50 }}>Settings</Text>
      <Button style={{ marginTop: 30 }} title="Toggle Night Mode" onPress={() => alert('Night Mode Toggled')}/>
      <Button title="Toggle Sound" onPress={() => alert('Sound Toggled')}/>
      <Button title="Toggle Larger Text Size" onPress={() => alert('Large Text Size Toggled')}/>      
    </View>
  );
}