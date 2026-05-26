import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";
import { Colors } from "../../../constants/Theme";
import { logout } from "../../../redux/features/auth/authSlice";
import ProfileHeader from "../../../component/profile/ProfileHeader";
import ProfileMenuItem from "../../../component/profile/ProfileMenuItem";
import Spacer from "../../../component/common/Spacer";

const ProfileIndex = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/(auth)/signin");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ProfileHeader 
          name="John Doe" 
          email="john.doe@example.com" 
          image="https://via.placeholder.com/100" 
        />
        
        <Spacer height={24} />
        
        <View style={styles.menuContainer}>
          <ProfileMenuItem 
            icon="person-outline" 
            title="Edit Profile" 
            onPress={() => router.push("/(home)/profile/edit")} 
          />
          <ProfileMenuItem 
            icon="card-outline" 
            title="My Subscription" 
            onPress={() => router.push("/(home)/profile/subscriptions")} 
          />
          <ProfileMenuItem 
            icon="bookmark-outline" 
            title="Saved News" 
            onPress={() => router.push("/(home)/profile/saved")} 
          />
          <ProfileMenuItem 
            icon="options-outline" 
            title="News Preferences" 
            onPress={() => router.push("/(home)/profile/preferences")} 
          />
          <ProfileMenuItem 
            icon="settings-outline" 
            title="Account Settings" 
            onPress={() => router.push("/(home)/profile/settings")} 
          />
        </View>

        <Spacer height={32} />

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
        
        <Spacer height={100} /> {/* Extra space for tab bar */}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    padding: 20,
  },
  menuContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  logoutButton: {
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.orangeLt,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.orange,
  },
  logoutText: {
    color: Colors.orange,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ProfileIndex;
