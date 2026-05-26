import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../../constants/Theme";

interface ProfileMenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
  showBorder?: boolean;
}

const ProfileMenuItem = ({
  icon,
  title,
  onPress,
  showBorder = true,
}: ProfileMenuItemProps) => {
  return (
    <TouchableOpacity
      style={[styles.container, showBorder && styles.border]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftContent}>
        <View style={styles.iconWrapper}>
          <Ionicons name={icon} size={22} color={Colors.orange} />
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.text3} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    width: 32,
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    color: Colors.text1,
    marginLeft: 12,
    fontWeight: "500",
  },
});

export default ProfileMenuItem;
