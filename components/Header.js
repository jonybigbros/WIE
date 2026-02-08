import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
    <View style={styles.header}>
     
      <View style={styles.menu}>
         <Pressable>
          <Text style={styles.menuItem}>Home</Text>
        </Pressable>
        <Pressable>
          <Text style={styles.menuItem}>About Us</Text>
        </Pressable>

        <Image 
       source={require("../assets/images/logo.png")}
       style={styles.logo}/>

        <Pressable>
          <Text style={styles.menuItem}>Newsletters</Text>
        </Pressable>

        <Pressable>
          <Text style={styles.menuItem}>Events</Text>
        </Pressable>

        <Pressable>
          <Text style={styles.menuItem}>Contact Us</Text>
        </Pressable>
      </View>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    paddingTop:20
  },
  header: {
    height: 64,
    paddingHorizontal: 40,
    paddingVertical:0,
    backgroundColor: "#2C213F",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    marginHorizontal: 40,
    borderRadius: 70
  },

  menu: {
    flexDirection: "row",
    alignItems: "center",
    gap: 60,
    marginHorizontal:120
  },

  menuItem: {
    color: "#ffffffff",
    fontSize: 24,
    fontFamily: "Inter",
    fontWeight: "700"
  },
  logo: {
  width: 300,
  height: 130,
  resizeMode: "contain",
  marginTop: 10
}


});
