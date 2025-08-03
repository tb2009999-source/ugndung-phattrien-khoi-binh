import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Lala from './../../lo/in/login';
export default function Index() {
 const router= useRouter ();
  useFonts({
  'outfit':require('./../../assets/fonts/Outfit-ExtraLight.ttf'),
  'outfit-bold':require('./../../assets/fonts/Outfit-ExtraBold.ttf')



 })
  return (
  <View
  style={{
    flex: 1,
   backgroundColor: '#FFFFFF'
 
  }}> 
   <Image source={require('./../../assets/images/vo.png')} 
   style={{
    position: 'absolute',
    marginTop: 0,
    height: 400,
    width: '100%',
    marginRight: 300,
  

   }}/>
   
   <View style={{
  width: 400,
  height: 500,
  backgroundColor: '#ffffffff',
  borderRadius: 20,
  elevation: 20, // Android shadow
  shadowColor: '#000', // iOS shadow
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.6,
  shadowRadius: 6,
  position: 'absolute',
  marginTop: 380
  
}} />
  
      <Text style={{
        fontSize: 25,
        textAlign: 'center',
        position: 'absolute',
        marginTop: 422,
        marginLeft: 117,
        color: '#FFFFF'
      }}> CHÀO MỪNG </Text>
      <Text style={{
        fontSize: 25,
        textAlign: 'center',
        position : 'absolute',
        marginTop: 460,
        marginLeft: 78,
        color: '#FFFFF',
        
      }}>
        BẠN ĐẾN VỚI VOCCA
      </Text>
      <Text style={{
        fontSize: 20,
        textAlign: 'center',
        position: 'absolute',
        color: '#FFFFF',
        marginTop: 500,
        marginLeft: 170
      }}> 
      </Text>
    <TouchableOpacity style={[styles.button, {backgroundColor: '#247ad0ff', 
    }]}
     onPress={()=>router.push('/tab/Home')}>
      <Text style={[styles.buttonText,{color:'#FFFF'}]}> Log in </Text>
    </TouchableOpacity>   
     <Lala />
    </View>

);
}

const styles = StyleSheet.create({
  button:{
    padding: 7,
    paddingLeft: 100,
    paddingRight: 100,
    marginTop: 690,
    borderRadius: 10,
    marginLeft: 60, 
    position: 'absolute',
    shadowColor: '#000000',
  },
  buttonText: {
    fontSize: 30,
    fontFamily: 'outfit-bold'
 
  },
 
})