import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { Colors } from "../../constants/Theme";
import {
  reSendOTPThunk,
  verifyOTPThunk,
} from "../../redux/features/auth/authThunk";
import { AppDispatch, RootState } from "../../redux/store";

export default function VerifyOtp() {
  const router = useRouter();
  const { country } = useLocalSearchParams<{ country?: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { transientIdentifier, submitting } = useSelector(
    (state: RootState) => state.auth,
  );
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (!transientIdentifier) {
      router.replace("/signin");
    }
  }, [transientIdentifier]);

  // Helper to mask the email or phone number
  const getMaskedIdentifier = (id: string | null) => {
    if (!id) return "";
    if (id.includes("@")) {
      const [user, domain] = id.split("@");
      return `${user.slice(0, 2)}****@${domain}`;
    }
    return `${id.slice(0, 2)}XXXXXX${id.slice(-2)}`;
  };

  useEffect(() => {
    const interval =
      timer > 0 && setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval as any);
  }, [timer]);

  const handleVerify = async () => {
    if (otp.length < 6 || !transientIdentifier) {
      return Toast.show({
        type: "error",
        text1: "Please enter a valid verification code",
      });
    }
    try {
      await dispatch(
        verifyOTPThunk({
          email: transientIdentifier,
          otp,
        }),
      ).unwrap();
      router.replace("/(home)/read");
    } catch (e) {
      Toast.show({
        type: "error",
        text1: e as string,
      });
    }
  };

  const handleResend = () => {
    if (timer === 0 && transientIdentifier) {
      setOtp("");
      dispatch(reSendOTPThunk({ email: transientIdentifier, country: country || "IN" }))
        .unwrap()
        .then(() => {
          Toast.show({
            type: "success",
            text1: "Verification code sent successfully",
          });
        })
        .catch((e) => {
          Toast.show({
            type: "error",
            text1: e as string,
          });
        });
      setTimer(60);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <MaterialCommunityIcons name="arrow-left" size={24} color="#333" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>Verify Code</Text>
        <Text style={styles.subtitle}>
          {` We've sent a 6-digit verification code to`}
          {"\n"}
          <Text style={styles.boldIdentifier}>
            {getMaskedIdentifier(transientIdentifier)}
          </Text>
        </Text>

        <OtpInput
          numberOfDigits={6}
          focusColor={Colors.orange}
          onTextChange={setOtp}
          theme={{
            pinCodeContainerStyle: styles.otpInput,
            pinCodeTextStyle: styles.otpText,
          }}
        />

        <TouchableOpacity
          style={styles.btn}
          onPress={handleVerify}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Verify</Text>
          )}
        </TouchableOpacity>
        {submitting && (
          <View
            style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
            }}
          >
            <ActivityIndicator color="#fff" />
          </View>
        )}

        <TouchableOpacity
          style={styles.resend}
          onPress={handleResend}
          disabled={timer > 0}
        >
          <Text style={[styles.resendText, timer > 0 && styles.disabled]}>
            {timer > 0 ? `Resend code in ${timer}s` : "Resend OTP"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  back: { padding: 20 },
  content: { padding: 24, gap: 20 },
  title: { fontSize: 28, fontWeight: "800", color: "#1E293B" },
  subtitle: { fontSize: 15, color: "#64748B", marginBottom: 10 },
  boldIdentifier: { color: "#1E293B", fontWeight: "700" },
  otpInput: {
    width: 45,
    height: 55,
    borderRadius: 10,
    backgroundColor: "#F8FAFC",
  },
  otpText: { fontSize: 20, fontWeight: "700" },
  error: { color: "#DC2626", textAlign: "center", fontSize: 13 },
  btn: {
    backgroundColor: Colors.orange,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  resend: { alignItems: "center", marginTop: 10 },
  resendText: { color: Colors.orange, fontWeight: "600", fontSize: 14 },
  disabled: { color: "#94A3B8" },
});
