import { View } from 'react-native';
import Dulieu from '../../poo/Home/dulieu';
import Hello from '../../poo/Home/Hello';
import Search from '../../poo/Home/search';
import Header from '../../poo/Home/tutu';
export default function Home() {

  return (
      <View>
        
       {/*Header*/}
        <Header /> 
   
       {/*Search Bar Section */}
      <Search />
      <View style={{
        padding:20,
      }}>
        {/*Hello*/}
      <Hello />
     <Dulieu/>
      </View>
     </View>
     
  )
}