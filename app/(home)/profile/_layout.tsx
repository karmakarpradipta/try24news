import { Stack } from "expo-router";
import React from "react";
import { Colors } from "../../../constants/Theme";

const ProfileLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#fff",
        },
        headerTintColor: Colors.text1,
        headerTitleStyle: {
          fontWeight: "600",
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="edit"
        options={{
          title: "Edit Profile",
        }}
      />
      <Stack.Screen
        name="subscriptions"
        options={{
          title: "My Subscription",
        }}
      />
      <Stack.Screen
        name="saved"
        options={{
          title: "Saved News",
        }}
      />
      <Stack.Screen
        name="preferences"
        options={{
          title: "News Preferences",
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: "Account Settings",
        }}
      />
    </Stack>
  );
};

export default ProfileLayout;
