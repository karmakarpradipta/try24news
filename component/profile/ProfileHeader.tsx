import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Colors } from "../../constants/Theme";

interface ProfileHeaderProps {
  name: string;
  email: string;
  image?: string;
}

const ProfileHeader = ({ name, email, image }: ProfileHeaderProps) => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: image || "https://via.placeholder.com/100" }}
        style={styles.avatar}
      />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.border,
  },
  info: {
    marginLeft: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.text1,
  },
  email: {
    fontSize: 14,
    color: Colors.text3,
    marginTop: 2,
  },
});

export default ProfileHeader;
