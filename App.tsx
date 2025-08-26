import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View , Image, ImageBackground} from 'react-native';

export default function App() {
  return (
    <ImageBackground
    source = {{uri: 'https://i.pinimg.com/1200x/c8/5b/85/c85b8591dcf19f2f8bad0681ef913ac5.jpg'}}
style = {styles.background}
>


    <View style={styles.topContainer}>
      <Text style = {styles.text}>Welcome to the Spiderman App!</Text>

      <Image
      source = {{uri: 'https://i.pinimg.com/736x/d3/c2/3f/d3c23f186034111ca7430593f7aa6310.jpg'}}
      style = {styles.smallImage}   
/>
   
      <StatusBar style="auto" />
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60, 
  },
  background:{
    flex: 1,
  resizeMode: 'cover'  
  },
text: {
  fontSize: 20,
  fontWeight: 'bold',
  color: 'skyblue',
  textAlign: 'center',
  marginBottom: 20, 
  paddingHorizontal: 10,
},
smallImage: {
  width:120, 
  height:120,
  borderRadius: 10,
}
});
