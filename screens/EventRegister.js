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
            <Text style={{ marginTop: 20, fontSize: 20, marginLeft: 10  }}> Full Name:</Text>
            <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginLeft: 10, marginRight: 10 }}>
                <TextInput
                    style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                    placeholder="Enter Your Name"
                    value={name}
                    onChangeText={setName}
                    />
            </View>
            <Text style={{ marginTop: 15, fontSize: 20, marginLeft: 10  }}> Date of Birth:</Text>
            <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginLeft: 10, marginRight: 10, marginBottom: 5  }}>
            <TextInput
                style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                placeholder="Enter Your Date of Birth"
                value={dob}
                onChangeText={setDob}
                />
            </View>
            <Text style={{ marginTop: 15, fontSize: 20, marginLeft: 10  }}>Email Address</Text>
            <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginLeft: 10, marginRight: 10, marginBottom: 5  }}>
                <TextInput
                    style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                    placeholder="Enter Your Email Address"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>
            <Text style={{ marginTop: 15, fontSize: 20, marginLeft: 10  }}>Mobile Phone Numer</Text>
            <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginLeft: 10, marginRight: 10, marginBottom: 5  }}>
                <TextInput
                    style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 2, height: 40 }}
                    placeholder="Enter Your Mobile Phone Number"
                    value={phone}
                 onChangeText={setPhone}
                    />
            </View>
            <View style={{ borderWidth: 2, borderColor: '#333333', borderRadius: 4, marginTop: 15, marginLeft: 10, marginRight: 10 }}>
                <Button title="Save" onPress={() => alert('You are now registered')}/>
            </View>
        
        </View>  
    );
}