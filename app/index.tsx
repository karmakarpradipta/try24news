import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import LottieView from "lottie-react-native";
import { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

const Index = () => {
  const { accessToken, loading } = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const animation = useRef(null);

  useEffect(() => {
    // Redirection logic: Wait for auth check to finish
    if (!loading) {
      const timer = setTimeout(() => {
        if (accessToken) {
          router.replace("/(home)/read");
        } else {
          router.replace("/signin");
        }
      }, 2000); // Show animation for at least 2 seconds
      return () => clearTimeout(timer);
    }
  }, [loading, accessToken]);

  return (
    <View style={styles.animationContainer}>
      <StatusBar style="dark" />
      <LottieView
        autoPlay
        ref={animation}
        style={{
          width: 500,
          height: 300,
          backgroundColor: "#eee",
        }}
        source={require("../assets/lottiefiles/splash_loading.json")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  animationContainer: {
    backgroundColor: "#efefef",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
});

export default Index;
