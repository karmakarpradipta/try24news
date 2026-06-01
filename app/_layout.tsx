import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MenuProvider } from "react-native-popup-menu";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { Provider, useDispatch, useSelector } from "react-redux";
import { initializeAuthThunk } from "../redux/features/auth/authThunk";
import { AppDispatch, RootState, store } from "../redux/store";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const dispatch = useDispatch<AppDispatch>();
  const { accessToken, loading }: any = useSelector(
    (state: RootState) => state.auth,
  );

  useEffect(() => {
    dispatch(initializeAuthThunk())
      .unwrap()
      .catch((err) => {
        Toast.show({
          type: "error",
          text1: err,
        });
      })
      .finally(() => {
        SplashScreen.hideAsync();
      });
  }, [dispatch]);

  if (loading)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      {accessToken ? (
        <Stack.Screen name="(home)" />
      ) : (
        <Stack.Screen name="(auth)" />
      )}
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <MenuProvider>
            <SafeAreaView style={{ flex: 1}}>
              <StatusBar style="dark" />
              <RootLayoutNav />
              <Toast />
            </SafeAreaView>
          </MenuProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </Provider>
  );
}
