import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CustomInput from './CustomInput';

export default function LoginScreen(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = () => {
    console.log('E-posta:', email);
    console.log('Şifre:', password);
  };

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Giriş Yap</Text>
      <View style={{ width:'100%', marginTop:22 }}>
        <CustomInput placeholder="E-posta" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail}/>
        <CustomInput placeholder="Şifre" secureTextEntry value={password} onChangeText={setPassword}/>
        <TouchableOpacity style={styles.btn} onPress={onLogin}>
          <Text style={styles.btnText}>Giriş Yap</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap:{ flex:1, alignItems:'center', justifyContent:'center', padding:24 },
  title:{ fontSize:28, fontWeight:'800' },
  btn:{ marginTop:16, backgroundColor:'#111827', paddingVertical:14, borderRadius:12, alignItems:'center' },
  btnText:{ color:'#fff', fontWeight:'700', fontSize:16 }
});