import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
export default function CustomInput(props: TextInputProps){
  return (
    <View style={styles.wrap}>
      <TextInput style={styles.input} placeholderTextColor="#9CA3AF" {...props}/>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap:{ width:'100%', marginBottom:12 },
  input:{ borderWidth:1, borderColor:'#E5E7EB', borderRadius:10, paddingHorizontal:14, paddingVertical:12, fontSize:16 }
});