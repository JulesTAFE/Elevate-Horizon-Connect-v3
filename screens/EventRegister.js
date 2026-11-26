import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function FormScreen() {
    const [name, setName] = useState ("");
    const [dob, setDob] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    return (
        <View>
            <Text style={{ marginTop: 10, fontSize: 25 }}> Event Reigster </Text>
            <Text style={{ marginTop: 20, fontSize: 20  }}> Full Name:</Text>
            <TextInput
                style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                placeholder="Enter Your Name"
                value={name}
                onChangeText={setName}
                />
            <Text style={{ marginTop: 20, fontSize: 20  }}> Date of Birth:</Text>
            <TextInput
                style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                placeholder="Enter Your Date of Birth"
                value={dob}
                onChangeText={setDob}
                />
            <Text style={{ marginTop: 20, fontSize: 20  }}>Email Address</Text>
            <TextInput
                style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                placeholder="Enter Your Email Address"
                value={email}
                onChangeText={setEmail}
                />
            <Text style={{ marginTop: 20, fontSize: 20  }}>Mobile Phone Numer</Text>
            <TextInput
                style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                placeholder="Enter Your Mobile Phone Number"
                value={phone}
                onChangeText={setPhone}
                />
            <Button title="Save" onPress={() => alert('You are now registered')}/>
        
        </View>  
    );
}