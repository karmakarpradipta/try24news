import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../../constants/Theme";

const Subscriptions = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My Subscription Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgPage,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    color: Colors.text1,
  },
});

export default Subscriptions;
