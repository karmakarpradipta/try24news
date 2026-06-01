import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import Spacer from "../../../component/common/Spacer";
import ProfileHeader from "../../../component/profile/ProfileHeader";
import ProfileMenuItem from "../../../component/profile/ProfileMenuItem";
import { Colors } from "../../../constants/Theme";
import { logout } from "../../../redux/features/auth/authSlice";
import { RootState } from "../../../redux/store";

const ProfileIndex = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/(auth)/signin");
  };


  return (
    <View style={styles.container}>
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ProfileHeader
            name={`${user?.first_name} ${user?.last_name}`}
            email={user?.email}
            image={`${process.env.EXPO_PUBLIC_BASE_URL}/${user?.profile_picture?.replace(
              /\\/g,
              "/",
            )}`}
          />

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>128</Text>
              <Text style={styles.statLabel}>Saved</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>42</Text>
              <Text style={styles.statLabel}>Comments</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Shared</Text>
            </View>
          </View>

          <Spacer height={24} />

          <Text style={styles.sectionTitle}>Account Settings</Text>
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
              showBorder={false}
              onPress={() => router.push("/(home)/profile/settings")}
            />
          </View>

          <Spacer height={32} />

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons
              name="log-out-outline"
              size={20}
              color={Colors.red}
              style={{ marginRight: 8 }}
            />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

          <Spacer height={100} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgPage,
  },
  scrollContent: {
    padding: 20,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.text1,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.text3,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: "100%",
    backgroundColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text3,
    marginBottom: 8,
    marginLeft: 4,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  menuContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  logoutButton: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  logoutText: {
    color: Colors.red,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ProfileIndex;
