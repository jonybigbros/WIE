import React from "react";
import {View, ImageBackground, StyleSheet, Text, Image} from "react-native";
export default function Home() {
  return (
    <View style={styles.container}>
      {/*bg is fixed*/}
      <ImageBackground
        source={require("../assets/images/bg11.jpg")}
        style={styles.background}
        imageStyle={styles.image}
      >
        
        {/* content above the bg */}
        <Text style={styles.title}> Women In Engineering</Text>

        <View style={styles.logocontainer}>
        <Image
         source={require("../assets/images/rit_logo.png")}
        style={styles.ritlogo}></Image>
        <Image
         source={require("../assets/images/ieee_logo.png")}
        style={styles.ieeelogo}></Image>
        </View>
     
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  background: {
    height: 650,        
    width: "100%",
    marginTop:0
  },

  image: {
    resizeMode: "cover",
  },
  title:{
    color: "#ffffffff",
    fontSize: 80,
    fontFamily: "BobbyJones",
    fontWeight: "80",
    textAlign: "center",
    marginTop:250
  },
  logocontainer:{
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 60,
    marginTop: 150
  },
  ritlogo:{
   width: 150,
  height: 150,
  resizeMode: "contain",
  alignSelf: "center",
 
  },
  ieeelogo:{
    width: 150,
  height: 150,
  resizeMode: "contain",
  alignSelf: "center",
  }
});


