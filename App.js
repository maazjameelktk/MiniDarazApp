import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Login Screen
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const login = async () => {
    if (email && pass) {
      await AsyncStorage.setItem('userToken', '123');
      navigation.replace('Main');
    } else {
      Alert.alert('Fill both fields');
    }
  };

  return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#fff', padding:20}}>
      <Text style={{fontSize:40, fontWeight:'bold', color:'#FF6B00', marginBottom:50}}>DARAZ CLONE</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={pass} onChangeText={setPass} />
      <TouchableOpacity style={styles.btn} onPress={login}><Text style={styles.btnText}>LOGIN</Text></TouchableOpacity>
    </View>
  );
}

// Home + Cart + Profile in Tabs
function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{headerShown:false, tabBarActiveTintColor:'#FF6B00'}}>
      <Tab.Screen name="Home" component={HomeScreen} options={{tabBarIcon:({color})=><Ionicons name="home" size={25} color={color}/>}}/>
      <Tab.Screen name="Cart" component={CartScreen} options={{tabBarIcon:({color})=><Ionicons name="cart" size={25} color={color}/>}}/>
      <Tab.Screen name="Profile" component={ProfileScreen} options={{tabBarIcon:({color})=><Ionicons name="person" size={25} color={color}/>}}/>
    </Tab.Navigator>
  );
}

// Home Screen
function HomeScreen({ navigation }) {
  const products = [
    {id:'1', name:'iPhone 15 Pro', price:'Rs. 349,999', img:'https://i.imgur.com/2nNtQ0P.png'},
    {id:'2', name:'Samsung S24', price:'Rs. 399,999', img:'https://i.imgur.com/LxX.jpg'},
  ];

  return (
    <ScrollView style={{backgroundColor:'#f5f5f5'}}>
      <View style={{backgroundColor:'#FF6B00', padding:20}}><Text style={{color:'white', fontSize:22, fontWeight:'bold', textAlign:'center'}}>DARAZ CLONE</Text></View>
      <FlatList data={products} numColumns={2} renderItem={({item})=>(
        <TouchableOpacity style={{flex:1, margin:8, backgroundColor:'white', borderRadius:10, padding:10, alignItems:'center'}}
          onPress={()=>navigation.navigate('Detail', {product:item})}>
          <Image source={{uri:item.img}} style={{width:150, height:150, borderRadius:10}}/>
          <Text style={{marginTop:10, fontWeight:'bold'}}>{item.name}</Text>
          <Text style={{color:'#FF6B00', fontSize:16}}>{item.price}</Text>
        </TouchableOpacity>
      )} keyExtractor={i=>i.id}/>
    </ScrollView>
  );
}

function CartScreen() {
  return <View style={{flex:1, justifyContent:'center', alignItems:'center'}}><Text style={{fontSize:30}}>CART SCREEN</Text></View>;
}

function ProfileScreen() {
  return <View style={{flex:1, justifyContent:'center', alignItems:'center'}}><Text style={{fontSize:30}}>PROFILE</Text></View>;
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(()=>{ AsyncStorage.getItem('userToken').then(t=>t && setLoggedIn(true)); },[]);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false}}>
        {loggedIn ? (
          <>
            <Stack.Screen name="Main" component={MainTabs}/>
            <Stack.Screen name="Detail" component={({route})=>(
              <ScrollView><Image source={{uri:route.params.product.img}} style={{width:'100%', height:400}}/>
                <View style={{padding:20}}>
                  <Text style={{fontSize:28, fontWeight:'bold'}}>{route.params.product.name}</Text>
                  <Text style={{fontSize:24, color:'#FF6B00'}}>{route.params.product.price}</Text>
                  <TouchableOpacity style={styles.btn}><Text style={styles.btnText}>ADD TO CART</Text></TouchableOpacity>
                </View>
              </ScrollView>
            )}/>
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen}/>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  input: {width:'90%', padding:15, borderWidth:1, borderColor:'#ddd', borderRadius:10, marginBottom:15},
  btn: {backgroundColor:'#FF6B00', padding:18, borderRadius:10, width:'90%', alignItems:'center'},
  btnText: {color:'white', fontSize:18, fontWeight:'bold'}
});