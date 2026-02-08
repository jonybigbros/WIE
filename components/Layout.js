import React from "react";
import { View} from "react-native";
import Header from "./Header";

export default function Layout({ children }) {
  return (
    <View>
      <Header />
      {children}
    </View>
  );
}
;

