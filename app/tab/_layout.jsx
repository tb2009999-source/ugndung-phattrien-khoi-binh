import { Tabs } from 'expo-router';
import { TabBar } from './../../components/TabBar';
export default function Tablayout() {
  return (
  
<Tabs screenOptions={{ 
  headerShown: false,

}}
tabBar={props => <TabBar {...props}/>}

>

</Tabs>
  )
}
