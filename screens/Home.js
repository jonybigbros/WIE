import React from "react";
import { ScrollView } from "react-native";
import Layout from "../components/Layout";
import Home1 from "../components/Home1";


export default function Home() {
  return (
    <Layout>
      <ScrollView>
        <Home1 />
      </ScrollView>
    </Layout>
  );
}
