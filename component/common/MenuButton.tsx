import { Entypo, Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  Menu,
  MenuOption,
  MenuOptions,
  MenuTrigger,
} from "react-native-popup-menu";

const MenuButton = () => {
  return (
    <Menu>
      <MenuTrigger>
        <View style={styles.triggerWrapper}>
          <Entypo name="dots-three-vertical" size={16} color="#666" />
        </View>
      </MenuTrigger>
      <MenuOptions customStyles={optionsStyles}>
        <MenuOption onSelect={() => {}} style={styles.optionWrapper}>
          <View style={styles.optionContent}>
            <Ionicons name="share-outline" size={18} color="#000" />
            <Text style={styles.optionText}>Share</Text>
          </View>
        </MenuOption>
        <MenuOption onSelect={() => {}} style={styles.optionWrapper}>
          <View style={styles.optionContent}>
            <Ionicons name="bookmark-outline" size={18} color="#000" />
            <Text style={styles.optionText}>Save</Text>
          </View>
        </MenuOption>
      </MenuOptions>
    </Menu>
  );
};

const styles = StyleSheet.create({
  triggerWrapper: {
    paddingLeft: 6,
  },
  optionWrapper: {
    padding: 12,
  },
  optionContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  optionText: {
    fontSize: 16,
    fontWeight: "500",
  },
});

const optionsStyles = {
  optionsContainer: {
    backgroundColor: "#fff",
    borderRadius: 8,
    width: 140,
    marginTop: 30, // Adjust position relative to trigger
    padding: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
};

export default MenuButton;
