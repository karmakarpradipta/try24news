import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../../constants/Theme";

const SavedNews = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Saved News Screen</Text>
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

export default SavedNews;
