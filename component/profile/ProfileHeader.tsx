import { Ionicons } from "@expo/vector-icons";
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
      <View style={styles.avatarWrapper}>
        <View style={styles.avatarBorder}>
          <Image
            source={{ uri: image || "" }}
            style={styles.avatar}
          />
        </View>
        <View style={styles.badge}>
          <Ionicons name="checkmark-circle" size={20} color={Colors.greenLive} />
        </View>
      </View>
      
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 20,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: 16,
  },
  avatarBorder: {
    padding: 4,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: Colors.orange,
    borderStyle: "dashed",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.bgPage,
    borderWidth: 4,
    borderColor: "#fff",
    resizeMode: "contain",
  },
  badge: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  info: {
    alignItems: "center",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text1,
    letterSpacing: -0.5,
  },
  email: {
    fontSize: 15,
    color: Colors.text3,
    marginTop: 4,
    fontWeight: "500",
  },
});

export default ProfileHeader;
