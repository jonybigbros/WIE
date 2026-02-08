import React from "react";
import { useFonts } from "expo-font";
import Home from "./screens/Home";

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter: require("./assets/fonts/InterVariable.ttf"),
    BobbyJones: require("./assets/fonts/Bobby Rough Soft Outline.ttf")
  });

  if (!fontsLoaded) return null;

   return <Home />;
}
