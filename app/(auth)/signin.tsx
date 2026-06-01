import { FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CountryPicker, { CountryCode } from "react-native-country-picker-modal";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { Colors } from "../../constants/Theme";
import { loginWithPasswordThunk } from "../../redux/features/auth/authThunk";
import { AppDispatch, RootState } from "../../redux/store";

export default function Signin() {
  const [form, setForm] = useState({
    input: "",
    error: "",
    isPassword: false,
    password: "",
    secure: true,
    country: "IN" as CountryCode,
    showPicker: false,
  });

  const update = (vals: Partial<typeof form>) =>
    setForm((f) => ({ ...f, ...vals }));
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { submitting } = useSelector((state: RootState) => state.auth);

  const handlePrimaryAction = async () => {
    if (submitting) return;

    const trimmedValue = form.input.trim();
    if (!trimmedValue) {
      update({ error: "Please enter a valid email address or phone no!" });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!emailRegex.test(trimmedValue) && !phoneRegex.test(trimmedValue)) {
      update({
        error: "Please enter a valid email address or 10-digit mobile number",
      });
      return;
    }

    update({ error: "" });
    try {
      if (!form.isPassword) {
        await dispatch(
          loginWithPasswordThunk({
            country: form.country,
            email: trimmedValue,
            password: "",
            loginWithOtp: true,
          }),
        ).unwrap();
        router.push({ pathname: "/verifyOtp", params: { country: form.country } });
      } else {
        if (!form.password) return;
        await dispatch(
          loginWithPasswordThunk({
            country: form.country,
            email: trimmedValue,
            password: form.password,
            loginWithOtp: false,
          }),
        ).unwrap();
        router.replace("/(home)/read");
      }
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: typeof err === "string" ? err : err?.message || "Login failed",
      });
    }
  };

  const handleCountrySelect = (country: any) => {
    update({ country: country.cca2, showPicker: false });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F8FAFC" translucent={false} />

      {/* Background Blobs */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View
          style={[
            styles.blob,
            {
              width: 350,
              height: 350,
              borderRadius: 175,
              backgroundColor: "#ffece0",
              top: -100,
              left: -100,
            },
          ]}
        />
        <View
          style={[
            styles.blob,
            {
              width: 400,
              height: 400,
              borderRadius: 200,
              backgroundColor: "#ffece0",
              bottom: -150,
              right: -120,
            },
          ]}
        />
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.card}>
              <View style={styles.logoContainer}>
                <Image
                  source={require("../../assets/images/Try24News.png")}
                  style={styles.logoImage}
                  contentFit="contain"
                />
              </View>

              <View style={styles.headerContainer}>
                <Text style={styles.title}>Verify Your Account</Text>
                <Text style={styles.subtitle}>
                  {form.isPassword
                    ? "Enter your password to access your account"
                    : "Enter your mobile number or Email to receive an OTP"}
                </Text>
              </View>

              <View style={styles.formContainer}>
                <Text style={styles.fieldLabel}>
                  MOBILE NUMBER OR EMAIL ADDRESS
                </Text>
                <View style={styles.inputRow}>
                  <View style={styles.dummyDropdown}>
                    <CountryPicker
                      countryCode={form.country}
                      visible={form.showPicker}
                      onSelect={handleCountrySelect}
                      onClose={() => update({ showPicker: false })}
                      withFlagButton={true}
                      withFilter
                      withCallingCode
                      withFlag
                      withModal
                      withCallingCodeButton
                    />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter Mobile Number or Email"
                    placeholderTextColor="#94A3B8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.input}
                    onChangeText={(text) => {
                      update({ input: text, error: "" });
                    }}
                  />
                </View>

                {form.isPassword && (
                  <View style={styles.passwordFieldContainer}>
                    <Text style={styles.fieldLabel}>PASSWORD</Text>
                    <View style={styles.passwordInputRow}>
                      <TextInput
                        style={styles.passwordInput}
                        placeholder="Enter your password"
                        placeholderTextColor="#94A3B8"
                        secureTextEntry={form.secure}
                        value={form.password}
                        onChangeText={(p) => update({ password: p })}
                      />
                      <TouchableOpacity
                        style={styles.eyeIcon}
                        onPress={() => update({ secure: !form.secure })}
                      >
                        <MaterialCommunityIcons
                          name={form.secure ? "eye-off-outline" : "eye-outline"}
                          size={22}
                          color="#64748B"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                )}

                {form.error ? (
                  <View style={styles.errorContainer}>
                    <MaterialCommunityIcons
                      name="alert-circle"
                      size={16}
                      color="#DC2626"
                    />
                    <Text style={styles.errorText}>{form.error}</Text>
                  </View>
                ) : null}

                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={handlePrimaryAction}
                  activeOpacity={0.85}
                >
                  {submitting ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <MaterialCommunityIcons
                      name={form.isPassword ? "login" : "send"}
                      size={18}
                      color="#FFF"
                      style={styles.buttonIcon}
                    />
                  )}
                  <Text style={styles.primaryButtonText}>
                    {form.isPassword ? "Login" : "Send OTP"}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or continue with</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.secondaryActionsContainer}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => update({ isPassword: !form.isPassword })}
                  activeOpacity={0.8}
                >
                  <MaterialCommunityIcons
                    name={
                      form.isPassword ? "message-text-outline" : "lock-outline"
                    }
                    size={20}
                    color="#1E293B"
                    style={styles.buttonIcon}
                  />
                  <Text style={styles.secondaryButtonText}>
                    {form.isPassword ? "Login with OTP" : "Login with Password"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.googleButton}
                  activeOpacity={0.8}
                  onPress={() =>
                    Toast.show({
                      type: "info",
                      text1: "Google Sign-In coming soon",
                    })
                  }
                >
                  <FontAwesome
                    name="google"
                    size={18}
                    color="#EA4335"
                    style={styles.buttonIcon}
                  />
                  <Text style={styles.googleButtonText}>
                    Continue with Google
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.footerText}>
                You agree to our{" "}
                <Text style={styles.footerLink}>Terms of Service</Text> &{" "}
                <Text style={styles.footerLink}>Privacy Policy</Text>
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  blob: { position: "absolute" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  logoContainer: { alignItems: "center", marginBottom: 24 },
  logoImage: { width: 160, height: 48 },
  headerContainer: { alignItems: "center", marginBottom: 32 },
  title: { fontSize: 24, fontWeight: "700", color: "#1E293B", marginBottom: 8 },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 280,
  },
  formContainer: { width: "100%", marginBottom: 16 },
  fieldLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#64748B",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  inputRow: {
    flexDirection: "row",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    overflow: "hidden",
  },
  dummyDropdown: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRightWidth: 1,
    borderRightColor: "#E2E8F0",
  },
  dummyDropdownText: { color: "#475569", fontSize: 14, fontWeight: "600" },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#0F172A",
  },
  passwordFieldContainer: { marginTop: 16 },
  passwordInputRow: {
    flexDirection: "row",
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#0F172A",
  },
  eyeIcon: { paddingHorizontal: 16 },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 6,
  },
  errorText: { color: "#DC2626", fontSize: 12, fontWeight: "500" },
  primaryButton: {
    flexDirection: "row",
    backgroundColor: Colors.orange,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },
  buttonIcon: { marginRight: 8 },
  primaryButtonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: "#E2E8F0" },
  dividerText: { marginHorizontal: 12, color: "#94A3B8", fontSize: 13 },
  secondaryActionsContainer: { gap: 12, marginBottom: 32 },
  secondaryButton: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: { color: "#1E293B", fontSize: 15, fontWeight: "600" },
  googleButton: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  googleButtonText: { color: "#1E293B", fontSize: 15, fontWeight: "600" },
  footerText: {
    textAlign: "center",
    fontSize: 12,
    color: "#94A3B8",
    lineHeight: 18,
  },
  footerLink: { color: "#1E293B", fontWeight: "600" },
});
