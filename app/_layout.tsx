import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { MenuProvider } from "react-native-popup-menu";
import Toast from "react-native-toast-message";
import { Provider, useDispatch, useSelector } from "react-redux";
import { initializeAuthThunk } from "../redux/features/auth/authThunk";
import { AppDispatch, RootState, store } from "../redux/store";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const dispatch = useDispatch<AppDispatch>();
  const { accessToken, loading } = useSelector(
    (state: RootState) => state.auth,
  );

  useEffect(() => {
    dispatch(initializeAuthThunk()).unwrap(
    ).then(()=>{
      console.log(accessToken);
    }).catch((err)=>{
      Toast.show({
        type: "error",
        text1: err,
      })
      console.log(err);
    })
    
    .finally(() => {
      SplashScreen.hideAsync();
    });
  }, [dispatch, accessToken]);

  if (loading)
    return (
      <View>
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
      <GestureHandlerRootView style={{ flex: 1 }}>
        <MenuProvider>
            <RootLayoutNav />
          <Toast />
        </MenuProvider>
      </GestureHandlerRootView>
    </Provider>
  );
}
